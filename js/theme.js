const themeButton = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "night") {
    document.documentElement.setAttribute("data-theme", "night");
    themeIcon.src = themeIcon.dataset.sun;
    themeButton.setAttribute("aria-label", "昼モードへ");
}

themeButton.addEventListener("click", function() {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "night") {
        document.documentElement.setAttribute("data-theme", "day");
        themeIcon.src = themeIcon.dataset.moon;
        themeButton.setAttribute("aria-label", "夜モードへ");
        localStorage.setItem("theme", "day");
    } else {
        document.documentElement.setAttribute("data-theme", "night");
        themeIcon.src = themeIcon.dataset.sun;
        themeButton.setAttribute("aria-label", "昼モードへ");
        localStorage.setItem("theme", "night");
    }
});