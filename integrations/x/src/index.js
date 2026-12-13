(() => {
  const actions = document.querySelector(".entry-actions ul");

  if (!actions || actions.querySelector("[data-x-share]")) {
    return;
  }

  const title = document
    .querySelector("#page-header-title a, #page-header-title")
    ?.textContent.trim();

  const articleUrl = document.querySelector(
    'a[data-original-link="true"]',
  )?.href;

  if (!title || !articleUrl) {
    return;
  }

  const item = document.createElement("li");
  const button = document.createElement("button");

  item.dataset.xShare = "true";

  button.className = "page-button";
  button.type = "button";
  button.title = "Share on X";
  button.setAttribute("aria-label", "Share on X");

  const icon = createXIcon();
  icon.classList.add("icon");
  icon.setAttribute("width", "20");
  icon.setAttribute("height", "20");
  icon.setAttribute("aria-hidden", "true");

  button.appendChild(icon);

  button.addEventListener("click", () => {
    const url = new URL("https://x.com/intent/tweet");

    url.searchParams.set("text", title);
    url.searchParams.set("url", articleUrl);

    window.open(url.toString(), "_blank", "noopener,noreferrer");
  });

  item.appendChild(button);
  actions.appendChild(item);
})();
