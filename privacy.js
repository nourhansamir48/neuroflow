(() => {
    const panel = document.createElement("section");
    panel.className = "checkin-panel extra-panel";
    panel.id = "privacyPanel";

    panel.innerHTML = `
        <p class="eyebrow">Privacy and control</p>
        <h2>Your data belongs to you.</h2>
        <p>Your reading activity and preferences are stored locally in your browser.</p>

        <button id="exportData" class="button" type="button">
            Export my data
        </button>

        <button id="clearData" class="secondary-button" type="button">
            Clear all data
        </button>

        <p id="privacyStatus" role="status"></p>

        <small>No account or external database required.</small>
    `;

    document.querySelector(".reading-panel").appendChild(panel);

    const status = document.getElementById("privacyStatus");

    function getDataKeys() {
        return Object.keys(localStorage).filter(
            key => key.toLowerCase().startsWith("neuroflow")
        );
    }

    document.getElementById("exportData").addEventListener("click", () => {
        try {
            const data = {
                application: "Neuroflow",
                exportedAt: new Date().toISOString(),
                records: {}
            };

            getDataKeys().forEach(key => {
                const value = localStorage.getItem(key);

                try {
                    data.records[key] = JSON.parse(value);
                } catch {
                    data.records[key] = value;
                }
            });

            const blob = new Blob(
                [JSON.stringify(data, null, 2)],
                { type: "application/json" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "neuroflow-data.json";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

            status.textContent = "Your data export is ready.";
        } catch {
            status.textContent = "Unable to export your data.";
        }
    });

    document.getElementById("clearData").addEventListener("click", () => {
        const confirmed = window.confirm(
            "Delete all Neuroflow data from this browser? This cannot be undone."
        );

        if (!confirmed) {
            status.textContent = "Your data has been kept.";
            return;
        }

        try {
            getDataKeys().forEach(key => {
                localStorage.removeItem(key);
            });

            window.location.reload();
        } catch {
            status.textContent = "Unable to clear your data.";
        }
    });
})();
