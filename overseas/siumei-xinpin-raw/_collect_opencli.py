# ponytail: one-shot collector for 烧腊新品, 3 plats, no 视频号
import json, os, subprocess, sys, time

RAW = os.path.dirname(os.path.abspath(__file__))
KWS = [
    "烧腊新品", "新式烧腊", "香茅叉烧", "脆皮叉烧", "陈皮烧鸭",
    "运桔烧腊", "余百年", "现烧烧腊", "麻皮乳猪", "蝉茶叉烧",
    "快餐上新", "快餐新品", "大家乐新品", "大快活新品", "中式快餐新品", "港式快餐新品",
]
PLATS = [("xiaohongshu", "xhs"), ("bilibili", "bl"), ("douyin", "dy")]


def parse_json(text):
    dec = json.JSONDecoder()
    idxs = [text.find("["), text.find("{")]
    i = min(x for x in idxs if x >= 0)
    obj, _ = dec.raw_decode(text[i:])
    return obj


def main():
    for adapter, prefix in PLATS:
        for kw in KWS:
            path = os.path.join(RAW, f"{prefix}-{kw}.json")
            if os.path.exists(path) and os.path.getsize(path) > 20:
                print("SKIP", prefix, kw, flush=True)
                continue
            print("==", adapter, kw, flush=True)
            p = None
            err = ""
            for attempt in range(4):
                try:
                    p = subprocess.run(
                        ["opencli", adapter, "search", kw, "--limit", "20", "-f", "json",
                         "--window", "foreground", "--keep-tab", "true"],
                        capture_output=True, text=True, timeout=120,
                    )
                except subprocess.TimeoutExpired:
                    print("TIMEOUT", adapter, kw, "try", attempt, flush=True)
                    time.sleep(15)
                    continue
                err = (p.stderr or "") + (p.stdout or "")
                if p.returncode == 0:
                    break
                print("FAIL", p.returncode, "try", attempt, err[-400:], flush=True)
                if any(s in err for s in ("captcha", "验证码", "login/security", "did not render")):
                    print("STOP_PLAT", adapter, flush=True)
                    p = None
                    break
                time.sleep(12 + attempt * 6)
            if p is None or p.returncode != 0:
                print("SKIP_KW", adapter, kw, flush=True)
                continue
            try:
                obj = parse_json(p.stdout)
            except Exception as e:
                print("PARSE", e, p.stdout[:300], flush=True)
                return 1
            with open(path, "w") as f:
                json.dump(obj, f, ensure_ascii=False, indent=2)
            n = len(obj) if isinstance(obj, list) else type(obj).__name__
            print("  n=", n, flush=True)
            time.sleep(8)
    print("DONE_OPENCLI", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
