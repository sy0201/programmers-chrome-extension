// 팝업이 열리면 기존에 저장된 설정값이 있는지 불러와서 보여줍니다.
chrome.storage.local.get(["ghToken", "ghUser", "ghRepo"], (res) => {
    if (res.ghToken) document.getElementById("token").value = res.ghToken;
    if (res.ghUser) document.getElementById("user").value = res.ghUser;
    if (res.ghRepo) document.getElementById("repo").value = res.ghRepo;
});

// 저장 버튼을 누르면 크롬 로컬 스토리지에 안전하게 보관합니다.
document.getElementById("save").addEventListener("click", () => {
    const token = document.getElementById("token").value;
    const user = document.getElementById("user").value;
    const repo = document.getElementById("repo").value;

    chrome.storage.local.set({ ghToken: token, ghUser: user, ghRepo: repo }, () => {
        alert("설정이 안전하게 저장되었습니다! 🎉");
    });
});