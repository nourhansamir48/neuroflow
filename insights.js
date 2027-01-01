(() => {
    const panel = document.createElement("section");
    panel.className = "checkin-panel extra-panel";
    panel.id = "insights";

    panel.innerHTML = `
        <p class="eyebrow">Personal insights</p>
        <h2>Your learning journey.</h2>
        <div class="insight-grid">
            <article>
                <small>Reading progress</small>
                <strong id="insightProgress">0%</strong>
            </article>
            <article>
                <small>Personal check-ins</small>
                <strong id="insightCheckins">0</strong>
            </article>
            <article>
                <small>Reaction attempts</small>
                <strong id="insightAttempts">0</strong>
            </article>
            <article>
                <small>Average reaction</small>
                <strong id="insightAverage">No data</strong>
            </article>
        </div>
        <h3>Reported reading difficulty</h3>
        <div id="difficultyChart" class="difficulty-chart"></div>
        <small>Descriptive activity data, not a cognitive performance score.</small>
    `;

    document.querySelector(".reading-panel").appendChild(panel);

    function readEntries(key) {
        try {
            const entries = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(entries) ? entries : [];
        } catch {
            return [];
        }
    }

    function updateInsights() {
        const checkins = readEntries("neuroflow-checkins-v1")
            .filter(entry => entry && entry.difficulty >= 1 && entry.difficulty <= 5);

        const reactions = readEntries("neuroflow-reactions-v1")
            .filter(entry => entry && Number.isFinite(entry.milliseconds) && entry.milliseconds >= 0);

        const progress = document.getElementById("progressPercentage");

        document.getElementById("insightProgress").textContent =
            progress ? progress.textContent : "Unavailable";

        document.getElementById("insightCheckins").textContent = checkins.length;

        document.getElementById("insightAttempts").textContent = reactions.length;

        document.getElementById("insightAverage").textContent = reactions.length
            ? Math.round(reactions.reduce((sum, entry) => sum + entry.milliseconds, 0) / reactions.length) + " ms"
            : "No data";

        const chart = document.getElementById("difficultyChart");
        chart.replaceChildren();

        if (!checkins.length) {
            chart.textContent = "No check-ins recorded yet.";
            return;
        }

        checkins.slice(-7).forEach((entry, index) => {
            const column = document.createElement("div");
            column.className = "chart-column";

            const value = document.createElement("span");
            value.textContent = entry.difficulty + "/5";

            const bar = document.createElement("div");
            bar.className = "chart-bar";
            bar.style.height = `${entry.difficulty * 24}px`;

            const label = document.createElement("small");
            label.textContent = String(checkins.length - Math.min(checkins.length, 7) + index + 1);

            column.append(value, bar, label);
            chart.appendChild(column);
        });
    }

    const progress = document.getElementById("progressPercentage");

    if (progress) {
        new MutationObserver(updateInsights).observe(progress, {
            childList: true,
            characterData: true,
            subtree: true
        });
    }

    ["neuroflow:checkin", "neuroflow:reaction", "neuroflow:reset"].forEach(event => {
        document.addEventListener(event, updateInsights);
    });

    updateInsights();
})();
