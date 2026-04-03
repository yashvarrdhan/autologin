document.getElementById("save").addEventListener("click", () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    chrome.storage.sync.set({ username, password }, () => {
        alert("Saved!");
    });
});

chrome.storage.sync.get(["username", "password"], (data) => {
    if (data.username) document.getElementById("username").value = data.username;
    if (data.password) document.getElementById("password").value = data.password;
});
