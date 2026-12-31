
const flowLines = document.getElementById("flowLines");

const svgNamespace = "http://www.w3.org/2000/svg";

for (let i = 0; i < 24; i++) {
    const ellipse = document.createElementNS(
        svgNamespace,
        "ellipse"
    );

    ellipse.setAttribute("cx", "200");
    ellipse.setAttribute("cy", "200");
    ellipse.setAttribute("rx", 55 + i * 3.5);
    ellipse.setAttribute("ry", 160 - i * 2.4);

    ellipse.setAttribute(
        "transform",
        `rotate(${i * 7.5} 200 200)`
    );

    ellipse.setAttribute("fill", "none");
    ellipse.setAttribute("stroke", "#758467");
    ellipse.setAttribute("stroke-width", "0.9");
    ellipse.setAttribute("opacity", "0.65");

    flowLines.appendChild(ellipse);
}

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

function closeMenu() {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        navigation.classList.contains("is-open")
    ) {
        closeMenu();
        menuToggle.focus();
    }
});
