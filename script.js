
(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const $ = id => document.getElementById(id);

  const safeUrl = value => {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
    } catch {
      return "#";
    }
  };

  // NSFW CONTENT SYSTEM


  function allowNsfw(item) {
    return true;
  }


  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const setImage = (img, source) => {
    img.src = source || "";
    img.onerror = () => {
      img.style.display = "none";
      img.parentElement?.classList.add("image-unavailable");
    };
  };

  // CREATOR INFORMATION
  $("creatorName").textContent = config.creatorName || "Paca3150";
  $("heroDescription").textContent = config.description || "";
  $("creatorBio").textContent = config.description || "";
  $("heroHandle").textContent = config.handle || "@Pacasaiko";
  $("profileHandle").textContent = config.handle || "@Pacasaiko";
  $("year").textContent = new Date().getFullYear();

  document.title = `${config.creatorName || "Paca3150"} // DIGITAL ARCHIVE`;

  const profileImage = config.profileImage || "assets/Profineimage.png";
  setImage($("heroImage"), profileImage);
  setImage($("profileImage"), profileImage);

  // WORKS GALLERY
  const works = config.works || [];
  const workGrid = $("workGrid");
  const workFilters = $("workFilters");

  const categories = [
    "ALL",
    ...new Set(works.map(item => item.category).filter(Boolean)),
    ...(works.some(item => item.nsfw) ? ["NSFW"] : [])
  ];


  function openPreview(item) {
    $("lightboxImage").src = item.image;
    $("lightboxImage").alt = item.title || "Artwork";
    $("lightboxTitle").textContent = item.title || "Untitled";

    // NSFW WARNING SYSTEM
    setupNsfwPreview(item);

    const lightbox = $("lightbox");

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    // MULTIPLE SALES / DISTRIBUTION CHANNELS
    const linksContainer = $("lightboxLinks");
    linksContainer.innerHTML = "";

    // New format: item.links = [{ name, url, label? }, ...]
    // Backward compatibility: old item.url becomes a single VIEW ORIGINAL link.
    const itemLinks = Array.isArray(item.links)
      ? item.links
      : (item.url ? [{ name: "VIEW ORIGINAL", url: item.url }] : []);

    itemLinks.forEach(channel => {
      if (!channel || !channel.url) return;

      const href = safeUrl(channel.url);
      if (href === "#") return;

      const link = make(
        "a",
        "lightbox-channel-link",
        `${channel.label || channel.name || "OPEN CHANNEL"} ↗`
      );

      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      linksContainer.append(link);
    });

    linksContainer.hidden = itemLinks.length === 0 || !linksContainer.childElementCount;
  }


  function renderWorks(category = "ALL") {
    workGrid.innerHTML = "";

    const filtered = category === "ALL"
      ? works
      : category === "NSFW"
        ? works.filter(item => item.nsfw)
        : works.filter(item => item.category === category);

    $("workCount").textContent =
      `${String(filtered.length).padStart(2, "0")} ITEMS`;

    filtered.forEach((item, index) => {
      const card = make("button", "work-card");
      card.type = "button";

      const media = make("div", "work-media");
      if (item.nsfw) {
        media.classList.add("nsfw-content");

        const warning = make(
          "span",
          "nsfw-badge",
          "18+ / NSFW"
        );

        media.append(warning);
      }
      const image = make("img");
      image.src = item.image;
      image.alt = item.title || "Artwork";
      image.loading = "lazy";

      image.onerror = () => {
        image.style.display = "none";
        media.classList.add("image-unavailable");
        media.append(make("span", "", "IMAGE NOT FOUND"));
      };

      const overlay = make("span", "work-open", "↗");
      const meta = make("div", "work-meta");
      const number = make(
        "span",
        "work-number",
        `NO. ${item.number || String(index + 1).padStart(3, "0")}`
      );

      const categoryLabel = make(
        "span",
        "work-category",
        item.category || "ARTWORK"
      );

      meta.append(number, categoryLabel);

      const title = make("h3", "work-title", item.title || "Untitled");
      media.append(image, overlay);
      card.append(media, meta, title);

      card.addEventListener("click", () => {

        if (!allowNsfw(item)) return;

        if (image.naturalWidth > 0) {
          openPreview(item);
        }
      });
      workGrid.append(card);
    });

    if (!filtered.length) {
      workGrid.append(make("p", "empty-state", "NO DATA IN THIS CATEGORY."));
    }
  }

  categories.forEach((category, index) => {
    const button = make(
      "button",
      index === 0 ? "filter-button active" : "filter-button",
      category
    );

    button.dataset.category = category;

    button.type = "button";
    button.addEventListener("click", () => {
      workFilters.querySelectorAll("button").forEach(item => {
        item.classList.remove("active");
      });
      button.classList.add("active");
      renderWorks(category);
    });

    workFilters.append(button);
  });

  renderWorks();

  // FANART GALLERY
  const fanartGrid = $("fanartGrid");

  (config.fanart || []).forEach((item, index) => {
    const card = make("button", "fanart-card");
    card.type = "button";

    const image = make("img");
    image.src = item.image;
    image.alt = item.title || "Fanart";
    image.loading = "lazy";

    image.onerror = () => {
      image.style.display = "none";
      card.classList.add("image-unavailable");
      card.append(make("span", "", "IMAGE NOT FOUND"));
    };

    const label = make(
      "span",
      "fanart-label",
      `FANART // ${String(index + 1).padStart(2, "0")}`
    );

    card.append(image, label);

    card.addEventListener("click", () => {

      if (!allowNsfw(item)) return;

      if (image.naturalWidth > 0) {
        openPreview(item);
      }

    });

    fanartGrid.append(card);
  });

  // SKILLS
  const skillList = $("skillList");

  (config.skills || []).forEach(skill => {
    const item = make("span", "skill-tag", skill);
    skillList.append(item);
  });

  // SOCIAL LINKS
  const profileSocials = $("profileSocials");

  (config.socials || []).forEach(item => {
    const link = make("a", "social-link");
    link.href = safeUrl(item.url);
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.append(
      make("span", "social-code", item.code || "SOCIAL"),
      make("strong", "", item.name),
      make("span", "social-arrow", "↗")
    );

    profileSocials.append(link);
  });

  // SUPPORT LINKS
  const supportGrid = $("supportGrid");

  (config.support || []).forEach(item => {
    const link = make("a", "support-card");
    link.href = safeUrl(item.url);
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const top = make("div", "support-top");
    top.append(
      make("span", "support-code", `ACCESS_${item.code || "00"}`),
      make("span", "support-arrow", "↗")
    );
    
    const symbol = make("div", "support-symbol");

    if (item.logo) {
      const logo = make("img", "support-logo");

      logo.src = item.logo;
     // logo.src = safeUrl(item.logo);
      logo.alt = `${item.name} logo`;
      logo.loading = "lazy";

      logo.onerror = () => {
        logo.remove();
        symbol.textContent = "◈";
      };

      symbol.append(logo);
    } else {
      symbol.textContent = "◈";
    }
    const title = make("h3", "", item.name);
    const description = make("p", "", item.description || "");
    const action = make("span", "support-action", "OPEN CHANNEL →");

    //link.append(top, symbol, title, description, action);
    link.append(top, symbol, title, description, action);
    supportGrid.append(link);
  });

  // LIGHTBOX
  function closePreview() {
    $("lightbox").classList.remove("open");
    $("lightbox").setAttribute("aria-hidden", "true");
    $("lightboxImage").src = "";
    document.body.classList.remove("modal-open");
  }

  $("lightboxClose").addEventListener("click", closePreview);

  $("lightbox").addEventListener("click", event => {
    if (event.target === $("lightbox")) closePreview();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePreview();
  });

  // MOBILE MENU
  $("menuToggle").addEventListener("click", () => {
    $("mainNav").classList.toggle("open");
  });

  $("mainNav").querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      $("mainNav").classList.remove("open");
    });
  });

  // THEME
  const themeToggle = $("themeToggle");

  try {
    if (localStorage.getItem("paca3150-theme") === "light") {
      document.documentElement.classList.add("light");
    }
  } catch { }

  themeToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("light");

    const theme = document.documentElement.classList.contains("light")
      ? "light"
      : "dark";

    try {
      localStorage.setItem("paca3150-theme", theme);
    } catch { }
  });


  /* =========================================
     NSFW IMAGE PREVIEW SYSTEM
  ========================================= */

  const setupNsfwPreview = (item) => {
    const image = $("lightboxImage");
    const warning = $("lightboxWarning");
    const revealButton = $("lightboxReveal");

    if (!image || !warning || !revealButton) return;

    const isNsfw = item?.nsfw === true;

    // Reset previous image state
    image.classList.remove("nsfw-blurred", "is-revealed");

    // Reset warning
    warning.hidden = !isNsfw;

    // Remove previous button event
    revealButton.onclick = null;

    if (!isNsfw) return;

    // Blur image
    image.classList.add("nsfw-blurred");

    // Reveal image after confirmation
    revealButton.onclick = () => {
      image.classList.remove("nsfw-blurred");
      image.classList.add("is-revealed");
      warning.hidden = true;
    };
  };



  // CYBER SCROLL PROGRESS
  const progress = make("div", "scroll-progress");
  const progressBar = make("div", "scroll-progress-bar");

  progress.append(progressBar);
  document.body.append(progress);

  let ticking = false;

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollHeight > 0
      ? (scrollTop / scrollHeight) * 100
      : 0;

    progressBar.style.width = `${percentage}%`;
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollProgress);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", updateScrollProgress);
  updateScrollProgress();




})()