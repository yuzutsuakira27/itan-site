const bookmarkButton = document.getElementById("bookmark-button");

if (bookmarkButton) {
    const bookmarkKey = "novel-bookmark";

    const currentPage = window.location.pathname;
    const novelTitle = document.querySelector(".novel h1")?.textContent.trim();

    const updateBookmarkButton = () => {
        const savedBookmark = JSON.parse(
            localStorage.getItem(bookmarkKey) || "null"
        );

        const isBookmarked = savedBookmark?.url === currentPage;

        bookmarkButton.setAttribute("aria-pressed", String(isBookmarked));
        bookmarkButton.textContent = isBookmarked
            ? "しおりを解除"
            : "しおりを挟む";
    };

    bookmarkButton.addEventListener("click", () => {
        const savedBookmark = JSON.parse(
            localStorage.getItem(bookmarkKey) || "null"
        );

        if (savedBookmark?.url === currentPage) {
            localStorage.removeItem(bookmarkKey);
        } else {
            localStorage.setItem(bookmarkKey, JSON.stringify({
                url: currentPage,
                title: novelTitle || "保存した小説"
            }));
        }

        updateBookmarkButton();
    });

    updateBookmarkButton();
}