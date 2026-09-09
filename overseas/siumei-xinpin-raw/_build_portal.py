# ponytail: one-shot render for 烧腊新品, 3 plats
import json, re, html as htmlmod
from collections import Counter, defaultdict
from pathlib import Path

RAW = Path(__file__).resolve().parent
OUT = RAW.parent / "siumei-xinpin-portal.html"
SRC = RAW.parent / "siumei-portal.html"

KWS = [
    "烧腊新品", "新式烧腊", "香茅叉烧", "脆皮叉烧", "陈皮烧鸭",
    "运桔烧腊", "余百年", "现烧烧腊", "麻皮乳猪", "蝉茶叉烧",
    "快餐上新", "快餐新品", "大家乐新品", "大快活新品", "中式快餐新品", "港式快餐新品",
]
FAST_KWS = {"快餐上新", "快餐新品", "大家乐新品", "大快活新品", "中式快餐新品", "港式快餐新品"}
CHAIN = re.compile(r"大家乐|大快活|美心|添好运|真功夫")
KW_CAT = {
    "香茅叉烧": "叉烧", "脆皮叉烧": "叉烧", "蝉茶叉烧": "叉烧",
    "陈皮烧鸭": "烧鸭", "麻皮乳猪": "乳猪",
    "运桔烧腊": "新式门店", "余百年": "潮牌烧腊",
    "现烧烧腊": "现烧", "新式烧腊": "新式门店",
    "烧腊新品": "新品",
}
TITLE_CAT = [
    (r"香茅|蝉茶|脆皮叉烧|叉烧|叉燒", "叉烧"),
    (r"烧鹅|燒鵝", "烧鹅"),
    (r"陈皮烧鸭|烧鸭|燒鴨|黑椒烧鸭", "烧鸭"),
    (r"乳猪|烧肉|燒肉|脆皮五花", "乳猪"),
    (r"运桔|余百年|年轻化|bistro|潮牌", "新式门店"),
]
XINPIN = re.compile(r"新品|上新|新菜|新出|新上市|限定|新口味|推出|一饭封神|香茅|蝉茶|陈皮烧|脆皮叉烧|潮牌烧腊")
XINDIAN = re.compile(r"运桔|余百年|年轻化|bistro|潮牌|新店|新式|新开")
FAN = re.compile(r"三角洲|英雄联盟|毕业照片|老赖|肯德基|麦当劳|必胜客|法律不会|培训|厨房设计|智能炭|圆桶智能|S18|吃鸡阵容|无畏巡回")
ORDER = ["抖音", "B站", "小红书"]
RELN = {"明确新品": 1, "新式门店": 2, "泛关联": 3, "待核": 4}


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
    t = title or ""
    if kw in FAST_KWS or CHAIN.search(t):
        return "快餐新品"
    for pat, cat in TITLE_CAT:
        if re.search(pat, t):
            return cat
    if kw in KW_CAT:
        return KW_CAT[kw]
    if "新品" in t or "上新" in t:
        return "新品"
    if "烧腊" in t or "烧味" in t:
        return "其他"
    return "其他"


def rel_of(title, cat):
    t = title or ""
    if FAN.search(t):
        return "泛关联"
    if XINPIN.search(t):
        return "明确新品"
    if XINDIAN.search(t) or cat in ("新式门店", "潮牌烧腊"):
        return "新式门店"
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
    if platform == "B站":
        m = re.search(r"(BV[\w]+)", u)
        if m:
            return "bl:" + m.group(1)
    if platform == "抖音":
        m = re.search(r"/video/(\d+)", u)
        if m:
            return "dy:" + m.group(1)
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
    for kw in KWS:
        for it in load_list(RAW / f"xhs-{kw}.json"):
            url = xhs_url(it.get("url") or "")
            cat = cat_of(kw, it.get("title") or "")
            by["小红书"].append(row("小红书", cat, kw, it.get("title"), it.get("author"), url, {"赞": parse_num(it.get("likes"))}, "赞"))
        for it in load_list(RAW / f"bl-{kw}.json"):
            cat = cat_of(kw, it.get("title") or "")
            by["B站"].append(row("B站", cat, kw, it.get("title"), it.get("author"), it.get("url") or "", {"播放": parse_num(it.get("score"))}, "播放"))
        for it in load_list(RAW / f"dy-{kw}.json"):
            title = it.get("desc") or it.get("title") or ""
            cat = cat_of(kw, title)
            by["抖音"].append(row(
                "抖音", cat, kw, title, it.get("author"), it.get("url") or "",
                {"赞": parse_num(it.get("likes")), "播": parse_num(it.get("plays")),
                 "评": parse_num(it.get("comments")), "转": parse_num(it.get("shares"))},
                "赞",
            ))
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
        for k in ("明确新品", "新式门店", "泛关联", "待核") if cc[k]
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
        f'<th>排名</th><th>内容 / 作者</th>{th}<th>新品口径</th>'
        f'</tr></thead><tbody></tbody></table>'
    )


def _check():
    assert rel_of("香茅脆皮叉烧新品", "叉烧") == "明确新品"
    assert rel_of("三角洲行动背包教程", "其他") == "泛关联"
    assert cat_of("香茅叉烧", "随便") == "叉烧"
    assert cat_of("大家乐新品", "大家乐叉烧饭上新") == "快餐新品"
    assert cat_of("烧腊新品", "没有单品") == "新品"
    assert canon("https://www.douyin.com/video/123", "抖音") == "dy:123"


def main():
    _check()
    raw = collect()
    by = {p: dedupe(raw[p]) for p in ORDER}
    for p in ORDER:
        by[p].sort(key=lambda r: r["topv"], reverse=True)
    css = SRC.read_text().split("<style>", 1)[1].split("</style>", 1)[0]
    n = sum(len(v) for v in by.values())
    kws = " / ".join(KWS)
    peak = {"抖音": "赞", "B站": "播放", "小红书": "赞"}
    cards = "".join(card_html(p, by[p], peak[p]) for p in ORDER)
    tables = tbl("抖音", ["赞", "播", "评", "转"]) + tbl("B站", ["播放"]) + tbl("小红书", ["赞"])
    data = json.dumps({p: by[p] for p in ORDER}, ensure_ascii=False, separators=(",", ":"))
    js = f"""
var RELC={{1:'c1',2:'c2',3:'c3',4:'c4'}};
var RELN={json.dumps(RELN, ensure_ascii=False)};
var ORDER={json.dumps(ORDER, ensure_ascii=False)};
var PMETA={{
  "抖音":"搜索卡有赞；播/评/转经常是 0",
  "B站":"搜索页 score 当作播放量",
  "小红书":"搜索卡赞；likes 文案「赞」记 0"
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
<title>烧腊新品·国内热度总览</title><style>{css}</style></head><body><div class="wrap">
<p class="kicker">Siu Mei New Products · Domestic Heat Portal</p>
<h1>烧腊新品·国内热度总览</h1>
<div class="sub">抖音 · B站 · 小红书 · OpenCLI · 无视频号 · 2026-09-09 · 16 词各搜一遍 · 不限区域</div>
<div class="meta"><span>🇨🇳 3 平台</span><span>📅 2026-09-09</span><span>🎯 {htmlmod.escape(kws)}</span><span>📦 有效 {n} 条</span></div>
<div class="cards" id="cards">{cards}</div>
<div class="legend" id="legend" style="display:none"><span><b>新品口径</b>(点标签筛选)</span>
<span class="lg c1" data-rel="1">明确新品</span>
<span class="lg c2" data-rel="2">新式门店</span>
<span class="lg c3" data-rel="3">泛关联</span>
<span class="lg c4" data-rel="4">待核</span></div>
{tables}
<div class="hint">⚠️ 口径：①明确新品 ②新式门店 ③泛关联 ④待核。类别含单品 / 新品 / 快餐新品（大家乐、大快活等连锁上新也收，不锁死传统烧腊）。抖音搜索卡常只有赞。B 站用搜索 score 当播放。无视频号。</div>
<script>
var DATA={data};
{js}
</script></body></html>
"""
    OUT.write_text(page)
    print("wrote", OUT, "n=", n, {p: len(by[p]) for p in ORDER})


if __name__ == "__main__":
    main()
