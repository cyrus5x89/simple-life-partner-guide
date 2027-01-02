/* Simple Life Rituals - Partner Guide v2.0
   One-tap low-tech Vietnamese link generator for Melissa Carter & Lauren Mitchell. */

(function () {
  "use strict";

  var FALLBACK_CONFIG = {
    version: "2.0",
    brand: {
      name: "Simple Life Rituals",
      baseUrl: "https://simpleliferituals.com",
      supportEmail: "info@simpleliferituals.com"
    },
    destinations: [
      {
        id: "scalp_comb",
        label: "Lược Tra Dầu Da Đầu ($29.95 -> $25.46)",
        shortLabel: "Lược Tra Dầu",
        badge: "Best cho Melissa",
        path: "/products/precision-scalp-oil-applicator-comb",
        tier: "",
        price: "$25.46 (giảm 15%)"
      },
      {
        id: "hair_towel",
        label: "Khăn Quấn Tóc Siêu Nhẹ ($25.00 -> $21.25)",
        shortLabel: "Khăn Quấn Tóc",
        badge: "Best cho Lauren",
        path: "/products/hair-towel-wrap",
        tier: "",
        price: "$21.25 (giảm 15%)"
      },
      {
        id: "wash_day_duo",
        label: "Combo 2 Món: Lược + Khăn ($54.95 -> $41.71)",
        shortLabel: "Combo 2 Món",
        badge: "Giảm 15% + Tự trừ $5",
        path: "/products/precision-scalp-oil-applicator-comb",
        wrapPath: "/products/hair-towel-wrap",
        tier: "duo",
        price: "$41.71 (tiết kiệm $13.24)"
      },
      {
        id: "trio_set",
        label: "Set 3 Món: 1 Lược + 2 Khăn ($79.95 -> $57.96)",
        shortLabel: "Set 3 Món",
        badge: "Giảm 15% + Tự trừ $10",
        path: "/products/hair-towel-wrap",
        tier: "trio",
        price: "$57.96 (tiết kiệm $21.99)"
      }
    ],
    channels: [
      { id: "fb_comment", label: "Bình luận ghim dưới Reels / Bài viết", shortLabel: "Bình luận Reels", utmSource: "facebook", utmMedium: "team", utmContent: "pinned_comment" },
      { id: "fb_cta", label: "Nút Tìm hiểu thêm đầu Page", shortLabel: "Nút Đầu Page", utmSource: "facebook", utmMedium: "team", utmContent: "page_cta" },
      { id: "fb_intro", label: "Link Website phần Giới thiệu", shortLabel: "Giới thiệu Page", utmSource: "facebook", utmMedium: "team", utmContent: "page_intro" },
      { id: "ig_bio", label: "Instagram Bio Link", shortLabel: "Instagram Bio", utmSource: "instagram", utmMedium: "team", utmContent: "bio_link" },
      { id: "pinterest_pin", label: "Pinterest Pin", shortLabel: "Pinterest Pin", utmSource: "pinterest", utmMedium: "team", utmContent: "pin_url" }
    ],
    partners: [
      {
        id: "melissa_carter",
        partnerName: "Melissa Carter",
        discountCode: "MELISSA15",
        discountLabel: "15% OFF + $5/$10 Bundle",
        status: "active",
        pages: [
          {
            slug: "melissa_carter",
            name: "Melissa Carter",
            tagline: "A little bit of everything",
            monogram: "MC",
            facebookUrl: "https://www.facebook.com/profile.php?id=61598355357463",
            platform: "Facebook",
            focusLabel: "Chủ lực: Lược Tra Dầu & Combo 2 Món",
            defaultChannel: "fb_comment",
            defaultDestination: "scalp_comb"
          }
        ]
      },
      {
        id: "lauren_mitchell",
        partnerName: "Lauren Mitchell",
        discountCode: "LAUREN15",
        discountLabel: "15% OFF + $5/$10 Bundle",
        status: "active",
        pages: [
          {
            slug: "lauren_mitchell",
            name: "Lauren Mitchell",
            tagline: "Sunshine, messy hair & little adventures",
            monogram: "LM",
            facebookUrl: "https://www.facebook.com/lauren.mitchell.ST/",
            platform: "Facebook",
            focusLabel: "Chủ lực: Khăn Quấn Tóc & Combo 2 Món",
            defaultChannel: "fb_comment",
            defaultDestination: "hair_towel"
          }
        ]
      }
    ]
  };

  var state = {
    config: FALLBACK_CONFIG,
    flatPages: [],
    selectedSlug: "melissa_carter",
    selectedDestId: "scalp_comb",
    selectedChannelId: "fb_comment",
    customOverride: null
  };

  var dom = {};
  var toastTimer = null;

  function sanitizeCode(raw) {
    return String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "") || "MELISSA15";
  }

  function sanitizeSlug(raw) {
    return (
      String(raw || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "_")
        .replace(/^_+|_+$/g, "") || "melissa_carter"
    );
  }

  function normalizeRedirectPath(path) {
    var clean = String(path || "/").trim();
    if (!clean.startsWith("/")) clean = "/" + clean;
    return clean.replace(/#/g, "%23");
  }

  function buildPartnerLink(opts) {
    var baseUrl = String(state.config.brand.baseUrl || "https://simpleliferituals.com").replace(/\/+$/, "");
    var code = sanitizeCode(opts.code);
    var redirectPath = normalizeRedirectPath(opts.path);
    var params = ["redirect=" + redirectPath];
    if (opts.tier) {
      params.push("tier=" + encodeURIComponent(opts.tier));
    }
    params.push("utm_source=" + encodeURIComponent(opts.utmSource || "facebook"));
    params.push("utm_medium=" + encodeURIComponent(opts.utmMedium || "team"));
    params.push("utm_campaign=" + encodeURIComponent(sanitizeSlug(opts.slug)));
    params.push("utm_content=" + encodeURIComponent(opts.utmContent || "pinned_comment"));
    return baseUrl + "/discount/" + encodeURIComponent(code) + "?" + params.join("&");
  }

  function buildFacebookComment(destinationId, code, url) {
    if (destinationId === "scalp_comb") {
      return (
        "Here is the 63g Precision Scalp Oil Applicator Comb from the video (100% manual, ships empty so you can fill it with your favorite lightweight scalp oil): " +
        url +
        "\nCode " +
        code +
        " applies automatically for 15% off ($25.46) — plus automatic $5 off any 2 items or $10 off 3+ items, with Free US Shipping."
      );
    }
    if (destinationId === "hair_towel") {
      return (
        "Here is the lightweight 90-100g Plush Coral Fleece Hair Towel Wrap from the video (gentle on damp hair with zero heavy bath-towel drag): " +
        url +
        "\nCode " +
        code +
        " applies automatically for 15% off ($21.25) — plus automatic $5 off any 2 items or $10 off 3+ items, with Free US Shipping."
      );
    }
    if (destinationId === "trio_set") {
      return (
        "Here is our 3-Piece Wash-Day Set (1 Precision Scalp Oil Applicator Comb [ships empty] + 2 Plush Coral Fleece Hair Towel Wraps): " +
        url +
        "\nCode " +
        code +
        " (15% off) stacks with automatic $10 bundle savings at checkout ($57.96 total + Free US Shipping)."
      );
    }
    return (
      "Here is The Wash-Day Duo from Simple Life Rituals (63g Precision Scalp Oil Applicator Comb [ships empty] + Plush Coral Fleece Hair Towel Wrap): " +
      url +
      "\nCode " +
      code +
      " (15% off) stacks with automatic $5 bundle savings at checkout ($41.71 total + Free US Shipping)."
    );
  }

  function buildBioOrPinCopy(channelId, destinationId, code, url) {
    if (channelId === "pinterest_pin") {
      if (destinationId === "scalp_comb") {
        return (
          "Mess-free pre-wash scalp oiling with the manual 63g Precision Scalp Oil Applicator Comb (ships empty for your favorite lightweight oil). Save 15% with code " +
          code +
          " + auto $5 off 2 items.\nDestination URL: " +
          url
        );
      }
      if (destinationId === "hair_towel") {
        return (
          "Featherlight 90-100g Plush Coral Fleece Hair Towel Wrap for calmer post-wash mornings. Save 15% with code " +
          code +
          " + auto $5 off 2 items.\nDestination URL: " +
          url
        );
      }
      return (
        "Simple Life Rituals Wash-Day Duo: manual 63g Scalp Oil Comb (ships empty) + Plush Coral Fleece Hair Towel Wrap. Save 15% with " +
        code +
        " + extra $5 auto bundle discount ($41.71).\nDestination URL: " +
        url
      );
    }
    return (
      "Calm wash-day hair care essentials | Auto 15% off (" +
      code +
      ") + $5/$10 bundle savings\nLink URL: " +
      url
    );
  }

  function flattenPages(config) {
    var result = [];
    (config.partners || []).forEach(function (partner) {
      (partner.pages || []).forEach(function (page) {
        result.push({
          partnerId: partner.id,
          partnerName: partner.partnerName,
          discountCode: partner.discountCode,
          discountLabel: partner.discountLabel || "15% OFF",
          status: partner.status || "active",
          slug: page.slug,
          name: page.name,
          tagline: page.tagline || "",
          monogram: page.monogram || page.name.slice(0, 2).toUpperCase(),
          facebookUrl: page.facebookUrl || "",
          platform: page.platform || "Facebook",
          focusLabel: page.focusLabel || "",
          defaultChannel: page.defaultChannel || "fb_comment",
          defaultDestination: page.defaultDestination || "scalp_comb"
        });
      });
    });
    return result;
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function findPageBySlug(slug) {
    for (var i = 0; i < state.flatPages.length; i += 1) {
      if (state.flatPages[i].slug === slug) return state.flatPages[i];
    }
    return state.flatPages[0] || null;
  }

  function renderPageCards() {
    dom.pageCards.innerHTML = "";
    state.flatPages.forEach(function (page) {
      var active = !state.customOverride && state.selectedSlug === page.slug;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "page-pick-card" + (active ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(active));

      var avatar = document.createElement("span");
      avatar.className = "page-pick-card__avatar";
      avatar.textContent = page.monogram;

      var body = document.createElement("span");
      body.className = "page-pick-card__body";

      var nameEl = document.createElement("strong");
      nameEl.className = "page-pick-card__name";
      nameEl.textContent = page.name;

      var codeEl = document.createElement("span");
      codeEl.className = "page-pick-card__code";
      codeEl.textContent = "Mã " + page.discountCode + " · Giảm 15% + $5/$10";

      var focusEl = document.createElement("span");
      focusEl.className = "page-pick-card__focus";
      focusEl.textContent = page.focusLabel || page.tagline;

      body.append(nameEl, codeEl, focusEl);
      btn.append(avatar, body);
      btn.addEventListener("click", function () {
        state.customOverride = null;
        state.selectedSlug = page.slug;
        state.selectedDestId = page.defaultDestination;
        state.selectedChannelId = page.defaultChannel;
        renderAllInteractive();
      });
      dom.pageCards.appendChild(btn);
    });
  }

  function renderDestPills() {
    dom.destPills.innerHTML = "";
    state.config.destinations.forEach(function (dest) {
      var active = state.selectedDestId === dest.id;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-pill" + (active ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(active));

      var title = document.createElement("strong");
      title.textContent = dest.shortLabel;

      var sub = document.createElement("span");
      sub.textContent = dest.price;

      btn.append(title, sub);
      btn.addEventListener("click", function () {
        state.selectedDestId = dest.id;
        renderDestPills();
        renderOutputs();
      });
      dom.destPills.appendChild(btn);
    });
  }

  function renderChannelPills() {
    dom.channelPills.innerHTML = "";
    state.config.channels.forEach(function (ch) {
      var active = state.selectedChannelId === ch.id;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill" + (active ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(active));
      btn.textContent = ch.shortLabel || ch.label;
      btn.addEventListener("click", function () {
        state.selectedChannelId = ch.id;
        renderChannelPills();
        renderOutputs();
      });
      dom.channelPills.appendChild(btn);
    });
  }

  function getActiveInputs() {
    var page = findPageBySlug(state.selectedSlug);
    var channel = findById(state.config.channels, state.selectedChannelId);
    var destination = findById(state.config.destinations, state.selectedDestId);

    var slug = state.customOverride ? sanitizeSlug(state.customOverride.slug) : page.slug;
    var code = state.customOverride ? sanitizeCode(state.customOverride.code) : page.discountCode;
    var path = destination.path;
    if (destination.id === "wash_day_duo" && slug === "lauren_mitchell" && destination.wrapPath) {
      path = destination.wrapPath;
    }

    return {
      page: page,
      slug: slug,
      code: code,
      path: path,
      tier: destination.tier || "",
      channel: channel,
      destination: destination
    };
  }

  function renderOutputs() {
    var current = getActiveInputs();
    if (!current.channel || !current.destination) return;

    var fullUrl = buildPartnerLink({
      code: current.code,
      path: current.path,
      tier: current.tier,
      utmSource: current.channel.utmSource,
      utmMedium: current.channel.utmMedium,
      slug: current.slug,
      utmContent: current.channel.utmContent
    });

    dom.activeCodeBadge.textContent = current.code + " · 15% + $5/$10";
    dom.outputLink.textContent = fullUrl;
    dom.testLinkAnchor.href = fullUrl;

    if (dom.openFbAnchor) {
      if (current.page && current.page.facebookUrl) {
        dom.openFbAnchor.href = current.page.facebookUrl;
        dom.openFbAnchor.textContent = "Mở Page " + current.page.name;
        dom.openFbAnchor.classList.remove("is-hidden");
      } else {
        dom.openFbAnchor.classList.add("is-hidden");
      }
    }

    dom.outputFbComment.textContent = buildFacebookComment(current.destination.id, current.code, fullUrl);
    dom.outputBioCopy.textContent = buildBioOrPinCopy(current.channel.id, current.destination.id, current.code, fullUrl);
  }

  function renderPagesTable() {
    if (!dom.pagesTableBody) return;
    dom.pagesTableBody.innerHTML = "";
    state.flatPages.forEach(function (page) {
      var ch = findById(state.config.channels, page.defaultChannel);
      var dest = findById(state.config.destinations, page.defaultDestination);
      var url = buildPartnerLink({
        code: page.discountCode,
        path: dest.path,
        tier: dest.tier || "",
        utmSource: ch.utmSource,
        utmMedium: ch.utmMedium,
        slug: page.slug,
        utmContent: ch.utmContent
      });

      var tr = document.createElement("tr");

      var tdPage = document.createElement("td");
      var strong = document.createElement("strong");
      strong.textContent = page.name;
      var meta = document.createElement("div");
      meta.className = "field-help";
      meta.textContent = "slug: " + page.slug;
      tdPage.append(strong, meta);

      var tdCode = document.createElement("td");
      var badge = document.createElement("span");
      badge.className = "badge badge-forest";
      badge.textContent = page.discountCode + " (15% + $5/$10)";
      tdCode.appendChild(badge);

      var tdDef = document.createElement("td");
      tdDef.textContent = (ch.shortLabel || ch.label) + " -> " + dest.shortLabel;

      var tdUrl = document.createElement("td");
      var spanUrl = document.createElement("span");
      spanUrl.className = "table-url";
      spanUrl.textContent = url;
      tdUrl.appendChild(spanUrl);

      var tdAct = document.createElement("td");
      var wrap = document.createElement("div");
      wrap.className = "table-actions";

      var cBtn = document.createElement("button");
      cBtn.type = "button";
      cBtn.className = "btn btn-primary btn-compact";
      cBtn.textContent = "Copy Link";
      cBtn.addEventListener("click", function () {
        copyText(url, cBtn, "Đã copy");
      });

      var uBtn = document.createElement("button");
      uBtn.type = "button";
      uBtn.className = "btn btn-secondary btn-compact";
      uBtn.textContent = "Chọn Page này";
      uBtn.addEventListener("click", function () {
        state.customOverride = null;
        state.selectedSlug = page.slug;
        state.selectedDestId = page.defaultDestination;
        state.selectedChannelId = page.defaultChannel;
        renderAllInteractive();
        document.getElementById("quick-copy")?.scrollIntoView({ behavior: "smooth" });
      });

      wrap.append(cBtn, uBtn);
      tdAct.appendChild(wrap);
      tr.append(tdPage, tdCode, tdDef, tdUrl, tdAct);
      dom.pagesTableBody.appendChild(tr);
    });
  }

  function renderAllInteractive() {
    renderPageCards();
    renderDestPills();
    renderChannelPills();
    renderOutputs();
  }

  function showToast(msg) {
    if (!dom.copyToast) return;
    dom.copyToast.textContent = msg;
    dom.copyToast.classList.remove("is-hidden");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      dom.copyToast.classList.add("is-hidden");
    }, 3500);
  }

  function fallbackCopy(text) {
    var temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(temp);
    return ok;
  }

  function flashButton(button, copiedText) {
    if (!button) return;
    var original = button.getAttribute("data-label") || button.textContent;
    button.setAttribute("data-label", original);
    button.textContent = copiedText;
    button.classList.add("btn-copied");
    window.setTimeout(function () {
      button.textContent = original;
      button.classList.remove("btn-copied");
    }, 2000);
  }

  function copyText(text, button, copiedLabel) {
    var done = function () {
      flashButton(button, copiedLabel || "Đã copy!");
      showToast("Đã copy xong! Bây giờ mở Facebook và dán vào nhé.");
      if (dom.liveStatus) dom.liveStatus.textContent = "Đã sao chép vào clipboard.";
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        if (fallbackCopy(text)) done();
      });
      return;
    }
    if (fallbackCopy(text)) done();
  }

  function bindEvents() {
    dom.copyLinkBtn.addEventListener("click", function () {
      copyText(dom.outputLink.textContent, dom.copyLinkBtn, "ĐÃ COPY LINK!");
    });
    dom.copyFbBtn.addEventListener("click", function () {
      copyText(dom.outputFbComment.textContent, dom.copyFbBtn, "ĐÃ COPY BÌNH LUẬN!");
    });
    dom.copyBioBtn.addEventListener("click", function () {
      copyText(dom.outputBioCopy.textContent, dom.copyBioBtn, "Đã copy Bio / Pin");
    });

    dom.applyCustomBtn?.addEventListener("click", function () {
      var slug = sanitizeSlug(dom.customSlug.value);
      var code = sanitizeCode(dom.customCode.value);
      state.customOverride = { slug: slug, code: code };
      renderAllInteractive();
      showToast("Đang dùng mã tùy chỉnh " + code + " (" + slug + ").");
      document.getElementById("quick-copy")?.scrollIntoView({ behavior: "smooth" });
    });

    dom.resetPresetBtn?.addEventListener("click", function () {
      state.customOverride = null;
      renderAllInteractive();
      showToast("Đã quay lại danh sách Page chuẩn.");
    });
  }

  function hydrateDom() {
    dom.pageCards = document.getElementById("page-cards");
    dom.destPills = document.getElementById("dest-pills");
    dom.channelPills = document.getElementById("channel-pills");
    dom.copyToast = document.getElementById("copy-toast");
    dom.activeCodeBadge = document.getElementById("active-code-badge");
    dom.outputLink = document.getElementById("output-link");
    dom.testLinkAnchor = document.getElementById("test-link-anchor");
    dom.openFbAnchor = document.getElementById("open-fb-anchor");
    dom.outputFbComment = document.getElementById("output-fb-comment");
    dom.outputBioCopy = document.getElementById("output-bio-copy");
    dom.copyLinkBtn = document.getElementById("copy-link-btn");
    dom.copyFbBtn = document.getElementById("copy-fb-btn");
    dom.copyBioBtn = document.getElementById("copy-bio-btn");
    dom.customSlug = document.getElementById("custom-slug");
    dom.customCode = document.getElementById("custom-code");
    dom.applyCustomBtn = document.getElementById("apply-custom-btn");
    dom.resetPresetBtn = document.getElementById("reset-preset-btn");
    dom.pagesTableBody = document.getElementById("pages-table-body");
    dom.liveStatus = document.getElementById("live-status");
  }

  function loadConfig() {
    return fetch("./partners-config.json", { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (j) {
        return j && j.brand && Array.isArray(j.partners) ? j : FALLBACK_CONFIG;
      })
      .catch(function () {
        return FALLBACK_CONFIG;
      });
  }

  function init() {
    hydrateDom();
    if (!dom.pageCards) return;
    bindEvents();
    loadConfig().then(function (config) {
      state.config = config;
      state.flatPages = flattenPages(config);
      if (state.flatPages.length > 0) {
        state.selectedSlug = state.flatPages[0].slug;
        state.selectedDestId = state.flatPages[0].defaultDestination;
        state.selectedChannelId = state.flatPages[0].defaultChannel;
      }
      renderAllInteractive();
      renderPagesTable();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
