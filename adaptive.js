(() => {
    const panel = document.createElement("section");
    panel.className = "checkin-panel extra-panel";

    panel.innerHTML = `
        <p class="eyebrow">Adaptive experience</p>
        <h2>Make it work for you.</h2>
        <p id="recommendationText" role="status"></p>
        <button id="applyRecommendation" class="button" disabled>Apply suggestion</button>
        <button id="dismissRecommendation" class="secondary-button" disabled>Keep current settings</button>
        <small>Suggestions are based on your feedback, not inferred brain activity.</small>
    `;

    document.querySelector(".reading-panel").appendChild(panel);

    const text = document.getElementById("recommendationText");
    const apply = document.getElementById("applyRecommendation");
    const dismiss = document.getElementById("dismissRecommendation");

    let suggestion = null;

    function updateRecommendation() {
        let entries = [];

        try {
            entries = JSON.parse(
                localStorage.getItem("neuroflow-checkins-v1") || "[]"
            );
        } catch {}

        const latest = Array.isArray(entries) ? entries.at(-1) : null;

        suggestion = null;

        if (!latest) {
            text.textContent = "Complete a check-in to receive a suggestion.";
        } else {
            const difficult = latest.difficulty >= 4;
            const distracted = latest.distraction >= 4;

            if (difficult || distracted) {
                suggestion = { difficult, distracted };

                const messages = [];

                if (difficult) {
                    messages.push("Try larger text and relaxed line spacing.");
                }

                if (distracted) {
                    messages.push("Try focus mode to reduce visible distractions.");
                }

                text.textContent = messages.join(" ");
            } else {
                text.textContent = "No changes suggested from your latest feedback.";
            }
        }

        apply.disabled = !suggestion;
        dismiss.disabled = !suggestion;
    }

    apply.addEventListener("click", () => {
        if (!suggestion) return;

        if (suggestion.difficult) {
            fontSizeSelect.value = "20";
            lineSpacingSelect.value = "2.3";
            applyFontSize();
            applyReadingComfort();
        }

        if (suggestion.distracted) {
            setFocusMode(true);
            focusToggle.focus();
        }

        saveReadingPreferences();

        text.textContent = "Your selected adaptations have been applied.";
        suggestion = null;
        apply.disabled = true;
        dismiss.disabled = true;
    });

    dismiss.addEventListener("click", () => {
        text.textContent = "Your current settings have been kept.";
        suggestion = null;
        apply.disabled = true;
        dismiss.disabled = true;
    });

    document.addEventListener("neuroflow:checkin", updateRecommendation);
    document.addEventListener("neuroflow:reset", updateRecommendation);

    updateRecommendation();
})();
