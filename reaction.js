(() => {
    const panel = document.createElement("section");
    panel.className = "checkin-panel extra-panel";
    panel.innerHTML = `
        <p class="eyebrow">Interactive activity</p>
        <h2>Reaction time</h2>
        <p>Wait for the green signal, then click as quickly as you can.</p>
        <button id="reactionStart" class="button">Start activity</button>
        <button id="reactionTarget" disabled>Get ready</button>
        <p id="reactionStatus" role="status"></p>
        <small>This activity is not a validated attention assessment.</small>
    `;

    document.querySelector(".reading-panel").appendChild(panel);

    const start = document.getElementById("reactionStart");
    const target = document.getElementById("reactionTarget");
    const status = document.getElementById("reactionStatus");

    let timer;
    let startedAt = 0;
    let state = "idle";

    function finish() {
        clearTimeout(timer);
        state = "idle";
        target.disabled = true;
        target.classList.remove("ready");
        target.textContent = "Get ready";
        start.disabled = false;
    }

    start.addEventListener("click", () => {
        state = "waiting";
        start.disabled = true;
        target.disabled = false;
        target.textContent = "Wait...";
        status.textContent = "";

        timer = setTimeout(() => {
            if (document.hidden) {
                finish();
                return;
            }

            state = "ready";
            target.classList.add("ready");
            target.textContent = "Click now!";
            startedAt = performance.now();
        }, 1500 + Math.random() * 2500);
    });

    target.addEventListener("click", () => {
        if (state === "waiting") {
            status.textContent = "Too early. Please try again.";
            finish();
            return;
        }

        if (state !== "ready") return;

        const milliseconds = Math.round(performance.now() - startedAt);

        try {
            const key = "neuroflow-reactions-v1";
            const saved = JSON.parse(localStorage.getItem(key) || "[]");
            const entries = Array.isArray(saved) ? saved : [];

            entries.push({
                milliseconds,
                timestamp: new Date().toISOString()
            });

            localStorage.setItem(key, JSON.stringify(entries.slice(-100)));

            status.textContent = `Reaction time: ${milliseconds} ms`;
            document.dispatchEvent(new Event("neuroflow:reaction"));
        } catch {
            status.textContent = `Reaction time: ${milliseconds} ms. Not saved.`;
        }

        finish();
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden && state !== "idle") {
            finish();
            status.textContent = "Activity cancelled.";
        }
    });

    document.getElementById("focusToggle").addEventListener("click", () => {
        if (document.body.classList.contains("focus-mode")) finish();
    });
})();
