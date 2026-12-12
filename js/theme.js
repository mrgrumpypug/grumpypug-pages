const toggles = document.querySelectorAll("[data-theme-toggle]");
function updateLabel() {
  const next =
    document.documentElement.dataset.theme === "light" ? "dark" : "light";
  for (const toggle of toggles) {
    toggle.setAttribute("aria-checked", String(next === "light"));
    toggle.title = next === "dark" ? toggle.dataset.themeDark : toggle.dataset.themeLight;
  }
}
function switchTheme() {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem("theme", nextTheme);
  } catch {}
  if (window.remark_config) window.remark_config.theme = nextTheme;
  window.REMARK42?.changeTheme(nextTheme);
  updateLabel();
}
for (const toggle of toggles) toggle.addEventListener("click", switchTheme);
updateLabel();

const disclosures = document.querySelectorAll(".header-disclosure");
const support = document.querySelector(".support-menu");
const supportTrigger = support.querySelector("summary");
const supportPanel = support.querySelector(".support-popup");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let supportExpanded = support.open;
let wipe = null;

function settleSupport() {
  support.open = supportExpanded;
  wipe?.cancel();
  wipe = null;
}

function setSupportExpanded(expanded) {
  if (expanded === supportExpanded) return;
  supportExpanded = expanded;
  supportTrigger.setAttribute("aria-expanded", String(expanded));
  supportPanel.inert = !expanded;
  if (reducedMotion.matches || !supportPanel.animate) {
    settleSupport();
    return;
  }
  if (wipe) {
    wipe.reverse();
    return;
  }
  support.open = true;
  // Only the clipping row changes height. Its contents retain their full size.
  wipe = supportPanel.animate(
    [{gridTemplateRows:"0fr"}, {gridTemplateRows:"1fr"}],
    {duration:260, easing:"cubic-bezier(.22,.7,.25,1)", fill:"both"}
  );
  if (!expanded) {
    wipe.currentTime = 260;
    wipe.reverse();
  }
  wipe.onfinish = settleSupport;
}
supportTrigger.addEventListener("click", event => {
  event.preventDefault();
  setSupportExpanded(!supportExpanded);
});
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches && wipe) settleSupport();
});
function closeDisclosure(menu) {
  if (menu === support) setSupportExpanded(false);
  else menu.open = false;
}
function closeOutside(target) {
  for (const menu of disclosures) {
    if (menu.open && !menu.contains(target)) closeDisclosure(menu);
  }
}
document.addEventListener("pointerdown", event => closeOutside(event.target));
document.addEventListener("focusin", event => closeOutside(event.target));
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  for (const menu of disclosures) {
    if (!menu.open) continue;
    if (menu.classList.contains("language-picker") && menu.contains(event.target)) event.preventDefault();
    closeDisclosure(menu);
    menu.querySelector("summary").focus();
  }
});

const drawer = document.getElementById("phone-navigation");
const trigger = document.querySelector(".drawer-trigger");
if (drawer && trigger && typeof drawer.showModal === "function") {
  const phones = matchMedia("(max-width: 700px)");
  document.documentElement.classList.add("has-phone-drawer");
  trigger.addEventListener("click", () => {
    closeOutside(trigger);
    drawer.showModal();
    trigger.setAttribute("aria-expanded", "true");
  });
  drawer.querySelector(".drawer-close").addEventListener("click", () => drawer.close());
  drawer.querySelector(".drawer-support").addEventListener("click", () => {
    drawer.close();
    supportTrigger.focus({preventScroll:true});
    setSupportExpanded(true);
  });
  drawer.addEventListener("click", event => {
    if (event.target === drawer) drawer.close();
  });
  drawer.addEventListener("close", () => trigger.setAttribute("aria-expanded", "false"));
  phones.addEventListener("change", () => {
    if (!phones.matches && drawer.open) drawer.close();
  });
  window.addEventListener("pageshow", () => {
    if (drawer.open) drawer.close();
  });
}
