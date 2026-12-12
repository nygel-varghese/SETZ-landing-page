// SETZ landing page interactions â€” plain JavaScript
document.addEventListener("DOMContentLoaded", () => {
  // Draw the Lucide SVG icons from the data-lucide attributes.
  if (window.lucide) window.lucide.createIcons();

  // Mobile navigation
  const menu = document.getElementById("mobileMenu");
  const openButton = document.getElementById("menuOpen");
  const firstMenuLink = menu.querySelector('a[href^="#"]');
  function closeMenu(restoreFocus = true) {
    menu.hidden = true;
    openButton.setAttribute("aria-expanded", "false");
    openButton.setAttribute("aria-label", "Open menu");
    openButton.querySelector("[data-lucide]").setAttribute("data-lucide", "menu");
    if (window.lucide) window.lucide.createIcons();
    if (restoreFocus) openButton.focus();
  }
  openButton.addEventListener("click", () => {
    if (!menu.hidden) {
      closeMenu();
      return;
    }
    menu.hidden = false;
    openButton.setAttribute("aria-expanded", "true");
    openButton.setAttribute("aria-label", "Close menu");
    openButton.querySelector("[data-lucide]").setAttribute("data-lucide", "x");
    if (window.lucide) window.lucide.createIcons();
    firstMenuLink.focus();
  });
  document.addEventListener("click", event => {
    if (!menu.hidden && !menu.contains(event.target) && !openButton.contains(event.target)) closeMenu(false);
  });
  menu.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", () => closeMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.hidden) closeMenu();
  });

  // Keep the hero callback form from submitting to the current page until a destination is configured.
  const heroForm = document.getElementById("heroLeadForm");
  const heroFormFeedback = document.getElementById("heroFormFeedback");
  heroForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!heroForm.reportValidity()) return;
    heroFormFeedback.textContent = "Callback requests are not connected yet. Please use the project enquiry form below.";
  });

  // Solutions tabs
  const solutionData = {
    mechanical: {
      number: "01", title: "Mechanical systems", icon: "wind",
      intro: "Mechanical services planned and coordinated as part of the wider building environment.",
      scope: ["HVAC systems", "Ventilation and air distribution", "Mechanical plant and equipment", "Testing and commissioning"]
    },
    electrical: {
      number: "02", title: "Electrical systems", icon: "zap",
      intro: "Electrical infrastructure integrated with building requirements, operational needs and project interfaces.",
      scope: ["Power distribution", "Lighting systems", "Containment and cabling", "Testing and commissioning"]
    },
    plumbing: {
      number: "03", title: "Public health and plumbing", icon: "droplets",
      intro: "Water services and drainage coordinated with the building layout and other MEP disciplines.",
      scope: ["Water supply systems", "Drainage and sanitary systems", "Pumps and associated equipment", "Installation and testing"]
    },
    integrated: {
      number: "04", title: "Integrated MEP delivery", icon: "workflow",
      intro: "A coordinated approach to scope, interfaces and execution across the MEP package.",
      scope: ["MEP coordination", "Procurement and installation", "Quality and safety processes", "Handover and close-out"]
    }
  };
  const tabs = document.querySelectorAll(".solution-tab");
  const panelNumber = document.getElementById("panelNumber");
  const panelTitle = document.getElementById("panelTitle");
  const panelIntro = document.getElementById("panelIntro");
  const panelScope = document.getElementById("panelScope");
  const panelIcon = document.getElementById("panelIcon");
  function updateTabOrientation() {
    const tablet = window.matchMedia("(max-width: 900px) and (min-width: 681px)").matches;
    document.querySelector(".solution-tabs").setAttribute("aria-orientation", tablet ? "horizontal" : "vertical");
  }
  updateTabOrientation();
  window.addEventListener("resize", updateTabOrientation, { passive: true });

  function selectSolution(key) {
    const item = solutionData[key];
    if (!item) return;
    tabs.forEach(tab => {
      const selected = tab.dataset.tab === key;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });
    panelNumber.textContent = `DISCIPLINE / ${item.number}`;
    panelTitle.textContent = item.title;
    panelIntro.textContent = item.intro;
    panelScope.replaceChildren(...item.scope.map(text => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }));
    const selectedTab = document.querySelector(`.solution-tab[data-tab="${key}"]`);
    document.getElementById("solutionPanel").setAttribute("aria-labelledby", selectedTab.id);
    panelIcon.setAttribute("data-lucide", item.icon);
    if (window.lucide) window.lucide.createIcons();
  }
  tabs.forEach(tab => {
    tab.addEventListener("click", () => selectSolution(tab.dataset.tab));
    tab.addEventListener("keydown", event => {
      const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
      const backward = event.key === "ArrowUp" || event.key === "ArrowLeft";
      if (!forward && !backward) return;
      event.preventDefault();
      const index = Array.from(tabs).indexOf(tab);
      const next = (index + (forward ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus();
      selectSolution(tabs[next].dataset.tab);
    });
  });

  // Prototype enquiry form: validate and copy, but do not transmit.
  const form = document.getElementById("enquiryForm");
  const feedback = document.getElementById("formFeedback");
  const copyButton = document.getElementById("copyButton");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "SETZ project enquiry",
      `Name: ${data.get("name")}`,
      `Company: ${data.get("company") || ""}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || ""}`,
      "",
      "Project details:",
      data.get("message")
    ].join("\n");
    try {
      await navigator.clipboard.writeText(message);
      feedback.textContent = "Enquiry copied. You can now paste it into your email or project communication.";
      copyButton.innerHTML = 'Copied <i data-lucide="check"></i>';
      if (window.lucide) window.lucide.createIcons();
    } catch {
      feedback.textContent = "Copy is unavailable in this browser. Please select and copy your enquiry details.";
    }
  });

});

