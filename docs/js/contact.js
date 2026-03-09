const contactTabs = document.querySelectorAll(".contact-tab");
const contactPanels = document.querySelectorAll(".contact-panel");

contactTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;

    contactTabs.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });

    contactPanels.forEach((panel) => {
      panel.classList.remove("active");
      panel.hidden = true;
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const activePanel = document.getElementById(`panel-${target}`);
    activePanel.classList.add("active");
    activePanel.hidden = false;
  });
});
