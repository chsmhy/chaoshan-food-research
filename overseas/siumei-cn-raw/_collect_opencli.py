# ponytail: one-shot collector, delete after portal ships
import json, os, subprocess, sys, time

RAW = os.path.dirname(os.path.abspath(__file__))
KWS = [
    "广式烧腊", "招牌黑椒烧鸭", "蜜汁叉烧", "烧鹅", "蜜汁排骨", "白切鸡",
    "油鸡", "骨香鸡", "中式快餐", "汤粉面", "粤港澳大湾区美食", "现宰现烤",
]
PLATS = [("xiaohongshu", "xhs"), ("bilibili", "bl"), ("weibo", "wb"), ("douyin", "dy")]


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
