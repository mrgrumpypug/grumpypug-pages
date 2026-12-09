for (const button of document.querySelectorAll("[data-copy-citation]")) {
  let timer;
  button.addEventListener("click", async () => {
    const source = button.closest("article").querySelector(".citation-source");
    const feedback = button.parentElement.querySelector("[role=status]");
    try {
      await navigator.clipboard.writeText(source.textContent);
      button.textContent = "Copied";
      feedback.textContent = "Citation copied.";
      clearTimeout(timer);
      timer = setTimeout(() => {button.textContent = "Copy BibTeX"; feedback.textContent = "";}, 1800);
    } catch {
      const details = source.closest("details");
      details.open = true;
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Citation selected. Use your device’s copy command.";
    }
  });
  button.hidden = false;
}
