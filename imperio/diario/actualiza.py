"""Actualiza ediciones/mercado.json con precios reales (companiesmarketcap, CoinGecko y open.er-api).
Uso: python3 diario/actualiza.py [carpeta de salida]"""
import csv, io, json, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
UA = {"User-Agent": "ImperioLearningApp/1.0"}
SALIDA = {"SPCX": "2026-06", "ANT": "2026-11"}  # primer mes en bolsa: antes no había precio público
EMP = """AAPL=apple GOOG=alphabet-google MSFT=microsoft NVDA=nvidia AMZN=amazon SPCX=spacex META=meta-platforms AVGO=broadcom ANT=anthropic TSM=tsmc TSLA=tesla BRK-B=berkshire-hathaway LLY=eli-lilly WMT=walmart V=visa JPM=jp-morgan-chase KO=coca-cola MCD=mcdonald NKE=nike SBUX=starbucks DIS=walt-disney NFLX=netflix SPOT=spotify NU=nu-holdings MELI=mercadolibre ITX.MC=inditex AMX=america-movil COST=costco UBER=uber ABNB=airbnb DUOL=duolingo AMD=amd INTC=intel PLTR=palantir RBLX=roblox""".split()
def baja(u):
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25).read().decode("utf8", "ignore")
        except Exception as e: err = e; time.sleep(2 + 2 * i)
    print("No se pudo leer", u, err); return ""
def historial(kv):
    s, slug = kv.split("=")
    h = baja(f"https://companiesmarketcap.com/{slug}/stock-price-history/")
    m = re.search(r"data *= *(\[\{.*?\}\])", h, re.S)
    p = [float(x.replace(",", "")) for x in re.findall(r'class="percentage-\w+">\s*([-\d.,]+)%', h)[:2]]
    time.sleep(.5)
    # Un cierre al mes, últimos diez años: [año-mes, precio]
    pts = list({time.strftime("%Y-%m", time.gmtime(x["d"])): round(x["v"], 3) for x in json.loads(m.group(1))}.items())[-121:] if m else []
    return s, p, [list(x) for x in pts]
top = [r for r in csv.DictReader(io.StringIO(baja("https://companiesmarketcap.com/?download=csv")))]
if len(top) < 1000: sys.exit("La lista de empresas no llegó completa: no se cambia nada.")
fila = {r["Symbol"]: r for r in top}
with ThreadPoolExecutor(3) as ex: hs = list(ex.map(historial, EMP))
emp = []
for s, p, pts in hs:
    r = fila.get(s)
    pts = [x for x in pts if x[0] >= SALIDA.get(s, "")]
    if not r or len(p) < 1: print("Sin datos:", s); continue
    emp.append({"s": s, "n": r["Name"].split(" (")[0], "cap": round(float(r["marketcap"]) / 1e9, 1), "p": round(float(r["price (USD)"]), 2), "d": p[0], "a": p[1] if len(p) > 1 and len(pts) > 12 else None, "h": pts})
if len(emp) < 25: sys.exit("Faltan demasiadas empresas: no se cambia nada.")
cg = json.loads(baja("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true") or "{}")
fx = json.loads(baja("https://open.er-api.com/v6/latest/USD") or "{}").get("rates", {})
sal = {"t": time.strftime("%Y-%m-%dT%H:%MZ", time.gmtime()), "emp": sorted(emp, key=lambda e: -e["cap"]),
       "top": [[r["Name"].split(" (")[0], round(float(r["marketcap"]) / 1e9), r["country"]] for r in top[:120]],
       "cri": [[n, round(cg[k]["usd"], 2), round(cg[k]["usd_24h_change"], 2)] for k, n in (("bitcoin", "Bitcoin"), ("ethereum", "Ethereum")) if k in cg],
       "fx": {k: fx[k] for k in "EUR MXN COP ARS CLP PEN DOP GTQ BOB UYU PYG CRC HNL NIO VES GBP CAD".split() if k in fx}}
out = (sys.argv[1] if len(sys.argv) > 1 else "ediciones") + "/mercado.json"
json.dump(sal, open(out, "w"), ensure_ascii=False, separators=(",", ":"))
print(out, sal["t"], len(emp), "empresas,", len(sal["cri"]), "criptos,", len(sal["fx"]), "monedas")
