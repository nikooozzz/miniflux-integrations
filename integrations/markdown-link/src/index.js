(() => {
    const actions = document.querySelector(".entry-actions ul");

    if (!actions || actions.querySelector("[data-markdown-link]")) {
        return;
    }

    const title = document.querySelector(
        "#page-header-title a"
    )?.textContent.trim();

    const articleUrl = document.querySelector(
        'a[data-original-link="true"]'
    )?.href;

    if (!title || !articleUrl) {
        return;
    }

    const item = document.createElement("li");
    const button = document.createElement("button");

    item.dataset.markdownLink = "true";

    button.className = "page-button";
    button.type = "button";
    button.title = "Copy Markdown link";

    const icon = createMarkdownLinkIcon();
    icon.classList.add("icon");
    icon.setAttribute("width", "20");
    icon.setAttribute("height", "20");
    icon.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.className = "icon-label";
    label.textContent = "Copy Markdown";

    button.appendChild(icon);
    button.appendChild(label);

    button.addEventListener("click", async () => {
        const markdown = `[${title}](${articleUrl})`;

        try {
            await navigator.clipboard.writeText(markdown);
        } catch (error) {
            console.error("Could not copy Markdown link:", error);
        }
    });

    item.appendChild(button);
    actions.appendChild(item);
})();