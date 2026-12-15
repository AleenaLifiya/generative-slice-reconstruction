"""Parse the IR3C_BSPC LaTeX result tables into site/assets/data/ir3c.json (read only).

  ~/miniforge3/envs/xdiff/bin/python scripts/extract_tables.py
"""
import json, os, re

T = "/home/aleena/xdiffusion/IR3C_BSPC/tables"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "assets", "data", "ir3c.json")
DS = ["BraTS-GLI", "OAIZIB", "IXI-tiny"]


def cells(line):
    line = re.sub(r"\\textbf\{([^}]*)\}", r"\1", line)
    line = re.sub(r"\\citep?\{[^}]*\}", "", line)
    line = line.replace("~", "")
    return [c.strip() for c in line.split("\\\\")[0].split("&")]


def num(s):
    s = s.replace("$", "").replace("{", "").replace("}", "").replace("\\scriptsize", "").replace("\\pm", "").replace("^\\ast", "").strip()
    s = s.replace("−", "-")
    try:
        return float(s)
    except ValueError:
        return None


def rejection():
    txt = open(f"{T}/tab_rejection_absolute.tex").read().split("\\caption")[1:]
    out = {}
    for ds, block in zip(DS, txt):
        rows, head = [], None
        for ln in block.splitlines():
            if ln.startswith("Base &"):
                head = cells(ln)[3:]
                head = [h.replace("I$^3$Net", "I3Net").replace("SAINT-imp.", "SAINT-imp").replace("SAINT-sub.", "SAINT-sub")
                         .replace("I3Net-imp.", "I3Net-imp").replace("I3Net-sub.", "I3Net-sub") for h in head]
            elif ln.startswith("$R="):
                c = cells(ln)
                rows.append(dict(R=int(re.search(r"\d+", c[0]).group()), pattern=c[1].replace("---", "none"),
                                 rejected=int(c[2].rstrip("\\%").rstrip("%")), psnr=dict(zip(head, map(num, c[3:])))))
        out[ds] = rows
    return out


def blocks(fname, marker):
    txt = open(f"{T}/{fname}").read()
    parts = re.split(marker, txt)
    return parts


def uniform():
    lines = open(f"{T}/tab_uniform.tex").read().splitlines()
    res, metric = {"psnr": {}, "ssim": {}}, "psnr"
    seen = set()
    for ln in lines:
        if "&" not in ln or ln.strip().startswith("%") or ln.strip().startswith("&") or ln.startswith("Method"):
            continue
        c = cells(ln)
        name = re.sub(r"\\textbf|[{}]|\$\^\{\\dagger\}\$|\^\{\\dagger\}", "", c[0]).replace("I$^3$Net", "I3Net").replace("$", "").strip()
        if name.startswith("\\Delta") or name.startswith("Volumes") or "PSNR" in name:
            continue
        if name in seen and metric == "psnr":
            metric = "ssim"; seen = set()
        seen.add(name)
        v = list(map(num, c[1:10]))
        res[metric][name] = {DS[k]: v[3 * k:3 * k + 3] for k in range(3)}
    return res


def families():
    txt = open(f"{T}/tab_families.tex").read()
    parts = re.split(r"\\multicolumn\{9\}\{@\{\}l\}\{\\textit\{([^}]*)\}\} \\\\", txt)
    out = {}
    for ds, block in zip(parts[1::2], parts[2::2]):
        d = {}
        for ln in block.splitlines():
            if "&" not in ln or ln.strip().startswith("&") or ln.strip().startswith("%"):
                continue
            c = cells(ln)
            name = re.sub(r"\\textbf|[{}]", "", c[0]).replace("I$^3$Net", "I3Net").replace("$", "").replace("\\ ", " ").strip()
            if name.startswith("\\Delta"):
                name = "delta"
            d[name] = list(map(num, c[1:9]))
        out[ds] = d
    return out


def cost():
    out = {}
    for ln in open(f"{T}/tab_cost.tex").read().splitlines():
        if "&" in ln and not ln.strip().startswith("&") and not ln.startswith("Method"):
            c = cells(ln)
            name = re.sub(r"\\textbf|[{}]", "", c[0]).replace("I$^3$Net", "I3Net").replace("$", "").strip()
            v = list(map(num, c[1:]))
            if v[0] is not None:
                out[name] = dict(params_m=v[0], tflops=v[1:4], seconds=v[7:10])
    return out


data = dict(rejection=rejection(), uniform=uniform(), families=families(), cost=cost(),
            source="IR3C_BSPC/tables (tab_rejection_absolute, tab_uniform, tab_families, tab_cost)")
json.dump(data, open(OUT, "w"), indent=1)
print(json.dumps({k: (list(v.keys()) if isinstance(v, dict) else v) for k, v in data.items()}, indent=1)[:1500])
print(data["families"]["IXI-tiny"].keys(), data["uniform"]["ssim"].keys())
print(data["rejection"]["IXI-tiny"][-1])
