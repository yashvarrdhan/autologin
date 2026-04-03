let currentRating = "";

function applyMarkers() {
    const rows = document.querySelectorAll("tbody tr");
    if (rows.length === 0) return;

    const newRating = rows[0].children[3]?.innerText?.trim();

    // reset when rating changes
    if (newRating !== currentRating) {
        currentRating = newRating;
    }

    rows.forEach(row => {
        const problemName = row.children[1]?.innerText?.trim();
        const rating = row.children[3]?.innerText?.trim();
        const index = row.children[0]?.innerText?.trim();

        if (!problemName || !rating || !index) return;

        const key = rating + "_" + problemName + "_" + index;

        const statusCell = row.children[row.children.length - 1];

        let btn = statusCell.querySelector("button");

        if (!btn) {
            btn = document.createElement("button");
            btn.style.padding = "4px 8px";
            btn.style.cursor = "pointer";
            statusCell.innerHTML = "";
            statusCell.appendChild(btn);
        }

        chrome.storage.local.get([key], res => {
            if (res[key]) {
                row.style.backgroundColor = "#b6ffb6";
                btn.innerText = "Done";
            } else {
                row.style.backgroundColor = "";
                btn.innerText = "Mark";
            }
        });

        btn.onclick = () => {
            chrome.storage.local.get([key], res => {
                if (res[key]) {
                    chrome.storage.local.remove([key]);
                } else {
                    let obj = {};
                    obj[key] = true;
                    chrome.storage.local.set(obj);
                }
                applyMarkers();
            });
        };
    });
}

// run periodically but lightweight
setInterval(applyMarkers, 800);