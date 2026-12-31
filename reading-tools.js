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

const readingArticle = document.querySelector(".reading-article");

function createReadingSelect(id, labelText, options, defaultValue) {
    const label = document.createElement("label");
    const select = document.createElement("select");

    label.textContent = labelText;
    select.id = id;

    options.forEach(([value, text]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        select.appendChild(option);
    });

    select.value = defaultValue;
    label.appendChild(select);
    readingToolbar.appendChild(label);

    return select;
}

const fontSizeSelect = createReadingSelect(
    "fontSizeSelect",
    "Text size",
    [
        ["17", "Standard"],
        ["20", "Large"],
        ["23", "Extra large"]
    ],
    "17"
);

function applyFontSize() {
    readingArticle.style.setProperty(
        "--reading-font-size",
        `${fontSizeSelect.value}px`
    );
}

fontSizeSelect.addEventListener("change", applyFontSize);
applyFontSize();
