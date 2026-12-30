/* Simple Life Rituals - Public Partner Guide Application
   Loads partners-config.json (with offline fallback) and generates tracked
   auto-discount links plus FTC-safe US English copy-paste templates. */

(function () {
  "use strict";

  var FALLBACK_CONFIG = {
    brand: {
      name: "Simple Life Rituals",
      baseUrl: "https://simpleliferituals.com",
      supportEmail: "info@simpleliferituals.com"
    },
    destinations: [
      {
        id: "home_duo",
        label: "Homepage / Wash-Day Duo",
        shortLabel: "Wash-Day Duo",
        path: "/#wash-day-duo",
        price: "Duo Bundle",
        summary: "Homepage featuring the Wash-Day Duo bundle"
      },
      {
        id: "homepage",
        label: "Homepage (Storefront)",
        shortLabel: "Homepage",
        path: "/",
        price: "All Products",
        summary: "Simple Life Rituals main storefront"
      },
      {
        id: "scalp_comb",
        label: "Precision Scalp Oil Applicator Comb ($29.95)",
        shortLabel: "Scalp Oil Comb ($29.95)",
        path: "/products/precision-scalp-oil-applicator-comb",
        price: "$29.95",
        summary: "Mess-free scalp oil applicator comb (ships empty)"
      },
      {
        id: "hair_towel",
        label: "Hair Towel Wrap ($25.00)",
        shortLabel: "Hair Towel Wrap ($25.00)",
        path: "/products/hair-towel-wrap",
        price: "$25.00",
        summary: "100g plush coral fleece hair towel wrap"
      }
    ],
    channels: [
      {
        id: "fb_cta",
        label: "Facebook Page CTA",
        utmSource: "facebook",
        utmMedium: "team",
        utmContent: "page_cta"
      },
      {
        id: "fb_comment",
        label: "Facebook Pinned Comment",
        utmSource: "facebook",
        utmMedium: "team",
        utmContent: "pinned_comment"
      },
      {
        id: "ig_bio",
        label: "Instagram Bio",
        utmSource: "instagram",
        utmMedium: "team",
        utmContent: "bio_link"
      },
      {
        id: "pinterest_pin",
        label: "Pinterest Pin",
        utmSource: "pinterest",
        utmMedium: "team",
        utmContent: "pin_url"
      },
      {
        id: "tiktok_bio",
        label: "TikTok Bio",
        utmSource: "tiktok",
        utmMedium: "team",
        utmContent: "bio_link"
      }
    ],
    partners: [
      {
        id: "partner1",
        partnerName: "Partner 1",
        discountCode: "TEAM15",
        discountLabel: "15% OFF",
        status: "placeholder",
        pages: [
          {
            slug: "team_p1_page1",
            name: "Page 1 - Facebook Reels (Scalp Care)",
            platform: "Facebook",
            defaultChannel: "fb_comment",
            defaultDestination: "scalp_comb"
          },
          {
            slug: "team_p1_page2",
            name: "Page 2 - Instagram (Wash-Day Rituals)",
            platform: "Instagram",
            defaultChannel: "ig_bio",
            defaultDestination: "home_duo"
          },
          {
            slug: "team_p1_page3",
            name: "Page 3 - Pinterest (Cozy Hair Care)",
            platform: "Pinterest",
            defaultChannel: "pinterest_pin",
            defaultDestination: "hair_towel"
          }
        ]
      }
    ]
  };

  var state = {
    config: FALLBACK_CONFIG,
    mode: "preset",
    flatPages: []
  };

  var dom = {};

  function sanitizeCode(raw) {
    var cleaned = String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    return cleaned || "TEAM15";
  }

  function sanitizeSlug(raw) {
    var cleaned = String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "_")
      .replace(/^_+|_+$/g, "");
    return cleaned || "team_p1_page1";
  }

  function normalizeRedirectPath(path) {
    var cleanPath = String(path || "/").trim();
    if (!cleanPath.startsWith("/")) {
      cleanPath = "/" + cleanPath;
    }
    return cleanPath.replace(/#/g, "%23");
  }

  function buildPartnerLink(opts) {
    var baseUrl = String(state.config.brand.baseUrl || "https://simpleliferituals.com").replace(/\/+$/, "");
    var code = sanitizeCode(opts.code);
    var redirectPath = normalizeRedirectPath(opts.path);
    var utmSource = encodeURIComponent(opts.utmSource || "facebook");
    var utmMedium = encodeURIComponent(opts.utmMedium || "team");
    var utmCampaign = encodeURIComponent(sanitizeSlug(opts.slug));
    var utmContent = encodeURIComponent(opts.utmContent || "pinned_comment");

    return (
      baseUrl +
      "/discount/" +
      encodeURIComponent(code) +
      "?redirect=" +
      redirectPath +
      "&utm_source=" +
      utmSource +
      "&utm_medium=" +
      utmMedium +
      "&utm_campaign=" +
      utmCampaign +
      "&utm_content=" +
      utmContent
    );
  }

  function buildFacebookComment(destinationId, code, url) {
    if (destinationId === "scalp_comb") {
      return (
        "Here is the Precision Scalp Oil Applicator Comb from the video (ships empty so you can fill it with your favorite lightweight hair oil): " +
        url +
        "\nCode " +
        code +
        " applies automatically at checkout for 15% off."
      );
    }
    if (destinationId === "hair_towel") {
      return (
        "Here is the 100g Plush Coral Fleece Hair Towel Wrap from the video (extra gentle on wet hair with zero tugging): " +
        url +
        "\nCode " +
        code +
        " applies automatically at checkout for 15% off."
      );
    }
    return (
      "Here is the Wash-Day Duo from Simple Life Rituals (Precision Scalp Oil Applicator Comb + 100g Plush Coral Fleece Hair Towel Wrap): " +
      url +
      "\nCode " +
      code +
      " applies automatically at checkout for 15% off."
    );
  }

  function buildBioOrPinCopy(channelId, destinationId, code, url) {
    if (channelId === "pinterest_pin") {
      if (destinationId === "scalp_comb") {
        return (
          "Simple, mess-free wash-day prep with the Precision Scalp Oil Applicator Comb from Simple Life Rituals (ships empty for your favorite lightweight oil). Save 15% at checkout with code " +
          code +
          ".\nDestination URL: " +
          url
        );
      }
      if (destinationId === "hair_towel") {
        return (
          "Cozy post-shower routine with the 100g Plush Coral Fleece Hair Towel Wrap from Simple Life Rituals — soft, absorbent, and gentle on wet strands. Save 15% at checkout with code " +
          code +
          ".\nDestination URL: " +
          url
        );
      }
      return (
        "Cozy wash-day essentials from Simple Life Rituals: Precision Scalp Oil Applicator Comb (ships empty) + 100g Plush Coral Fleece Hair Towel Wrap. Save 15% automatically with code " +
        code +
        ".\nDestination URL: " +
        url
      );
    }

    return (
      "Cozy wash-day hair care essentials | Save 15% with code " +
      code +
      "\nBio Link URL: " +
      url
    );
  }

  function flattenPages(config) {
    var result = [];
    var partners = Array.isArray(config.partners) ? config.partners : [];
    partners.forEach(function (partner) {
      var pages = Array.isArray(partner.pages) ? partner.pages : [];
      pages.forEach(function (page) {
        result.push({
          partnerId: partner.id,
          partnerName: partner.partnerName,
          discountCode: partner.discountCode,
          discountLabel: partner.discountLabel || "15% OFF",
          status: partner.status || "active",
          slug: page.slug,
          name: page.name,
          platform: page.platform || "Social",
          defaultChannel: page.defaultChannel || "fb_comment",
          defaultDestination: page.defaultDestination || "home_duo"
        });
      });
    });
    return result;
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return list[0] || null;
  }

  function findPageBySlug(slug) {
    for (var i = 0; i < state.flatPages.length; i += 1) {
      if (state.flatPages[i].slug === slug) {
        return state.flatPages[i];
      }
    }
    return state.flatPages[0] || null;
  }

  function populateSelects() {
    dom.pageSelect.innerHTML = "";
    state.flatPages.forEach(function (item) {
      var opt = document.createElement("option");
      opt.value = item.slug;
      var suffix = item.status === "placeholder" ? " [Placeholder]" : "";
      opt.textContent = item.name + " (" + item.slug + " / " + item.discountCode + ")" + suffix;
      dom.pageSelect.appendChild(opt);
    });

    dom.channelSelect.innerHTML = "";
    state.config.channels.forEach(function (ch) {
      var opt = document.createElement("option");
      opt.value = ch.id;
      opt.textContent = ch.label + " (utm_source=" + ch.utmSource + ", utm_content=" + ch.utmContent + ")";
      dom.channelSelect.appendChild(opt);
    });

    dom.destSelect.innerHTML = "";
    state.config.destinations.forEach(function (dest) {
      var opt = document.createElement("option");
      opt.value = dest.id;
      opt.textContent = dest.label;
      dom.destSelect.appendChild(opt);
    });

    if (state.flatPages.length > 0) {
      applyPresetDefaults(state.flatPages[0]);
    }
  }

  function applyPresetDefaults(page) {
    if (!page) {
      return;
    }
    dom.pageSelect.value = page.slug;
    dom.channelSelect.value = page.defaultChannel;
    dom.destSelect.value = page.defaultDestination;
    dom.customSlug.value = page.slug;
    dom.customCode.value = page.discountCode;
  }

  function setMode(nextMode) {
    state.mode = nextMode;
    var isPreset = nextMode === "preset";
    dom.modePresetBtn.setAttribute("aria-pressed", String(isPreset));
    dom.modeCustomBtn.setAttribute("aria-pressed", String(!isPreset));
    dom.presetFields.classList.toggle("is-hidden", !isPreset);
    dom.customFields.classList.toggle("is-hidden", isPreset);
    renderOutputs();
  }

  function getActiveInputs() {
    var channel = findById(state.config.channels, dom.channelSelect.value);
    var destination = findById(state.config.destinations, dom.destSelect.value);
    var slug = "team_p1_page1";
    var code = "TEAM15";
    var isPlaceholder = false;

    if (state.mode === "preset") {
      var page = findPageBySlug(dom.pageSelect.value);
      if (page) {
        slug = page.slug;
        code = page.discountCode;
        isPlaceholder = page.status === "placeholder";
      }
    } else {
      slug = sanitizeSlug(dom.customSlug.value);
      code = sanitizeCode(dom.customCode.value);
      isPlaceholder = code === "TEAM15";
    }

    return {
      slug: slug,
      code: code,
      isPlaceholder: isPlaceholder,
      channel: channel,
      destination: destination
    };
  }

  function renderOutputs() {
    var current = getActiveInputs();
    if (!current.channel || !current.destination) {
      return;
    }

    var fullUrl = buildPartnerLink({
      code: current.code,
      path: current.destination.path,
      utmSource: current.channel.utmSource,
      utmMedium: current.channel.utmMedium,
      slug: current.slug,
      utmContent: current.channel.utmContent
    });

    var fbComment = buildFacebookComment(current.destination.id, current.code, fullUrl);
    var bioCopy = buildBioOrPinCopy(current.channel.id, current.destination.id, current.code, fullUrl);

    dom.outputLink.textContent = fullUrl;
    dom.testLinkAnchor.href = fullUrl;
    dom.outputFbComment.textContent = fbComment;
    dom.outputBioCopy.textContent = bioCopy;
    dom.outputBioHeading.textContent =
      current.channel.id === "pinterest_pin"
        ? "Pinterest Pin Copy (Tiếng Anh US)"
        : "Instagram / TikTok Bio Copy (Tiếng Anh US)";

    dom.placeholderNotice.classList.toggle("is-hidden", !current.isPlaceholder);
  }

  function renderPagesTable() {
    dom.pagesTableBody.innerHTML = "";

    state.flatPages.forEach(function (page) {
      var channel = findById(state.config.channels, page.defaultChannel);
      var destination = findById(state.config.destinations, page.defaultDestination);
      var defaultUrl = buildPartnerLink({
        code: page.discountCode,
        path: destination.path,
        utmSource: channel.utmSource,
        utmMedium: channel.utmMedium,
        slug: page.slug,
        utmContent: channel.utmContent
      });

      var tr = document.createElement("tr");

      var tdPage = document.createElement("td");
      var strongName = document.createElement("strong");
      strongName.textContent = page.name;
      var metaLine = document.createElement("div");
      metaLine.className = "field-help";
      metaLine.textContent = page.partnerName + " | utm_campaign=" + page.slug;
      tdPage.appendChild(strongName);
      tdPage.appendChild(metaLine);

      var tdCode = document.createElement("td");
      var codeBadge = document.createElement("span");
      codeBadge.className = "badge badge-forest";
      codeBadge.textContent = page.discountCode + " (" + page.discountLabel + ")";
      tdCode.appendChild(codeBadge);

      if (page.status === "placeholder") {
        var placeholderBreak = document.createElement("div");
        placeholderBreak.style.marginTop = "8px";
        var placeholderBadge = document.createElement("span");
        placeholderBadge.className = "badge badge-placeholder";
        placeholderBadge.textContent = "Placeholder";
        placeholderBreak.appendChild(placeholderBadge);
        tdCode.appendChild(placeholderBreak);
      }

      var tdDefault = document.createElement("td");
      tdDefault.textContent = channel.label + " -> " + destination.shortLabel;

      var tdUrl = document.createElement("td");
      var urlSpan = document.createElement("span");
      urlSpan.className = "table-url";
      urlSpan.textContent = defaultUrl;
      tdUrl.appendChild(urlSpan);

      var tdActions = document.createElement("td");
      var actionWrap = document.createElement("div");
      actionWrap.className = "table-actions";

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-primary btn-compact";
      copyBtn.textContent = "Copy Link";
      copyBtn.addEventListener("click", function () {
        copyText(defaultUrl, copyBtn, "Đã copy");
      });

      var loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "btn btn-secondary btn-compact";
      loadBtn.textContent = "Dùng mẫu này";
      loadBtn.addEventListener("click", function () {
        setMode("preset");
        applyPresetDefaults(page);
        renderOutputs();
        var genSection = document.getElementById("link-generator");
        if (genSection) {
          genSection.scrollIntoView({ behavior: "smooth" });
        }
      });

      actionWrap.appendChild(copyBtn);
      actionWrap.appendChild(loadBtn);
      tdActions.appendChild(actionWrap);

      tr.appendChild(tdPage);
      tr.appendChild(tdCode);
      tr.appendChild(tdDefault);
      tr.appendChild(tdUrl);
      tr.appendChild(tdActions);
      dom.pagesTableBody.appendChild(tr);
    });
  }

  function announce(message) {
    if (dom.liveStatus) {
      dom.liveStatus.textContent = "";
      window.setTimeout(function () {
        dom.liveStatus.textContent = message;
      }, 40);
    }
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
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(temp);
    return ok;
  }

  function flashButton(button, copiedText) {
    if (!button) {
      return;
    }
    var original = button.getAttribute("data-label") || button.textContent;
    button.setAttribute("data-label", original);
    button.textContent = copiedText;
    button.classList.add("btn-copied");
    window.setTimeout(function () {
      button.textContent = original;
      button.classList.remove("btn-copied");
    }, 1800);
  }

  function copyText(text, button, copiedText) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          flashButton(button, copiedText || "Đã copy");
          announce("Đã sao chép nội dung vào clipboard.");
        })
        .catch(function () {
          if (fallbackCopy(text)) {
            flashButton(button, copiedText || "Đã copy");
            announce("Đã sao chép nội dung vào clipboard.");
          }
        });
      return;
    }
    if (fallbackCopy(text)) {
      flashButton(button, copiedText || "Đã copy");
      announce("Đã sao chép nội dung vào clipboard.");
    }
  }

  function bindEvents() {
    dom.modePresetBtn.addEventListener("click", function () {
      setMode("preset");
    });

    dom.modeCustomBtn.addEventListener("click", function () {
      setMode("custom");
    });

    dom.pageSelect.addEventListener("change", function () {
      var selected = findPageBySlug(dom.pageSelect.value);
      if (selected) {
        dom.channelSelect.value = selected.defaultChannel;
        dom.destSelect.value = selected.defaultDestination;
      }
      renderOutputs();
    });

    dom.channelSelect.addEventListener("change", renderOutputs);
    dom.destSelect.addEventListener("change", renderOutputs);
    dom.customSlug.addEventListener("input", renderOutputs);
    dom.customCode.addEventListener("input", renderOutputs);

    dom.copyLinkBtn.addEventListener("click", function () {
      copyText(dom.outputLink.textContent, dom.copyLinkBtn, "Đã copy Link");
    });

    dom.copyFbBtn.addEventListener("click", function () {
      copyText(dom.outputFbComment.textContent, dom.copyFbBtn, "Đã copy Comment");
    });

    dom.copyBioBtn.addEventListener("click", function () {
      copyText(dom.outputBioCopy.textContent, dom.copyBioBtn, "Đã copy Bio / Pin");
    });
  }

  function hydrateDom() {
    dom.modePresetBtn = document.getElementById("mode-preset");
    dom.modeCustomBtn = document.getElementById("mode-custom");
    dom.presetFields = document.getElementById("preset-fields");
    dom.customFields = document.getElementById("custom-fields");
    dom.pageSelect = document.getElementById("page-select");
    dom.customSlug = document.getElementById("custom-slug");
    dom.customCode = document.getElementById("custom-code");
    dom.channelSelect = document.getElementById("channel-select");
    dom.destSelect = document.getElementById("dest-select");
    dom.outputLink = document.getElementById("output-link");
    dom.testLinkAnchor = document.getElementById("test-link-anchor");
    dom.outputFbComment = document.getElementById("output-fb-comment");
    dom.outputBioHeading = document.getElementById("output-bio-heading");
    dom.outputBioCopy = document.getElementById("output-bio-copy");
    dom.copyLinkBtn = document.getElementById("copy-link-btn");
    dom.copyFbBtn = document.getElementById("copy-fb-btn");
    dom.copyBioBtn = document.getElementById("copy-bio-btn");
    dom.placeholderNotice = document.getElementById("placeholder-notice");
    dom.pagesTableBody = document.getElementById("pages-table-body");
    dom.liveStatus = document.getElementById("live-status");
  }

  function loadConfig() {
    return fetch("./partners-config.json", { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Config HTTP " + response.status);
        }
        return response.json();
      })
      .then(function (json) {
        if (json && json.brand && Array.isArray(json.partners)) {
          return json;
        }
        return FALLBACK_CONFIG;
      })
      .catch(function () {
        return FALLBACK_CONFIG;
      });
  }

  function init() {
    hydrateDom();
    if (!dom.pageSelect) {
      return;
    }
    bindEvents();
    loadConfig().then(function (config) {
      state.config = config;
      state.flatPages = flattenPages(config);
      populateSelects();
      renderPagesTable();
      renderOutputs();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
