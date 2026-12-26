const novelText = document.querySelector(".novel-text");
const fontButtons = document.querySelectorAll(
    ".font-controls button"
);

if (novelText && fontButtons.length > 0) {
    const allowedSizes = ["small", "medium", "large"];

    const savedSize = localStorage.getItem("novel-font-size");
    const initialSize = allowedSizes.includes(savedSize)
        ? savedSize
        : "medium";

    const applyFontSize = (size) => {
        novelText.dataset.fontSize = size;

        fontButtons.forEach((button) => {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.fontSize === size)
            );
        });
    };

    applyFontSize(initialSize);

    fontButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const size = button.dataset.fontSize;

            applyFontSize(size);
            localStorage.setItem("novel-font-size", size);
        });
    });
}