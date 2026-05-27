chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "uploadCode") {
        // 안전한 저장소에서 토큰과 유저 정보를 꺼내옵니다.
        chrome.storage.local.get(["ghToken", "ghUser", "ghRepo"], async (res) => {
            if (!res.ghToken || !res.ghUser || !res.ghRepo) {
                console.error("깃허브 연동 설정이 되어있지 않습니다.");
                return;
            }

            const fileName = `${request.title.replace(/ /g, "_")}.swift`;
            const url = `https://api.github.com/repos/${res.ghUser}/${res.ghRepo}/contents/${fileName}`;
            
            try {
                const response = await fetch(url, {
                    method: "PUT",
                    headers: {
                        "Authorization": `Bearer ${res.ghToken}`,
                        "Accept": "application/vnd.github+json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        message: `Solve: ${request.title}`,
                        content: btoa(unescape(encodeURIComponent(request.code)))
                    })
                });

                if (response.ok) {
                    console.log(`🎉 깃허브 잔디 심기 성공: ${fileName}`);
                } else {
                    const err = await response.json();
                    console.error("깃허브 전송 실패:", err);
                }
            } catch (error) {
                console.error("네트워크 에러:", error);
            }
        });
    }
});