const resumeBox = document.getElementById("resume-reading");
const resumeLink = document.getElementById("resume-link");

if (resumeBox && resumeLink) {
    try {
        const savedBookmark = JSON.parse(
            localStorage.getItem("novel-bookmark") || "null"
        );

        const storiesPath = new URL("./", window.location.href).pathname;

        if (savedBookmark?.url?.startsWith(storiesPath)) {
            resumeLink.href = savedBookmark.url;
            resumeLink.textContent = savedBookmark.title || "保存した小説";
            resumeBox.hidden = false;
        }
    } catch (error) {
        console.error("しおりの読み込みに失敗しました", error);
    }
}