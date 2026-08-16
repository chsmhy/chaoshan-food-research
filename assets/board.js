(function () {
  var root = document.body.getAttribute("data-root") || ".";
  function href(path) {
    return root.replace(/\/$/, "") + "/" + path.replace(/^\//, "");
  }
  function dishHref(id) {
    return href("dish.html?id=" + encodeURIComponent(id));
  }
  function hc(n) {
    if (n >= 70) return "h9";
    if (n >= 55) return "h8";
    if (n >= 40) return "h7";
    if (n >= 25) return "h6";
    return "h5";
  }
  function cell(n) {
    return '<span class="heat ' + hc(n) + '">' + n + "</span>";
  }
  function fmt(v) {
    if (v == null) return "—";
    var n = Number(v);
    if (isNaN(n)) return String(v);
    if (n >= 10000) return (n / 10000).toFixed(n >= 100000 ? 0 : 1) + "万";
    return String(Math.round(n));
  }
  function find(id) {
    return HEAT.dishes.filter(function (d) { return d.id === id; })[0];
  }

  function renderNav(current) {
    var el = document.getElementById("nav");
    if (!el) return;
    var items = [
      ["index.html", "看板"],
      ["inventory.html", "清单"],
      ["hotspots.html", "热点"],
      ["method.html", "算法"],
    ];
    el.innerHTML =
      '<a class="brand" href="' + href("index.html") + '">潮汕热度</a>' +
      items
        .map(function (it) {
          var cur = it[0] === current ? ' aria-current="page"' : "";
          return '<a href="' + href(it[0]) + '"' + cur + ">" + it[1] + "</a>";
        })
        .join("");
  }

  function funnel() {
    var all = HEAT.dishes.length;
    var hit = HEAT.dishes.filter(function (d) { return d.platforms > 0 && d.heat > 0; }).length;
    var watch = HEAT.dishes.filter(function (d) { return d.watch; }).length;
    var go = HEAT.dishes.filter(function (d) { return d.go; }).length;
    return [
      { label: "已计分", n: all, hint: "抽到的" },
      { label: "有帖", n: hit, hint: "能点开" },
      { label: "够热", n: watch, hint: "≥ 40" },
      { label: "下店", n: go, hint: "≥ 40 且店评 ≥ 400" },
    ];
  }

  function renderFunnel(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var steps = funnel();
    var max = steps[0].n;
    el.innerHTML = steps
      .map(function (s, i) {
        var w = 92 - i * 14;
        return (
          '<div class="funnel-step" data-i="' + i + '">' +
          '<div class="funnel-bar" style="width:' + w + '%"><b>' + s.n + "</b> " + s.label + "</div>" +
          '<div class="funnel-hint">' + s.hint + "</div></div>"
        );
      })
      .join("");
  }

  function renderKpis() {
    var el = document.getElementById("kpis");
    if (!el) return;
    var steps = funnel();
    var top = HEAT.dishes[0];
    el.innerHTML =
      '<div class="stat"><b>' + top.heat + "</b><span>第一 · " + top.name + "</span></div>" +
      '<div class="stat"><b>' + steps[2].n + "</b><span>够热</span></div>" +
      '<div class="stat"><b>' + steps[3].n + "</b><span>下店</span></div>" +
      '<div class="stat"><b>3:3:2:2</b><span>抖 / 书 / 博 / 评</span></div>';
  }

  var charts = {};

  function isNarrow() {
    return window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
  }

  function barChart(canvasId, labels, values, colors, onClick) {
    var ctx = document.getElementById(canvasId);
    if (!ctx || !window.Chart) return;
    if (charts[canvasId]) charts[canvasId].destroy();
    var slim = isNarrow();
    charts[canvasId] = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{ data: values, backgroundColor: colors || "#9e2a1f", borderWidth: 0 }],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { max: 100, grid: { color: "#eee6d6" }, ticks: { font: { size: slim ? 10 : 11 } } },
          y: {
            grid: { display: false },
            ticks: {
              font: { size: slim ? 11 : 12 },
              callback: function (v) {
                var s = this.getLabelForValue(v);
                return slim && s.length > 8 ? s.slice(0, 8) + "…" : s;
              },
            },
          },
        },
        onClick: function (e, els) {
          if (!els.length || !onClick) return;
          onClick(els[0].index);
        },
      },
    });
  }

  function renderTopBar() {
    var list = HEAT.dishes.filter(function (d) { return d.heat > 0; }).slice(0, isNarrow() ? 8 : 12);
    barChart(
      "chart-bar",
      list.map(function (d) { return d.name; }),
      list.map(function (d) { return d.heat; }),
      list.map(function (d) { return d.go ? "#9e2a1f" : d.watch ? "#c45a3a" : "#c4b48a"; }),
      function (i) { location.href = dishHref(list[i].id); }
    );
  }

  function renderPie() {
    var ctx = document.getElementById("chart-pie");
    if (!ctx || !window.Chart) return;
    var watch = HEAT.dishes.filter(function (d) { return d.watch; });
    var map = {};
    watch.forEach(function (d) { map[d.cat] = (map[d.cat] || 0) + 1; });
    var labels = Object.keys(map);
    if (charts["chart-pie"]) charts["chart-pie"].destroy();
    charts["chart-pie"] = new Chart(ctx, {
      type: "pie",
      data: {
        labels: labels,
        datasets: [{
          data: labels.map(function (k) { return map[k]; }),
          backgroundColor: ["#9e2a1f", "#c45a3a", "#b0894a", "#3a5344", "#4a433a", "#d4a017", "#7a7268"],
          borderColor: "#fffdf8",
          borderWidth: 2,
        }],
      },
      options: {
        plugins: { legend: { position: isNarrow() ? "bottom" : "right", labels: { font: { size: 12 } } } },
      },
    });
  }

  function renderWeightPie() {
    var ctx = document.getElementById("chart-weight");
    if (!ctx || !window.Chart) return;
    if (charts["chart-weight"]) charts["chart-weight"].destroy();
    charts["chart-weight"] = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["抖音 30%", "小红书 30%", "微博 20%", "点评 20%"],
        datasets: [{ data: [30, 30, 20, 20], backgroundColor: ["#111", "#ff2442", "#eb7350", "#ffc300"], borderWidth: 0 }],
      },
      options: { plugins: { legend: { position: "bottom", labels: { font: { size: 12 } } } } },
    });
  }

  function renderLine() {
    var ctx = document.getElementById("chart-line");
    if (!ctx || !window.Chart) return;
    var buckets = { "2023": 0, "2024": 0, "2025": 0, "2026": 0 };
    HEAT.hotspots.forEach(function (h) {
      var y = String(h.date).slice(0, 4);
      if (buckets[y] != null) buckets[y] += 1;
    });
    if (charts["chart-line"]) charts["chart-line"].destroy();
    charts["chart-line"] = new Chart(ctx, {
      type: "line",
      data: {
        labels: Object.keys(buckets),
        datasets: [{
          label: "事件条数",
          data: Object.keys(buckets).map(function (k) { return buckets[k]; }),
          borderColor: "#9e2a1f",
          backgroundColor: "rgba(158,42,31,0.12)",
          fill: true,
          tension: 0.25,
          pointRadius: 5,
        }],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: "#eee6d6" } },
          x: { grid: { display: false } },
        },
      },
    });
  }

  function tag(d) {
    if (d.go) return '<span class="tag go">下店</span>';
    if (d.watch) return '<span class="tag watch">够热</span>';
    if (d.heat === 0) return '<span class="tag none">无数据</span>';
    return '<span class="tag mid">备选</span>';
  }

  function renderTable(filter) {
    var el = document.getElementById("heat-table");
    if (!el) return;
    var list = HEAT.dishes.slice();
    if (filter === "go") list = list.filter(function (d) { return d.go; });
    else if (filter === "watch") list = list.filter(function (d) { return d.watch; });
    else if (filter === "zero") list = list.filter(function (d) { return d.heat === 0; });
    else if (filter && filter !== "all") list = list.filter(function (d) { return d.cat === filter; });

    var rows = list
      .map(function (d, i) {
        return (
          "<tr><td class='rank'>" + (i + 1) + "</td>" +
          "<td><a href='" + dishHref(d.id) + "'><b>" + d.name + "</b></a> " + tag(d) + "</td>" +
          "<td class='hide-sm'>" + d.cat + "</td>" +
          "<td class='hide-sm'>" + (d.city || "") + "</td>" +
          "<td class='num'>" + cell(d.heat) + "</td>" +
          "<td class='num hide-sm'>" + cell(d._dy.score) + "</td>" +
          "<td class='num hide-sm'>" + cell(d._xhs.score) + "</td>" +
          "<td class='num hide-sm'>" + cell(d._wb.score) + "</td>" +
          "<td class='num hide-sm'>" + cell(d._dp.score) + "</td>" +
          "<td class='num hide-sm'>" + d.platforms + "</td></tr>"
        );
      })
      .join("");
    el.innerHTML =
      "<table><thead><tr>" +
      "<th>#</th><th>单品</th><th class='hide-sm'>类</th><th class='hide-sm'>主城</th>" +
      "<th class='num'>综合</th><th class='num hide-sm'>抖音</th><th class='num hide-sm'>小红书</th><th class='num hide-sm'>微博</th><th class='num hide-sm'>点评</th><th class='num hide-sm'>平台</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table>";
  }

  function bindFilters() {
    var box = document.getElementById("filters");
    if (!box) return;
    var cats = [];
    HEAT.dishes.forEach(function (d) { if (cats.indexOf(d.cat) < 0) cats.push(d.cat); });
    var chips = [
      ["all", "全部"],
      ["go", "下店"],
      ["watch", "够热"],
      ["zero", "无数据"],
    ].concat(cats.map(function (c) { return [c, c]; }));
    box.innerHTML = chips
      .map(function (c, i) {
        return '<button type="button" class="chip' + (i === 0 ? " on" : "") + '" data-f="' + c[0] + '">' + c[1] + "</button>";
      })
      .join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      Array.prototype.forEach.call(box.querySelectorAll(".chip"), function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      renderTable(b.getAttribute("data-f"));
    });
  }

  function srcBlock(label, key, d) {
    var m = d[key];
    if (!m) {
      return (
        '<div class="src none">' +
        "<h3>" + label + "</h3>" +
        "<p class='empty'>无</p>" +
        "<p class='hint'>没抓到。</p></div>"
      );
    }
    var metrics = [];
    if (m.likes != null) metrics.push("赞 " + fmt(m.likes));
    if (m.shares != null) metrics.push("转 " + fmt(m.shares));
    if (m.collects != null) metrics.push("藏 " + fmt(m.collects));
    if (m.comments != null) metrics.push("评 " + fmt(m.comments));
    if (m.reviews != null) metrics.push("店评 " + fmt(m.reviews));
    if (m.rating != null) metrics.push("星 " + m.rating);
    if (m.price != null) metrics.push("人均 ¥" + m.price);
    var link = m.url
      ? '<a class="btn" href="' + m.url + '" target="_blank" rel="noopener">打开</a>'
      : '<p class="empty">无链接</p>';
    return (
      '<div class="src">' +
      "<h3>" + label + "</h3>" +
      "<p class='src-title'>" + (m.title || "") + "</p>" +
      (m.author ? "<p class='hint'>" + m.author + "</p>" : "") +
      '<div class="metrics">' + metrics.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
      (m.note ? "<p class='hint'>" + m.note + "</p>" : "") +
      link +
      "</div>"
    );
  }

  function renderDish() {
    var q = new URLSearchParams(location.search).get("id");
    var d = find(q);
    var mount = document.getElementById("dish");
    if (!mount) return;
    if (!d) {
      mount.innerHTML = "<p>无此单品。</p>";
      return;
    }
    document.title = d.name + " · 四平台来源";
    mount.innerHTML =
      '<p class="kicker">' + d.cat + " · " + (d.city || "") + " · " + (d.scene || "") + "</p>" +
      "<h1>" + d.name + "</h1>" +
      '<div class="meta-row">' +
      "<span>综合 " + d.heat + "</span>" +
      "<span>抖音 " + d._dy.score + "（" + d._dy.used + "）</span>" +
      "<span>小红书 " + d._xhs.score + "（" + d._xhs.used + "）</span>" +
      "<span>微博 " + d._wb.score + "（" + d._wb.used + "）</span>" +
      "<span>点评 " + d._dp.score + "（" + d._dp.used + "）</span>" +
      "</div>" +
      tag(d) +
      '<p class="lede">各平台最热一条。无=没抓到。</p>' +
      '<div class="grid-2 src-grid">' +
      srcBlock("抖音", "dy", d) +
      srcBlock("小红书", "xhs", d) +
      srcBlock("微博", "wb", d) +
      srcBlock("大众点评", "dp", d) +
      "</div>" +
      '<div class="chart chart-box" style="height:220px;margin-top:22px"><canvas id="dish-radar"></canvas></div>';

    if (window.Chart) {
      new Chart(document.getElementById("dish-radar"), {
        type: "bar",
        data: {
          labels: ["抖音", "小红书", "微博", "点评"],
          datasets: [{
            data: [d._dy.score, d._xhs.score, d._wb.score, d._dp.score],
            backgroundColor: ["#111", "#ff2442", "#eb7350", "#ffc300"],
            borderWidth: 0,
          }],
        },
        options: {
          plugins: { legend: { display: false } },
          scales: { y: { max: 100, grid: { color: "#eee6d6" } }, x: { grid: { display: false } } },
        },
      });
    }
  }

  function renderHotspots() {
    var el = document.getElementById("hotspots");
    if (!el) return;
    el.innerHTML =
      "<table><thead><tr><th>时间</th><th>单品</th><th>事件</th><th>来源</th></tr></thead><tbody>" +
      HEAT.hotspots
        .map(function (h) {
          var dish = HEAT.dishes.filter(function (d) { return d.name.indexOf(h.dish.split(" / ")[0]) >= 0 || h.dish.indexOf(d.name.split(" / ")[0]) >= 0; })[0];
          var name = dish ? '<a href="' + dishHref(dish.id) + '">' + h.dish + "</a>" : h.dish;
          var src = h.url ? '<a href="' + h.url + '" target="_blank" rel="noopener">打开</a>' : "无";
          return "<tr><td>" + h.date + "</td><td>" + name + "</td><td>" + h.event + "</td><td>" + src + "</td></tr>";
        })
        .join("") +
      "</tbody></table>";
    renderLine();
  }

  function renderBoard() {
    renderNav("index.html");
    renderKpis();
    renderFunnel("funnel");
    renderTopBar();
    renderPie();
    renderWeightPie();
    bindFilters();
    renderTable("all");
  }

  window.Board = {
    renderNav: renderNav,
    renderBoard: renderBoard,
    renderDish: renderDish,
    renderHotspots: renderHotspots,
    dishHref: dishHref,
  };
})();
