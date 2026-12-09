const mount = document.getElementById("remark42");
if (mount) {
  function palette(theme) {
    const probe = document.createElement("span");
    probe.className = "comment-palette-" + theme;
    document.body.append(probe);
    const hex = getComputedStyle(probe)
      .getPropertyValue("--remark-accent")
      .trim()
      .slice(1);
    probe.remove();
    const rgb = hex
      .match(/../g)
      .map((pair) => parseInt(pair, 16))
      .join(", ");
    return { "--primary-color": rgb, "--link-color": rgb };
  }
  window.remark_config = {
    host: "https://comments.grumpypug.dev",
    site_id: "grumpypug",
    url: mount.dataset.thread,
    theme: document.documentElement.dataset.theme,
    custom_properties: {
      "--font-family": getComputedStyle(document.documentElement)
        .getPropertyValue("--font-body")
        .trim(),
      ...palette("light"),
    },
    custom_properties_dark: palette("dark"),
  };
  const script = document.createElement("script");
  script.type = "module";
  script.src = window.remark_config.host + "/web/embed.mjs";
  script.addEventListener("error", () => {
    mount.textContent = "Comments are temporarily unavailable.";
  });
  document.head.append(script);
}
