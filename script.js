(() => {
  "use strict";
  const config = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const DEFAULT_IMAGE = "assets/Profineimage.png";

  const safeUrl = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
    } catch { return "#"; }
  };

  const encodeAssetPath = (path) => {
    if (!path) return DEFAULT_IMAGE;
    return encodeURI(path);
  };

  const applyImageWithFallback = (imgEl, srcValue) => {
    const targetSrc = encodeAssetPath(srcValue || DEFAULT_IMAGE);
    imgEl.onerror = () => {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = "1";
      imgEl.src = encodeAssetPath(DEFAULT_IMAGE);
    };
    imgEl.src = targetSrc;
  };

  const makeLink = (url, className, label) => {
    const a = document.createElement("a");
    a.href = safeUrl(url);
    a.className = className;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", label);
    return a;
  };

  $("creatorName").textContent = config.creatorName || "Creator";
  $("footerName").textContent = config.creatorName || "Creator";
  $("tagline").textContent = config.tagline || "";
  $("year").textContent = new Date().getFullYear();
  applyImageWithFallback($("avatar"), config.avatar || DEFAULT_IMAGE);

  const socials = $("socialLinks");
  (config.socials || []).forEach(item => {
    const a = makeLink(item.url, "social-link", item.name);
    const symbol = document.createElement("span");
    symbol.className = "social-symbol";
    symbol.textContent = item.symbol || "↗";
    const text = document.createElement("span");
    text.textContent = item.label || item.name;
    a.append(symbol, text);
    socials.append(a);
  });

  const featured = config.featured || {};
  $("featuredTitle").textContent = featured.title || "Featured";
  $("featuredDescription").textContent = featured.description || "";
  applyImageWithFallback($("featuredImage"), featured.image || DEFAULT_IMAGE);
  $("featuredImageLink").href = safeUrl(featured.url);
  $("featuredAction").href = safeUrl(featured.url);

  const list = $("linkList");
  const links = config.links || [];
  $("linkCount").textContent = `${String(links.length).padStart(2, "0")} LINKS`;
  links.forEach(item => {
    const a = makeLink(item.url, "link-card", `เปิด ${item.title}`);
    const icon = document.createElement("span");
    icon.className = "link-icon";
    if (item.image) {
      const img = document.createElement("img");
      applyImageWithFallback(img, item.image);
      img.alt = "";
      icon.append(img);
    } else {
      icon.textContent = item.symbol || "↗";
      if ((item.symbol || "").length > 3) icon.style.fontSize = "10px";
    }
    const copy = document.createElement("span");
    copy.className = "link-copy";
    const title = document.createElement("strong");
    title.textContent = item.title || "Untitled link";
    const description = document.createElement("small");
    description.textContent = item.description || "";
    copy.append(title, description);
    const arrow = document.createElement("span");
    arrow.className = "link-arrow";
    arrow.textContent = "↗";
    a.append(icon, copy, arrow);
    list.append(a);
  });

  const toast = (message) => {
    $("toast").textContent = message;
    $("toast").classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => $("toast").classList.remove("show"), 2200);
  };

  $("themeToggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("light");
    const isLight = document.documentElement.classList.contains("light");
    document.querySelector('meta[name="theme-color"]').content = isLight ? "#f2f1f7" : "#11121a";
    try { localStorage.setItem("xter-theme", isLight ? "light" : "dark"); } catch {}
  });
  try {
    if (localStorage.getItem("xter-theme") === "light") {
      document.documentElement.classList.add("light");
      document.querySelector('meta[name="theme-color"]').content = "#f2f1f7";
    }
  } catch {}

  $("shareButton").addEventListener("click", async () => {
    const shareData = { title: document.title, text: config.tagline || "Support my work", url: location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(location.href);
        toast("คัดลอกลิงก์เว็บไซต์แล้ว");
      } else toast("คัดลอก URL จากแถบที่อยู่ได้เลย");
    } catch (error) {
      if (error.name !== "AbortError") toast("ไม่สามารถแชร์ได้ในขณะนี้");
    }
  });
})();
