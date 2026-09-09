# ponytail: one-shot render, delete after portal ships
import json, os, re, html as htmlmod
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import quote

RAW = Path(__file__).resolve().parent
OUT = RAW.parent / "siumei-cn-portal.html"
SRC = RAW.parent / "siumei-portal.html"

KWS = [
    "广式烧腊", "招牌黑椒烧鸭", "蜜汁叉烧", "烧鹅", "蜜汁排骨", "白切鸡",
    "油鸡", "骨香鸡", "中式快餐", "汤粉面", "粤港澳大湾区美食", "现宰现烤",
]
KW_CAT = {
    "招牌黑椒烧鸭": "烧鸭", "蜜汁叉烧": "叉烧", "烧鹅": "烧鹅", "蜜汁排骨": "排骨",
    "白切鸡": "白切鸡", "油鸡": "白切鸡", "骨香鸡": "白切鸡",
    "中式快餐": "中式快餐", "汤粉面": "汤粉面", "粤港澳大湾区美食": "湾区美食",
    "现宰现烤": "现宰现烤",
}
TITLE_CAT = [
    (r"叉烧|叉燒", "叉烧"), (r"烧鹅|燒鵝", "烧鹅"), (r"烧鸭|燒鴨|黑椒烧鸭", "烧鸭"),
    (r"白切鸡|油鸡|骨香鸡|豉油鸡", "白切鸡"), (r"蜜汁排骨|烧排骨|排骨", "排骨"),
    (r"烧肉|燒肉|脆皮五花", "烧肉"),
]
ZHENG = re.compile(r"叉烧|烧鸭|烧鹅|烧肉|排骨|白切鸡|油鸡|骨香鸡|烧腊|烧味|蜜汁|黑椒烧|豉油鸡")
FAN = re.compile(r"沙县|兰州拉面|黄焖鸡|北京烤鸭|北京填鸭|肯德基|麦当劳|必胜客")
EXPAND_CAT = {"中式快餐", "汤粉面", "湾区美食", "现宰现烤"}
ORDER = ["抖音", "B站", "小红书", "微博", "视频号"]
RELN = {"正宗广式烧腊": 1, "品类扩展": 2, "泛关联": 3, "待核": 4}


def parse_num(s):
    if s is None:
        return 0
    if isinstance(s, (int, float)):
        return int(s)
    s = str(s).strip().replace(",", "").replace("+", "").replace(" ", "")
    if s in ("赞", "藏", "转", "评", "-", "", "null", "None"):
        return 0
    m = re.match(r"([\d.]+)万", s)
    if m:
        return int(float(m.group(1)) * 10000)
    m = re.match(r"[\d.]+", s)
    return int(float(m.group(0))) if m else 0


def strip_em(s):
    s = re.sub(r"<[^>]+>", "", s or "")
    return htmlmod.unescape(s).strip()


def cat_of(kw, title):
    if kw in KW_CAT:
        return KW_CAT[kw]
    t = title or ""
    for pat, cat in TITLE_CAT:
        if re.search(pat, t):
            return cat
    if "烧腊" in t or "烧味" in t:
        return "其他"
    return "其他"


def rel_of(title, cat):
    t = title or ""
    if FAN.search(t):
        return "泛关联"
    if cat in ("叉烧", "烧鸭", "烧鹅", "烧肉", "排骨", "白切鸡") or ZHENG.search(t):
        return "正宗广式烧腊"
    if cat in EXPAND_CAT:
        return "品类扩展"
    return "待核"


def row(platform, cat, kw, title, author, url, dims, topk):
    title = strip_em(title)
    heat = dims.get(topk, 0) if topk else 0
    return {
        "platform": platform, "cat": cat, "kw": kw, "title": title, "desc": title,
        "author": author or "?", "url": url, "rel": rel_of(title, cat),
        "dims": dims, "topk": topk or "", "topv": heat, "heat": heat, "sg": False, "zh": "",
    }


def canon(url, platform):
    if not url:
        return ""
    u = url.split("?")[0].rstrip("/")
    if platform == "小红书":
        m = re.search(r"/search_result/([0-9a-f]+)", url, re.I)
        if m:
            return "xhs:" + m.group(1)
        m = re.search(r"/explore/([0-9a-f]+)", u, re.I)
        if m:
            return "xhs:" + m.group(1)
    if platform == "微博":
        m = re.search(r"weibo\.com/[^/]+/([A-Za-z0-9]+)", u)
        if m:
            return "wb:" + m.group(1)
    if platform == "B站":
        m = re.search(r"(BV[\w]+)", u)
        if m:
            return "bl:" + m.group(1)
    if platform == "抖音":
        m = re.search(r"/video/(\d+)", u)
        if m:
            return "dy:" + m.group(1)
    if platform == "视频号":
        m = re.search(r"exportId=([^&]+)", url)
        if m:
            return "wx:" + m.group(1)
        return "wx:" + u
    return platform + ":" + u


def xhs_url(url):
    m = re.search(r"/search_result/([0-9a-f]+)", url or "", re.I)
    if m:
        return "https://www.xiaohongshu.com/explore/" + m.group(1)
    return url


def load_list(path):
    if not path.exists():
        return []
    d = json.loads(path.read_text())
    return d if isinstance(d, list) else []


def collect():
    by = defaultdict(list)
    # 小红书
    for kw in KWS:
        for it in load_list(RAW / f"xhs-{kw}.json"):
            url = xhs_url(it.get("url") or "")
            cat = cat_of(kw, it.get("title") or "")
            by["小红书"].append(row("小红书", cat, kw, it.get("title"), it.get("author"), url, {"赞": parse_num(it.get("likes"))}, "赞"))
    # B站
    for kw in KWS:
        for it in load_list(RAW / f"bl-{kw}.json"):
            cat = cat_of(kw, it.get("title") or "")
            by["B站"].append(row("B站", cat, kw, it.get("title"), it.get("author"), it.get("url") or "", {"播放": parse_num(it.get("score"))}, "播放"))
    # 微博 — search has no likes
    for kw in KWS:
        for it in load_list(RAW / f"wb-{kw}.json"):
            cat = cat_of(kw, it.get("title") or "")
            url = (it.get("url") or "").split("?")[0]
            by["微博"].append(row("微博", cat, kw, it.get("title"), it.get("author"), url, {}, ""))
    # 视频号
    for kw in KWS:
        p = RAW / f"wx-{kw}.json"
        if not p.exists():
            continue
        data = json.loads(p.read_text()).get("data") or {}
        for it in data.get("items") or []:
            eid = it.get("exportId") or it.get("hashDocID") or ""
            url = "https://channels.weixin.qq.com/web/pages/feed?exportId=" + quote(str(eid), safe="")
            src = (it.get("source") or {}).get("title") or ""
            cat = cat_of(kw, strip_em(it.get("title") or ""))
            by["视频号"].append(row("视频号", cat, kw, it.get("title"), src, url, {"赞": parse_num(it.get("likeNum"))}, "赞"))
    # 抖音 — 搜索卡常只有赞，播/评/转为 0 就如实写
    for kw in KWS:
        for it in load_list(RAW / f"dy-{kw}.json"):
            cat = cat_of(kw, it.get("desc") or it.get("title") or "")
            title = it.get("desc") or it.get("title") or ""
            by["抖音"].append(row(
                "抖音", cat, kw, title, it.get("author"), it.get("url") or "",
                {"赞": parse_num(it.get("likes")), "播": parse_num(it.get("plays")),
                 "评": parse_num(it.get("comments")), "转": parse_num(it.get("shares"))},
                "赞",
            ))
    by.setdefault("抖音", [])
    return by


def dedupe(rows):
    best = {}
    for r in rows:
        k = canon(r["url"], r["platform"]) or r["url"] or r["title"]
        old = best.get(k)
        if not old or r["heat"] > old["heat"]:
            if old and old.get("kw") and old["kw"] != r["kw"]:
                r = dict(r)
                r["kw"] = old["kw"] + " / " + r["kw"]
            best[k] = r
        elif old and r["kw"] not in (old.get("kw") or ""):
            old["kw"] = (old.get("kw") or "") + " / " + r["kw"]
    return list(best.values())


def card_html(p, rows, peak_label):
    n = len(rows)
    peak = max((r["topv"] for r in rows), default=0)
    cc = Counter(r["rel"] for r in rows)
    tags = "".join(
        f'<span class="rtag c{RELN[k]}">{k} {cc[k]}</span>'
        for k in ("正宗广式烧腊", "品类扩展", "泛关联", "待核") if cc[k]
    )
    peak_s = f"{peak:,}" if peak else "—"
    return (
        f'<div class="card" data-p="{p}" onclick="setTab(\'{p}\')"><h3>{p}</h3>'
        f'<div class="lab">有效条目</div><div class="big">{n}</div>'
        f'<div class="lab">热度峰值（{peak_label}）</div><div style="font-weight:700">{peak_s}</div>'
        f'<div class="rels">{tags}</div></div>'
    )


def tbl(p, cols):
    th = "".join(f'<th class="r">{c}</th>' for c in cols)
    return (
        f'<div class="plat-note" id="note_{p}"></div>'
        f'<table class="tbl" id="tbl_{p}" style="display:none"><thead><tr>'
        f'<th>排名</th><th>内容 / 作者</th>{th}<th>广式纯度</th>'
        f'</tr></thead><tbody></tbody></table>'
    )


def main():
    raw = collect()
    by = {p: dedupe(raw[p]) for p in ORDER}
    for p in ORDER:
        by[p].sort(key=lambda r: r["topv"], reverse=True)
    css = SRC.read_text().split("<style>", 1)[1].split("</style>", 1)[0]
    n = sum(len(v) for v in by.values())
    kws = " / ".join(KWS)
    cards = "".join(card_html(p, by[p], {"抖音": "赞", "B站": "播放", "小红书": "赞", "微博": "无", "视频号": "赞"}[p]) for p in ORDER)
    tables = (
        tbl("抖音", ["赞", "播", "评", "转"])
        + tbl("B站", ["播放"])
        + tbl("小红书", ["赞"])
        + tbl("微博", [])
        + tbl("视频号", ["赞"])
    )
    data = json.dumps({p: by[p] for p in ORDER}, ensure_ascii=False, separators=(",", ":"))
    js = f"""
var RELC={{1:'c1',2:'c2',3:'c3',4:'c4'}};
var RELN={json.dumps(RELN, ensure_ascii=False)};
var ORDER={json.dumps(ORDER, ensure_ascii=False)};
var PMETA={{
  "抖音":"搜索卡有赞；播/评/转经常是 0（未点进视频页）",
  "B站":"搜索页 score 当作播放量，未再拉详情",
  "小红书":"搜索卡赞；likes 文案「赞」记 0",
  "微博":"搜索页无赞，热度列空，未再拉帖",
  "视频号":"TikHub $0.01/词 · 按赞排序 · 每词 10 条"
}};
var FILLS={{'播放':'#5d8fb8','赞':'#c4502a','评':'#8a96b8','转':'#4e9b78','播':'#5d8fb8'}};
var RENDERED={{}},CURRENT=null,CF={{}};
function esc(s){{return String(s==null?'':s).replace(/</g,'&lt;').replace(/>/g,'&gt;');}}
function fmt(n){{if(n==null||n===0)return'0';if(n>=10000)return(n/10000).toFixed(1)+'万';return n.toLocaleString();}}
function trunc(s,n){{s=String(s==null?'':s);return s.length>n?s.slice(0,n)+'…':s;}}
function colmax(rows,k){{return rows.reduce(function(m,r){{return Math.max(m,r.dims[k]||0);}},1);}}
function renderPlat(p){{
  var rows=DATA[p]; if(!rows||!rows.length){{
    document.getElementById('note_'+p).textContent='💬 '+(PMETA[p]||'')+' · 0 条（无有效数据）';
    document.querySelector('#tbl_'+p+' tbody').innerHTML='';
    return;
  }}
  var dimkeys=Object.keys(rows[0].dims||{{}});
  var maxs={{}}; dimkeys.forEach(function(k){{maxs[k]=colmax(rows,k);}});
  document.getElementById('note_'+p).textContent='💬 '+(PMETA[p]||'')+' · '+rows.length+' 条'+(dimkeys.length?' · '+dimkeys.join('/'):'');
  var tb=document.querySelector('#tbl_'+p+' tbody'); tb.innerHTML='';
  var show=rows.filter(function(r){{return !CF[p]||RELN[r.rel]===CF[p];}});
  var sorted=show.slice().sort(function(a,b){{return b.topv-a.topv;}});
  sorted.forEach(function(r,i){{
    var relkey=RELN[r.rel]||4;
    function cv(k){{var w=Math.round(Math.min(100,(r.dims[k]||0)/maxs[k]*100));var fl=FILLS[k]||'#c4502a';
      return '<td class="r cellbar"><div class="bar"><i style="width:'+w+'%;background:'+fl+'"></i></div>'+fmt(r.dims[k])+'</td>';}}
    var dimcell=dimkeys.map(cv).join('');
    var meta=(r.url?' · <a class="ext" href="'+esc(r.url)+'" target="_blank">原文↗</a>':'');
    var cat=(r.cat)?' · <b>'+esc(r.cat)+'</b>':'';
    var tr=document.createElement('tr');
    tr.innerHTML='<td>'+(i+1)+'</td><td><div class="content"><div class="title-row"><span class="desc">'+esc(trunc(r.desc,55))+'</span></div><div class="meta2">@'+esc(r.author||'?')+' · '+esc(r.platform||'')+cat+' · '+esc(r.kw||'')+meta+'</div></div></td>'+dimcell+'<td><span class="rel '+RELC[relkey]+'" data-rel="'+relkey+'">'+esc(r.rel)+'</span></td>';
    tb.appendChild(tr);
  }});
  document.querySelectorAll('#legend .lg').forEach(function(el){{
    el.classList.toggle('off',CF[p]!=null && parseInt(el.getAttribute('data-rel'))!==CF[p]);
  }});
}}
function setTab(p){{
  CURRENT=p;
  document.querySelectorAll('.card').forEach(function(c){{c.classList.toggle('on',c.dataset.p===p);}});
  ORDER.forEach(function(x){{
    var tbl=document.getElementById('tbl_'+x), note=document.getElementById('note_'+x);
    if(!tbl)return;
    if(x===p){{ if(!RENDERED[x]){{renderPlat(x);RENDERED[x]=1;}} tbl.style.display=''; note.style.display=''; }}
    else{{ tbl.style.display='none'; note.style.display='none'; }}
  }});
  document.getElementById('legend').style.display=CURRENT?'':'none';
}}
document.addEventListener('click',function(ev){{
  var lg=ev.target.closest('#legend .lg'); if(lg&&CURRENT){{var rk=parseInt(lg.getAttribute('data-rel'));CF[CURRENT]=(CF[CURRENT]===rk)?null:rk;renderPlat(CURRENT);return;}}
  var card=ev.target.closest('.card'); if(card){{setTab(card.dataset.p);return;}}
}});
setTab(ORDER.find(function(p){{return DATA[p]&&DATA[p].length;}})||ORDER[0]);
"""
    page = f"""<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>广府烧腊·国内热度总览</title><style>{css}</style></head><body><div class="wrap">
<p class="kicker">Guangfu Siu Mei · Domestic Heat Portal</p>
<h1>广府烧腊·国内热度总览</h1>
<div class="sub">抖音 · B站 · 小红书 · 微博 · 视频号 · 2026-09-09 采集 · 12 词各搜一遍 · 无星马★</div>
<div class="meta"><span>🇨🇳 5 平台</span><span>📅 2026-09-09</span><span>🎯 {htmlmod.escape(kws)}</span><span>📦 有效 {n} 条</span></div>
<div class="cards" id="cards">{cards}</div>
<div class="legend" id="legend" style="display:none"><span><b>广式纯度</b>(点标签筛选)</span>
<span class="lg c1" data-rel="1">正宗广式烧腊</span>
<span class="lg c2" data-rel="2">品类扩展</span>
<span class="lg c3" data-rel="3">泛关联</span>
<span class="lg c4" data-rel="4">待核</span></div>
{tables}
<div class="hint">⚠️ 国内口径：①正宗广式烧腊 ②品类扩展（快餐/汤粉/湾区/现宰现烤）③泛关联 ④待核。油鸡/骨香鸡标白切鸡。抖音搜索卡常只有赞。B 站用搜索 score 当播放。微博搜索无赞。视频号 TikHub 每词 10 条。点「原文↗」打开源内容。先本地看，未 push。</div>
<script>
var DATA={data};
{js}
</script></body></html>
"""
    OUT.write_text(page)
    print("wrote", OUT, "n=", n, {p: len(by[p]) for p in ORDER})
    merge_into_overseas()


CN_MARK_S = "<!--cn-start-->"
CN_MARK_E = "<!--cn-end-->"
REGION_CSS = """
.region{display:flex;gap:8px;margin:10px 0 18px}
.region button{font:650 13px inherit;padding:4px 14px;border:1px solid var(--line);border-radius:20px;background:#fff;color:var(--mut);cursor:pointer;display:inline-flex;align-items:center;gap:5px}
.region button.on{background:#fff4ee;color:var(--accent);border-color:#f0c9b8}
"""
REGION_BAR = """<div class="region">
<button type="button" data-r="os" class="on">🌐 海外</button>
<button type="button" data-r="cn">🇨🇳 国内</button>
</div>
"""
REGION_HEADER = """<p class="kicker">Guangfu Siu Mei · Heat Portal</p>
<h1>广府烧腊·热度总览</h1>
"""
REGION_SWITCH = """<script>
(function(){
  function setRegion(r){
    document.getElementById('os-board').style.display = r==='cn'?'none':'';
    document.getElementById('cn-board').style.display = r==='cn'?'':'none';
    document.querySelectorAll('.region button').forEach(function(b){b.classList.toggle('on', b.getAttribute('data-r')===r);});
    try{history.replaceState(null,'','#'+r);}catch(e){}
  }
  document.querySelectorAll('.region button').forEach(function(b){
    b.addEventListener('click', function(){ setRegion(b.getAttribute('data-r')); });
  });
  setRegion(location.hash==='#cn'?'cn':'os');
})();
</script>
"""


def split_portal(html):
    css = html.split("<style>", 1)[1].split("</style>", 1)[0]
    inner = html.split('<div class="wrap">', 1)[1]
    inner, rest = inner.split("<script>", 1)
    script = rest.split("</script>", 1)[0]
    inner = re.sub(r'<p class="kicker">.*?</p>\s*', "", inner, count=1, flags=re.S)
    inner = re.sub(r"<h1>.*?</h1>\s*", "", inner, count=1)
    inner = re.sub(r'\s*onclick="setTab\([^"]+\)"', "", inner)
    return css, inner.strip(), script.strip()


def scope_js(script, board_id, legend_id):
    s = script
    s = s.replace("document.querySelectorAll('.card')", f"document.querySelectorAll('#{board_id} .card')")
    s = s.replace("document.querySelectorAll('#legend .lg')", f"document.querySelectorAll('#{legend_id} .lg')")
    s = s.replace("getElementById('legend')", f"getElementById('{legend_id}')")
    s = s.replace("document.addEventListener('click'", f"document.getElementById('{board_id}').addEventListener('click'")
    return "(function(){\n" + s + "\n})();"


def cn_block(inner, script):
    inner = inner.replace('id="cards"', 'id="cn-cards"', 1).replace('id="legend"', 'id="cn-legend"', 1)
    return (
        f"{CN_MARK_S}\n"
        f'<div id="cn-board" style="display:none">\n{inner}\n</div>\n'
        f"<script>\n{scope_js(script, 'cn-board', 'cn-legend')}\n</script>\n"
        f"{CN_MARK_E}"
    )


def merge_into_overseas():
    os_html = SRC.read_text()
    cn_html = OUT.read_text()
    _, cn_inner, cn_script = split_portal(cn_html)
    block = cn_block(cn_inner, cn_script)
    if CN_MARK_S in os_html:
        pre, rest = os_html.split(CN_MARK_S, 1)
        _, post = rest.split(CN_MARK_E, 1)
        SRC.write_text(pre + block + post)
        print("updated cn tab in", SRC)
        return
    css, os_inner, os_script = split_portal(os_html)
    if ".region{" not in css:
        css += REGION_CSS
    page = f"""<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>广府烧腊·热度总览</title><style>{css}</style></head><body><div class="wrap">
{REGION_HEADER}
{REGION_BAR}
<div id="os-board">
{os_inner}
</div>
{block}
</div>
<script>
{scope_js(os_script, "os-board", "legend")}
</script>
{REGION_SWITCH}
</body></html>
"""
    SRC.write_text(page)
    print("merged overseas+cn tabs into", SRC)


if __name__ == "__main__":
    import sys
    if "merge-only" in sys.argv:
        merge_into_overseas()
    else:
        main()
