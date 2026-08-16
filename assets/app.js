(function () {
  var root = document.body.getAttribute("data-root") || ".";
  function href(path) {
    return root.replace(/\/$/, "") + "/" + path.replace(/^\//, "");
  }

  function heatClass(n) {
    if (n >= 90) return "h9";
    if (n >= 80) return "h8";
    if (n >= 70) return "h7";
    if (n >= 55) return "h6";
    return "h5";
  }

  function cell(n) {
    return '<span class="heat ' + heatClass(n) + '">' + n + "</span>";
  }

  function bar(n, cls) {
    return '<div class="bar ' + (cls || "") + '"><i style="width:' + n + '%"></i></div>';
  }

  function dishHref(id) {
    return href("foods/" + id + ".html");
  }

  function renderNav(current) {
    var el = document.getElementById("nav");
    if (!el) return;
    var items = [
      ["index.html", "考察看板"],
      ["inventory.html", "单品清单"],
      ["hotspots.html", "意外热点"],
      ["method.html", "方法"],
    ];
    el.innerHTML =
      '<a class="brand" href="' + href("index.html") + '">潮汕单品热度</a>' +
      items
        .map(function (it) {
          var cur = it[0] === current ? ' aria-current="page"' : "";
          return '<a href="' + href(it[0]) + '"' + cur + ">" + it[1] + "</a>";
        })
        .join("");
  }

  function renderRankTable(key, mountId) {
    var el = document.getElementById(mountId);
    if (!el) return;
    var list = CS.rank(key);
    var rows = list
      .map(function (d, i) {
        var score = key === "composite" ? d.composite : d.scores[key];
        return (
          "<tr>" +
          '<td class="rank">' + (i + 1) + "</td>" +
          '<td><a href="' + dishHref(d.id) + '">' + d.name + "</a><div style='color:#7a7268;font-size:12px'>" + d.aka + "</div></td>" +
          '<td class="num">' + cell(score) + "</td>" +
          "<td>" + bar(score, key === "composite" ? "cp" : key === "douyin" ? "dy" : key === "xiaohongshu" ? "xh" : key === "weibo" ? "wb" : "dp") + "</td>" +
          "<td>" + d.one + "</td>" +
          "</tr>"
        );
      })
      .join("");
    el.innerHTML =
      "<table><thead><tr><th>#</th><th>单品</th><th class='num'>热度</th><th style='width:140px'></th><th>一句</th></tr></thead><tbody>" +
      rows +
      "</tbody></table>";
  }

  function renderCompositeFull() {
    var el = document.getElementById("table-full");
    if (!el) return;
    var list = CS.rank("composite");
    el.innerHTML =
      "<table><thead><tr>" +
      "<th>#</th><th>单品</th><th class='num'>综合</th>" +
      "<th class='num'>抖音</th><th class='num'>小红书</th><th class='num'>微博</th><th class='num'>点评</th>" +
      "<th>主场</th></tr></thead><tbody>" +
      list
        .map(function (d, i) {
          return (
            "<tr>" +
            '<td class="rank">' + (i + 1) + "</td>" +
            '<td><a href="' + dishHref(d.id) + '">' + d.name + "</a></td>" +
            '<td class="num">' + cell(d.composite) + "</td>" +
            '<td class="num">' + cell(d.scores.douyin) + "</td>" +
            '<td class="num">' + cell(d.scores.xiaohongshu) + "</td>" +
            '<td class="num">' + cell(d.scores.weibo) + "</td>" +
            '<td class="num">' + cell(d.scores.dianping) + "</td>" +
            "<td>" + d.cities.join(" · ") + "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "</tbody></table>";
  }

  function renderBars(key, mountId, limit) {
    var el = document.getElementById(mountId);
    if (!el) return;
    var list = CS.rank(key).slice(0, limit || 16);
    var cls = key === "composite" ? "cp" : key === "douyin" ? "dy" : key === "xiaohongshu" ? "xh" : key === "weibo" ? "wb" : "dp";
    el.innerHTML = list
      .map(function (d) {
        var n = key === "composite" ? d.composite : d.scores[key];
        return (
          '<div class="hbar"><a href="' + dishHref(d.id) + '">' + d.name + "</a>" +
          bar(n, cls) +
          '<span class="n">' + n + "</span></div>"
        );
      })
      .join("");
  }

  function renderPK() {
    var el = document.getElementById("pk-grid");
    if (!el) return;
    var plats = ["douyin", "xiaohongshu", "weibo", "dianping"];
    var names = { douyin: "抖音", xiaohongshu: "小红书", weibo: "微博", dianping: "点评" };
    var winners = {};
    plats.forEach(function (p) {
      winners[p] = CS.rank(p)[0].id;
    });
    var html = "<div></div>";
    plats.forEach(function (p) {
      html += "<div><b>" + names[p] + "</b></div>";
    });
    CS.rank("composite").forEach(function (d) {
      html += '<div class="lab"><a href="' + dishHref(d.id) + '">' + d.name + "</a></div>";
      plats.forEach(function (p) {
        var rank = CS.rank(p).findIndex(function (x) { return x.id === d.id; }) + 1;
        var win = winners[p] === d.id ? " win" : "";
        html += '<div class="' + win + '">' + rank + "</div>";
      });
    });
    el.innerHTML = html;
  }

  function renderSources(list, mountId) {
    var el = document.getElementById(mountId);
    if (!el || !list) return;
    el.innerHTML =
      "<table><thead><tr><th>日期</th><th>源</th><th>条目</th><th>计入</th></tr></thead><tbody>" +
      list
        .map(function (s) {
          return (
            "<tr><td>" + (s.date || "") + "</td><td>" + (s.plat || "") + "</td>" +
            '<td><a href="' + s.url + '" target="_blank" rel="noopener">' + s.title + "</a></td>" +
            "<td>" + (s.use || "") + "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table>";
  }

  function renderFood(id) {
    var d = CS.dishes.filter(function (x) { return x.id === id; })[0];
    if (!d) return;
    var rank = CS.rank("composite").findIndex(function (x) { return x.id === id; }) + 1;
    document.title = d.name + " · 潮汕单品热度";
    var h = document.getElementById("food-head");
    if (h) {
      h.innerHTML =
        '<p class="kicker">单品详情 · 综合第 ' + rank + "</p>" +
        "<h1>" + d.name + "</h1>" +
        '<p class="lede">' + d.one + "</p>" +
        '<div class="meta-row"><span>' + d.aka + "</span><span>" + d.scene + "</span><span>参考人均 ¥" + d.price + "</span><span>" + d.cities.join(" / ") + "</span></div>";
    }
    var s = document.getElementById("food-scores");
    if (s) {
      s.innerHTML =
        '<div class="stat"><b>' + d.composite + "</b><span>综合热度</span></div>" +
        '<div class="stat"><b>' + d.scores.douyin + "</b><span>抖音</span></div>" +
        '<div class="stat"><b>' + d.scores.xiaohongshu + "</b><span>小红书</span></div>" +
        '<div class="stat"><b>' + d.scores.weibo + "</b><span>微博</span></div>" +
        '<div class="stat"><b>' + d.scores.dianping + "</b><span>点评</span></div>";
    }
    var sig = document.getElementById("food-signals");
    if (sig) {
      sig.innerHTML =
        "<table><thead><tr><th>平台</th><th>窗口期内观察到的信号</th></tr></thead><tbody>" +
        "<tr><td>抖音</td><td>" + d.signals.douyin + "</td></tr>" +
        "<tr><td>小红书</td><td>" + d.signals.xiaohongshu + "</td></tr>" +
        "<tr><td>微博</td><td>" + d.signals.weibo + "</td></tr>" +
        "<tr><td>大众点评</td><td>" + d.signals.dianping + "</td></tr>" +
        "</tbody></table>";
    }
    renderSources(d.sources, "food-sources");
    var hist = document.getElementById("food-hist");
    if (hist) {
      if (!d.history || !d.history.length) hist.innerHTML = '<p class="hint">本期无需要单独标注的历史背景。</p>';
      else {
        hist.innerHTML = d.history
          .map(function (x) {
            return '<div class="hist"><strong>历史背景 · 不计入热度</strong><div><b>' + x.title + "</b> — " + x.note + "</div></div>";
          })
          .join("");
      }
    }
  }

  function renderExplore() {
    var el = document.getElementById("explore-list");
    if (!el) return;
    el.innerHTML = CS.explore
      .map(function (e) {
        var links = e.sources
          .map(function (s) {
            return '<a href="' + s.url + '" target="_blank" rel="noopener">' + s.title + "</a>";
          })
          .join(" · ");
        return (
          '<article class="card" style="margin-bottom:12px"><h3>' + e.name + "</h3>" +
          '<p class="hint" style="margin:4px 0 8px">' + e.heat + "</p>" +
          "<p>" + e.why + "</p>" +
          '<p style="margin-top:10px;font-size:13px">' + links + "</p></article>"
        );
      })
      .join("");
  }

  function renderDianpingShops() {
    var el = document.getElementById("dp-shops");
    if (!el) return;
    el.innerHTML =
      "<table><thead><tr><th>店铺</th><th>城市</th><th>对应单品</th><th>2025–2026 信号</th></tr></thead><tbody>" +
      CS.dianping2026
        .map(function (s) {
          return "<tr><td>" + s.shop + "</td><td>" + s.city + "</td><td>" + s.dish + "</td><td>" + s.extra + "</td></tr>";
        })
        .join("") +
      "</tbody></table>";
  }

  function renderEvents() {
    var el = document.getElementById("events");
    if (!el) return;
    el.innerHTML = CS.events
      .map(function (e) {
        return '<div class="ev"><time>' + e.date + " · " + e.tag + "</time><b>" + e.title + "</b></div>";
      })
      .join("");
  }

  window.CSApp = {
    renderNav: renderNav,
    renderRankTable: renderRankTable,
    renderCompositeFull: renderCompositeFull,
    renderBars: renderBars,
    renderPK: renderPK,
    renderFood: renderFood,
    renderExplore: renderExplore,
    renderDianpingShops: renderDianpingShops,
    renderEvents: renderEvents,
    href: href,
  };
})();
