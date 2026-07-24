(function () {
  "use strict";

  var STORAGE_KEY = "outreach_state_v1";
  var REGIONS = ["美洲", "歐洲", "亞洲", "紐澳"];
  var TIER_RANK = { "L 流失": 0, "A 核心": 1, "B 穩定": 2, "C 低頻": 3 };
  var TIER_LETTER = { "L 流失": "L", "A 核心": "A", "B 穩定": "B", "C 低頻": "C" };

  var customers = OUTREACH_DATA.customers;
  var prompts = OUTREACH_DATA.prompts;

  // ---------- persistence ----------
  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  var state = loadState();

  function getCustState(name) {
    if (!state[name]) {
      state[name] = { region: "", owner: "", lastContact: "", draft: "", history: [] };
    }
    return state[name];
  }

  // ---------- date helpers ----------
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function todayMD() {
    var d = new Date();
    return pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function daysBetween(isoFrom, isoTo) {
    var a = new Date(isoFrom + "T00:00:00");
    var b = new Date(isoTo + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }
  function fmtNum(n) {
    return (n || 0).toLocaleString("en-US");
  }

  // ---------- derived status ----------
  function computeStatus(cust) {
    var cs = getCustState(cust.name);
    if (!cs.lastContact) {
      return { key: "new", label: "未接觸", daysSince: null };
    }
    var days = daysBetween(cs.lastContact, todayISO());
    if (days > cust.interval) {
      return { key: "overdue", label: "逾期", daysSince: days };
    }
    return { key: "ok", label: "正常", daysSince: days };
  }

  var STATUS_RANK = { overdue: 0, new: 1, ok: 2 };

  function getTodayPrompt(region) {
    if (!region || !prompts[region]) return null;
    return prompts[region][todayMD()] || null;
  }

  // ---------- rendering ----------
  var listEl = document.getElementById("list");
  var searchEl = document.getElementById("search");
  var tierFilterEl = document.getElementById("tierFilter");
  var regionFilterEl = document.getElementById("regionFilter");
  var statusFilterEl = document.getElementById("statusFilter");
  var statsEl = document.getElementById("stats");
  var openCards = {};

  function currentFilters() {
    return {
      q: searchEl.value.trim().toLowerCase(),
      tier: tierFilterEl.value,
      region: regionFilterEl.value,
      status: statusFilterEl.value,
    };
  }

  function filteredSorted() {
    var f = currentFilters();
    return customers
      .filter(function (c) {
        var cs = getCustState(c.name);
        if (f.q && c.name.toLowerCase().indexOf(f.q) === -1) return false;
        if (f.tier !== "all" && TIER_LETTER[c.tier] !== f.tier) return false;
        if (f.region !== "all") {
          if (f.region === "unset" && cs.region) return false;
          if (f.region !== "unset" && cs.region !== f.region) return false;
        }
        if (f.status !== "all" && computeStatus(c).key !== f.status) return false;
        return true;
      })
      .sort(function (a, b) {
        var sa = computeStatus(a), sb = computeStatus(b);
        if (STATUS_RANK[sa.key] !== STATUS_RANK[sb.key]) {
          return STATUS_RANK[sa.key] - STATUS_RANK[sb.key];
        }
        if (TIER_RANK[a.tier] !== TIER_RANK[b.tier]) {
          return TIER_RANK[a.tier] - TIER_RANK[b.tier];
        }
        var da = sa.daysSince === null ? 99999 : sa.daysSince;
        var db = sb.daysSince === null ? 99999 : sb.daysSince;
        return db - da;
      });
  }

  function renderStats() {
    var overdue = 0, unset = 0, contactedToday = 0;
    var today = todayISO();
    customers.forEach(function (c) {
      var cs = getCustState(c.name);
      if (computeStatus(c).key === "overdue") overdue++;
      if (!cs.region) unset++;
      if (cs.lastContact === today) contactedToday++;
    });
    statsEl.innerHTML =
      stat("客戶總數", customers.length) +
      stat("逾期", overdue, "overdue") +
      stat("尚未設定區域", unset, "unset") +
      stat("今天已聯繫", contactedToday);
  }
  function stat(label, val, cls) {
    return '<div class="stat' + (cls ? " " + cls : "") + '">' + label + ": <b>" + val + "</b></div>";
  }

  function render() {
    renderStats();
    var items = filteredSorted();
    if (!items.length) {
      listEl.innerHTML = '<div class="empty">沒有符合條件的客戶</div>';
      return;
    }
    listEl.innerHTML = items.map(renderCard).join("");
    items.forEach(function (c) {
      var el = document.getElementById("card-" + cssId(c.name));
      if (openCards[c.name]) el.classList.add("open");
    });
    bindCardEvents();
  }

  function cssId(name) {
    return name.replace(/[^a-zA-Z0-9]/g, "_") + "_" + hash(name);
  }
  function hash(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function renderCard(c) {
    var cs = getCustState(c.name);
    var status = computeStatus(c);
    var id = cssId(c.name);
    var metaBits = [];
    metaBits.push(cs.region || "未設定區域");
    metaBits.push(status.daysSince === null ? "未接觸" : status.daysSince + " 天前");

    return (
      '<div class="card" id="card-' + id + '" data-name="' + escapeAttr(c.name) + '">' +
      '<div class="card-head" data-toggle="' + id + '">' +
      '<span class="chevron">▶</span>' +
      '<span class="badge tier-' + TIER_LETTER[c.tier] + '">' + escapeHtml(c.tier) + "</span>" +
      (c.risk ? '<span class="badge risk">衰退&gt;30%</span>' : "") +
      '<span class="badge status-' + status.key + '">' + status.label + "</span>" +
      '<span class="name">' + escapeHtml(c.name) + "</span>" +
      '<span class="meta">' + metaBits.join(" · ") + "</span>" +
      "</div>" +
      '<div class="card-body">' + renderCardBody(c, cs) + "</div>" +
      "</div>"
    );
  }

  function renderCardBody(c, cs) {
    var todayPrompt = getTodayPrompt(cs.region);
    var regionOptions = ['<option value="">未設定</option>']
      .concat(REGIONS.map(function (r) {
        return '<option value="' + r + '"' + (cs.region === r ? " selected" : "") + ">" + r + "</option>";
      }))
      .join("");

    var promptSection;
    if (!cs.region) {
      promptSection = '<div class="empty" style="padding:14px 0;">請先在上方設定區域，才能帶出今日 Prompt</div>';
    } else if (!todayPrompt) {
      promptSection = '<div class="empty" style="padding:14px 0;">今天沒有對應的 Prompt</div>';
    } else {
      promptSection =
        '<div class="field-row"><span class="badge tier-A">' + escapeHtml(todayPrompt.type) + "</span></div>" +
        '<div class="prompt-box">' + escapeHtml(todayPrompt.prompt) + "</div>" +
        '<div class="actions"><button class="primary copy-btn" data-copy>複製今日 Prompt</button></div>';
    }

    var history = (cs.history || [])
      .slice()
      .reverse()
      .slice(0, 5)
      .map(function (h) {
        return '<div class="history-item"><b>' + h.date + "</b> — " + escapeHtml(h.note || "(無記錄內容)") + "</div>";
      })
      .join("");

    return (
      '<div class="field-row">' +
      '<div class="field">區域<select data-field="region">' + regionOptions + "</select></div>" +
      '<div class="field">負責人<input type="text" data-field="owner" value="' + escapeAttr(cs.owner || "") + '" placeholder="姓名"></div>' +
      "</div>" +
      '<div class="metrics">' +
      '<div>H1 今年<b>' + fmtNum(c.h1This) + "</b></div>" +
      '<div>H1 去年<b>' + fmtNum(c.h1Last) + "</b></div>" +
      '<div>同期比<b>' + fmtNum(c.yoyDiff) + "</b></div>" +
      '<div>建議間隔<b>' + c.interval + " 天</b></div>" +
      '<div>最後接觸<b>' + (cs.lastContact || "—") + "</b></div>" +
      "</div>" +
      promptSection +
      '<div class="history">' +
      '<div class="field" style="margin-bottom:6px;">本次資訊點（寫不出來就不要寄）' +
      '<textarea data-field="draft" placeholder="這次給了對方什麼具體資訊？">' + escapeHtml(cs.draft || "") + "</textarea>" +
      "</div>" +
      '<div class="actions"><button class="primary" data-mark-contacted>標記已接觸（存為今天）</button></div>' +
      (history ? '<div style="margin-top:10px;">' + history + "</div>" : "") +
      "</div>"
    );
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
    });
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, "&quot;");
  }

  // ---------- events ----------
  function bindCardEvents() {
    listEl.querySelectorAll("[data-toggle]").forEach(function (el) {
      el.addEventListener("click", function () {
        var card = el.closest(".card");
        var name = card.getAttribute("data-name");
        var isOpen = card.classList.toggle("open");
        openCards[name] = isOpen;
      });
    });

    listEl.querySelectorAll('[data-field="region"]').forEach(function (el) {
      el.addEventListener("click", function (e) { e.stopPropagation(); });
      el.addEventListener("change", function () {
        var name = el.closest(".card").getAttribute("data-name");
        getCustState(name).region = el.value;
        saveState(state);
        render();
      });
    });

    listEl.querySelectorAll('[data-field="owner"]').forEach(function (el) {
      el.addEventListener("click", function (e) { e.stopPropagation(); });
      el.addEventListener("change", function () {
        var name = el.closest(".card").getAttribute("data-name");
        getCustState(name).owner = el.value;
        saveState(state);
      });
    });

    listEl.querySelectorAll('[data-field="draft"]').forEach(function (el) {
      el.addEventListener("click", function (e) { e.stopPropagation(); });
      el.addEventListener("input", function () {
        var name = el.closest(".card").getAttribute("data-name");
        getCustState(name).draft = el.value;
        saveState(state);
      });
    });

    listEl.querySelectorAll("[data-copy]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        var card = el.closest(".card");
        var promptBox = card.querySelector(".prompt-box");
        copyText(promptBox.textContent);
        toast("已複製 Prompt");
      });
    });

    listEl.querySelectorAll("[data-mark-contacted]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        var card = el.closest(".card");
        var name = card.getAttribute("data-name");
        var cs = getCustState(name);
        var note = cs.draft || "";
        cs.lastContact = todayISO();
        cs.history = cs.history || [];
        cs.history.push({ date: cs.lastContact, note: note });
        cs.draft = "";
        saveState(state);
        render();
        toast("已標記 " + name + " 今天已接觸");
      });
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
  }

  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
  }

  // ---------- toolbar ----------
  [searchEl, tierFilterEl, regionFilterEl, statusFilterEl].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  document.getElementById("exportBtn").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "outreach-backup-" + todayISO() + ".json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("importBtn").addEventListener("click", function () {
    document.getElementById("importFile").click();
  });
  document.getElementById("importFile").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var incoming = JSON.parse(reader.result);
        Object.keys(incoming).forEach(function (name) {
          state[name] = incoming[name];
        });
        saveState(state);
        render();
        toast("已匯入備份");
      } catch (err) {
        alert("匯入失敗：檔案格式不正確");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("todayLabel").textContent = todayISO();

  render();
})();
