(() => {
    const actions = document.querySelector(".entry-actions ul");

    if (!actions || actions.querySelector("[data-bluesky-share]")) {
        return;
    }

    const title = document.querySelector(
        "#page-header-title a, #page-header-title"
    )?.textContent.trim();

    const originalLink = document.querySelector(
        'a[data-original-link="true"]'
    );

    let articleUrl;

    if (originalLink?.href) {
        try {
            articleUrl = new URL(
                originalLink.href,
                window.location.href
            ).toString();
        } catch {
            articleUrl = null;
        }
    }

    // Nothing useful to share.
    if (!title && !articleUrl) {
        return;
    }

    const item = document.createElement("li");
    const button = document.createElement("button");

    item.dataset.blueskyShare = "true";

    button.className = "page-button";
    button.title = "Share on Bluesky";

    const icon = createBlueskyIcon();
    icon.classList.add("icon");
    icon.setAttribute("width", "20");
    icon.setAttribute("height", "20");
    icon.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.className = "icon-label";
    label.textContent = "Bluesky";

    button.appendChild(icon);
    button.appendChild(label);

    button.addEventListener("click", () => {
        const text = [title, articleUrl]
            .filter(Boolean)
            .join("\n\n");

        const url = new URL("https://bsky.app/intent/compose");
        url.searchParams.set("text", text);

        window.open(url.toString(), "_blank", "noopener,noreferrer");
    });

    item.appendChild(button);
    actions.appendChild(item);
})();
