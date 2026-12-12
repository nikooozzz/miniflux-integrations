(() => {
    const title = document.querySelector("#page-header-title a")?.textContent;
    const actions = document.querySelector(".entry-actions ul");

    if (!title || !actions) {
        return;
    }

    // Create the Bluesky button
    const item = document.createElement("li");
    const button = document.createElement("button");

    button.className = "page-button";
    button.title = "Share on Bluesky";
    button.setAttribute("aria-label", "Share on Bluesky");

    // Create the Bluesky SVG icon
    const icon = createBlueskyIcon();
    icon.classList.add("icon");
    icon.style.transform = "translateY(4px)";
    icon.setAttribute("width", "20");
    icon.setAttribute("height", "20");
    icon.setAttribute("aria-hidden", "true");

    button.appendChild(icon);

    // Open Bluesky's compose window
    button.addEventListener("click", () => {
        const url = new URL("https://bsky.app/intent/compose");
        url.searchParams.set("text", title.trim());

        window.open(url.toString(), "_blank");
    });

    item.appendChild(button);
    actions.appendChild(item);
})();