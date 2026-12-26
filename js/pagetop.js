const pageTopButton = document.querySelector(".page-top");

if (pageTopButton) {
    const updatePageTop = () => {
        if (window.scrollY > 300) {
            pageTopButton.classList.add("is-visible");
        } else {
            pageTopButton.classList.remove("is-visible");
        }
    };

    window.addEventListener("scroll", updatePageTop, { passive: true });

    updatePageTop();
}