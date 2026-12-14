// SETZ landing page interactions â€” plain JavaScript
document.addEventListener("DOMContentLoaded", () => {
  // Draw the Lucide SVG icons from the data-lucide attributes.
  if (window.lucide) window.lucide.createIcons();

  // Keep the current section visible in the compact mobile navigation.
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a[href^="#"]');
  const observedSections = Array.from(mobileNavLinks, link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  function setCurrentMobileSection(sectionId) {
    mobileNavLinks.forEach(link => {
      if (link.hash === `#${sectionId}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  if (mobileNavLinks.length) {
    const updateCurrentSection = () => {
      const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
      const pageTop = observedSections[0]?.getBoundingClientRect().top ?? 0;
      const activeSection = observedSections.find(section => section.getBoundingClientRect().bottom > headerHeight + 24);
      if (window.scrollY < 80 || pageTop > headerHeight + 24) mobileNavLinks.forEach(link => link.removeAttribute("aria-current"));
      else if (activeSection) setCurrentMobileSection(activeSection.id);
      else mobileNavLinks.forEach(link => link.removeAttribute("aria-current"));
    };
    window.addEventListener("scroll", updateCurrentSection, { passive: true });
    window.addEventListener("pageshow", updateCurrentSection);
    window.addEventListener("resize", updateCurrentSection, { passive: true });
    updateCurrentSection();
  }

  // The floating return link appears only once the visitor has moved down the page.
  const backToTop = document.querySelector(".back-to-top");
  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 320);
  }
  updateBackToTop();
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  window.addEventListener("pageshow", updateBackToTop);

  // Solutions tabs
  const solutionData = {
    turnkey: {
      title: "Turnkey MEP contracting", icon: "workflow", image: "assets/turnkey-mep.jpg",
      intro: "End-to-end MEP delivery covering engineering, procurement, installation, commissioning and handover.",
      scope: ["Complete MEP project execution", "Multidisciplinary design and technical coordination", "Equipment and materials procurement", "Site installation and construction management", "Quality, HSE, testing and commissioning", "Project documentation and handover"]
    },
    electrical: {
      title: "Electrical systems", icon: "zap", image: "assets/electrical-systems.jpg",
      intro: "Reliable, safe and energy-efficient electrical infrastructure for modern buildings.",
      scope: ["LV power distribution and switchgear", "Electrical panels and control systems", "Lighting and lighting controls", "Power and small power installations", "Cable management systems", "Earthing and lightning protection"]
    },
    mechanical: {
      title: "Mechanical & HVAC systems", icon: "wind", image: "assets/mechanical-hvac.jpg",
      intro: "High-performance HVAC solutions focused on indoor comfort, energy efficiency and reliability.",
      scope: ["Air conditioning and ventilation", "Chilled water systems", "DX and VRF/VRV systems", "Ductwork and air distribution", "Mechanical ventilation and exhaust", "HVAC equipment installation"]
    },
    plumbing: {
      title: "Plumbing & public health systems", icon: "droplets", image: "assets/plumbing-public-health.jpg",
      intro: "Reliable water supply, drainage and sanitary systems designed for hygiene and long-term performance.",
      scope: ["Domestic water supply and distribution", "Hot and cold water systems", "Drainage and wastewater systems", "Water storage and pumping", "Sanitary installations", "Water heating systems"]
    },
    intelligent: {
      title: "ELV, BMS & intelligent building systems", icon: "network", image: "assets/electrical-systems.jpg",
      intro: "Integrated building technologies enhancing connectivity, automation, control and energy efficiency.",
      scope: ["Building Management Systems (BMS)", "Building automation and controls", "Structured cabling and data networks", "CCTV and access control", "Energy monitoring and management", "Smart building solutions"]
    },
    engineering: {
      title: "Engineering & technical solutions", icon: "drafting-compass", image: "assets/engineering-solutions.jpg",
      intro: "Engineering and coordination services ensuring technical compliance, efficiency and system performance.",
      scope: ["MEP engineering and design coordination", "Shop drawings and technical documentation", "Value engineering and optimization", "Technical procurement and material coordination", "Testing and commissioning", "As-built documentation and handover"]
    }
  };
  const tabs = document.querySelectorAll(".solution-tab");
  const panelTitle = document.getElementById("panelTitle");
  const panelIntro = document.getElementById("panelIntro");
  const panelScope = document.getElementById("panelScope");
  const panelIcon = document.getElementById("panelIcon");
  const solutionImage = document.getElementById("solutionImage");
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
    panelTitle.textContent = item.title;
    panelIntro.textContent = item.intro;
    if (item.image) {
      solutionImage.src = item.image;
      solutionImage.hidden = false;
    } else {
      solutionImage.removeAttribute("src");
      solutionImage.hidden = true;
    }
    panelScope.replaceChildren(...item.scope.map(text => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }));
    const selectedTab = document.querySelector(`.solution-tab[data-tab="${key}"]`);
    document.getElementById("solutionPanel").setAttribute("aria-labelledby", selectedTab.id);
    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", item.icon);
    icon.setAttribute("aria-hidden", "true");
    panelIcon.replaceChildren(icon);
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

  // Mobile uses native disclosure rows so each solution opens inline with its own image.
  const mobileAccordion = document.getElementById("solutionsAccordion");
  if (mobileAccordion) {
    Object.entries(solutionData).forEach(([key, item], index) => {
      const details = document.createElement("details");
      details.className = "solution-accordion-item";
      details.dataset.tab = key;
      if (index === 0) details.open = true;

      const summary = document.createElement("summary");
      summary.className = "solution-accordion-heading";
      const icon = document.createElement("i");
      icon.setAttribute("data-lucide", item.icon);
      icon.setAttribute("aria-hidden", "true");
      const title = document.createElement("span");
      title.textContent = item.title;
      const chevron = document.createElement("i");
      chevron.setAttribute("data-lucide", "plus");
      chevron.setAttribute("aria-hidden", "true");
      summary.append(icon, title, chevron);

      const panel = document.createElement("div");
      panel.className = "solution-accordion-panel";
      const copy = document.createElement("div");
      copy.className = "panel-copy";
      const intro = document.createElement("p");
      intro.textContent = item.intro;
      const scope = document.createElement("ul");
      item.scope.forEach(text => {
        const li = document.createElement("li");
        li.textContent = text;
        scope.append(li);
      });
      copy.append(intro, scope);

      const imageFrame = document.createElement("div");
      imageFrame.className = "image-placeholder solution-image";
      imageFrame.setAttribute("aria-hidden", "true");
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = "";
      image.loading = "lazy";
      imageFrame.append(image);
      panel.append(copy, imageFrame);
      details.append(summary, panel);
      mobileAccordion.append(details);

      details.addEventListener("toggle", () => {
        chevron.setAttribute("data-lucide", details.open ? "minus" : "plus");
        if (window.lucide) window.lucide.createIcons();
        if (!details.open) return;
        mobileAccordion.querySelectorAll(".solution-accordion-item[open]").forEach(openItem => {
          if (openItem !== details) {
            openItem.open = false;
            const otherIcon = openItem.querySelector(".solution-accordion-heading>i:last-child");
            if (otherIcon) otherIcon.setAttribute("data-lucide", "plus");
          }
        });
        selectSolution(key);
        if (window.lucide) window.lucide.createIcons();
      });
    });
    if (window.lucide) window.lucide.createIcons();
  }

  // Send enquiries to W3Forms without navigating away from the landing page.
  const form = document.getElementById("enquiryForm");
  const feedback = document.getElementById("formFeedback");
  const submitButton = form.querySelector('button[type="submit"]');
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const captchaToken = form.querySelector('textarea[name="h-captcha-response"]')?.value;
    if (!captchaToken) {
      feedback.classList.add("is-error");
      feedback.textContent = "Please complete the security check before submitting.";
      return;
    }

    submitButton.disabled = true;
    form.setAttribute("aria-busy", "true");
    feedback.classList.remove("is-error");
    feedback.textContent = "Sending your inquiry…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        throw new Error(result?.message || result?.body?.message || result?.error || "We couldn't send your inquiry. Please try again.");
      }

      feedback.textContent = result?.message || result?.body?.message || "Thank you. Your inquiry has been sent.";
      form.reset();
    } catch (error) {
      feedback.classList.add("is-error");
      feedback.textContent = error instanceof TypeError
        ? "We couldn't connect. Check your connection and try again."
        : error.message || "We couldn't send your inquiry. Please try again.";
    } finally {
      submitButton.disabled = false;
      form.removeAttribute("aria-busy");
    }
  });

});

