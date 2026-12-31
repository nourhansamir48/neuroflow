(() => {
    const panel = document.createElement("section");
    panel.className = "checkin-panel";
    panel.innerHTML = `
        <p class="eyebrow">Personal reflection</p>
        <h2>How does reading feel today?</h2>
        <form id="checkinForm">
            <label for="difficulty">Reading difficulty</label>
            <select id="difficulty" required>
                <option value="">Choose an option</option>
                <option value="1">Very easy</option>
                <option value="2">Easy</option>
                <option value="3">Moderate</option>
                <option value="4">Difficult</option>
                <option value="5">Very difficult</option>
            </select>
            <label for="distraction">Perceived distraction</label>
            <select id="distraction" required>
                <option value="">Choose an option</option>
                <option value="1">Very low</option>
                <option value="2">Low</option>
                <option value="3">Moderate</option>
                <option value="4">High</option>
                <option value="5">Very high</option>
            </select>
            <button class="button" type="submit">Save check-in</button>
        </form>
        <p id="checkinStatus" role="status"></p>
        <small>Your responses reflect your personal experience, not a clinical assessment.</small>
    `;

    document.querySelector(".reading-panel").appendChild(panel);

    const form = document.getElementById("checkinForm");
    const status = document.getElementById("checkinStatus");

    form.addEventListener("submit", event => {
        event.preventDefault();

        try {
            const key = "neuroflow-checkins-v1";
            const stored = JSON.parse(localStorage.getItem(key) || "[]");
            const entries = Array.isArray(stored) ? stored : [];

            entries.push({
                difficulty: Number(document.getElementById("difficulty").value),
                distraction: Number(document.getElementById("distraction").value),
                timestamp: new Date().toISOString()
            });

            localStorage.setItem(key, JSON.stringify(entries.slice(-100)));

            status.textContent = "Your check-in has been saved.";
            form.reset();

            document.dispatchEvent(new CustomEvent("neuroflow:checkin"));
        } catch {
            status.textContent = "Unable to save your check-in.";
        }
    });
})();
