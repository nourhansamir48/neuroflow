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

const lineSpacingSelect = createReadingSelect(
    "lineSpacingSelect",
    "Spacing",
    [
        ["1.65", "Compact"],
        ["1.95", "Comfortable"],
        ["2.3", "Relaxed"]
    ],
    "1.95"
);

const readingWidthSelect = createReadingSelect(
    "readingWidthSelect",
    "Width",
    [
        ["520", "Narrow"],
        ["660", "Balanced"],
        ["800", "Wide"]
    ],
    "800"
);

function applyReadingComfort() {
    readingArticle.style.setProperty(
        "--reading-line-height",
        lineSpacingSelect.value
    );

    readingArticle.style.setProperty(
        "--reading-width",
        `${readingWidthSelect.value}px`
    );
}

lineSpacingSelect.addEventListener("change", applyReadingComfort);
readingWidthSelect.addEventListener("change", applyReadingComfort);

applyReadingComfort();

const preferencesKey = "neuroflow-preferences-v1";

function saveReadingPreferences() {
    try {
        localStorage.setItem(preferencesKey, JSON.stringify({
            fontSize: fontSizeSelect.value,
            lineSpacing: lineSpacingSelect.value,
            readingWidth: readingWidthSelect.value,
            focusMode: document.body.classList.contains("focus-mode")
        }));
    } catch {
        return;
    }
}

function restoreSelect(select, value) {
    if ([...select.options].some(option => option.value === value)) {
        select.value = value;
    }
}

function loadReadingPreferences() {
    try {
        const saved = JSON.parse(localStorage.getItem(preferencesKey));

        if (!saved) return;

        restoreSelect(fontSizeSelect, saved.fontSize);
        restoreSelect(lineSpacingSelect, saved.lineSpacing);
        restoreSelect(readingWidthSelect, saved.readingWidth);

        setFocusMode(saved.focusMode === true);
        applyFontSize();
        applyReadingComfort();
    } catch {
        return;
    }
}

readingToolbar.addEventListener("change", saveReadingPreferences);
focusToggle.addEventListener("click", saveReadingPreferences);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        saveReadingPreferences();
    }
});

const resetPreferences = document.createElement("button");
resetPreferences.id = "resetPreferences";
resetPreferences.type = "button";
resetPreferences.textContent = "Reset settings";

readingToolbar.appendChild(resetPreferences);

resetPreferences.addEventListener("click", () => {
    fontSizeSelect.value = "17";
    lineSpacingSelect.value = "1.95";
    readingWidthSelect.value = "800";

    setFocusMode(false);
    applyFontSize();
    applyReadingComfort();
    saveReadingPreferences();
});

loadReadingPreferences();
