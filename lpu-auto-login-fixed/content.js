function tryLogin(username, password) {
    const userInput = document.querySelector('input[name="username"]');
    const passInput = document.querySelector('input[name="password"]');
    const checkbox = document.getElementById('agreepolicy');
    const loginBtn = document.getElementById('loginbtn');

    if (!userInput || !passInput || !loginBtn) return;

    if (userInput.value === username && passInput.value === password) return;

    userInput.value = username;
    passInput.value = password;

    if (checkbox && !checkbox.checked) {
        checkbox.click();
    }

    setTimeout(() => {
        loginBtn.disabled = false;
        loginBtn.click();
    }, 300);
}

chrome.storage.sync.get(["username", "password"], (data) => {
    if (!data.username || !data.password) return;

    let done = false;

    const interval = setInterval(() => {
        if (done) return;

        const loginBtn = document.getElementById('loginbtn');
        if (!loginBtn) return;

        tryLogin(data.username, data.password);
        done = true;
        clearInterval(interval);
    }, 500);
});
