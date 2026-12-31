const readingToolbar = document.createElement("div");
readingToolbar.className = "reading-toolbar";
readingToolbar.setAttribute("role", "group");
readingToolbar.setAttribute("aria-label", "Reading tools");

document.querySelector(".reading-panel").prepend(readingToolbar);

const focusToggle = document.createElement("button");
focusToggle.id = "focusToggle";
focusToggle.type = "button";
readingToolbar.appendChild(focusToggle);

function setFocusMode(enabled) {
    document.body.classList.toggle("focus-mode", enabled);
    focusToggle.textContent = enabled ? "Exit focus" : "Focus mode";
    focusToggle.setAttribute("aria-pressed", String(enabled));
}

focusToggle.addEventListener("click", () => {
    setFocusMode(!document.body.classList.contains("focus-mode"));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" &&
        document.body.classList.contains("focus-mode")) {
        setFocusMode(false);
        focusToggle.focus();
    }
});

setFocusMode(false);
