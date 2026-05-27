document.addEventListener("click", function (event) {
    if (event.target.innerText === "제출 후 채점하기") {
        console.log("채점 시작 감지...");
        
        const checkResult = setInterval(() => {
            const modalText = document.querySelector(".modal-title, .result-message");
            
            if (modalText && modalText.innerText.includes("정답")) {
                const codeElement = document.querySelector(".CodeMirror-code");
                const problemTitle = document.querySelector(".challenge-title")?.innerText.trim() || "problem";
                
                if (codeElement) {
                    const userCode = codeElement.innerText;
                    
                    // 🔒 핵심 보안 포인트: 깃허브로 직접 보내지 않고, background.js에게 메시지를 전송합니다.
                    chrome.runtime.sendMessage({
                        action: "uploadCode",
                        title: problemTitle,
                        code: userCode
                    });
                    
                    console.log("백그라운드로 코드 전송 완료!");
                }
                clearInterval(checkResult);
            }
        }, 1000);
        
        setTimeout(() => clearInterval(checkResult), 10000);
    }
});