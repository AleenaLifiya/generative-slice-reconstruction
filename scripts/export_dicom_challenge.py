"""Pick 10 brain + 10 knee DICOM slices (5 real + 5 IR3C-generated each) for the "Real or AI?" page.

Source (read only): /home/aleena/xdiffusion/real_gen_slices/{brain,knee}/*.dcm + key.csv
(export_real_gen_slices_20261214.py; generated = best-scoring IR3C slices, all at 1 in 2).
Selection: walk each set in its existing shuffled file order and take the first 5 generated and
first 5 real slices; keep that order. Files are copied byte-for-byte under neutral names
<set>_NN.dcm. The answer key (label + scores, no subject IDs) is written base64-encoded to
site/assets/data/challenge.js so the answers are not visible at a glance.

  python3 scripts/export_dicom_challenge.py <site dir>
"""
import base64, csv, json, os, shutil, sys

SRC = "/home/aleena/xdiffusion/real_gen_slices"
SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
OUT = os.path.join(SITE, "assets", "dicom")
key = {}
for s in ("brain", "knee"):
    rows = list(csv.DictReader(open(os.path.join(SRC, s, "key.csv"))))
    take, n = [], {"generated": 0, "real": 0}
    for r in rows:
        if n[r["label"]] < 5:
            take.append(r); n[r["label"]] += 1
        if len(take) == 10:
            break
    os.makedirs(os.path.join(OUT, s), exist_ok=True)
    key[s] = []
    for i, r in enumerate(take, 1):
        name = f"{s}_{i:02d}.dcm"
        shutil.copyfile(os.path.join(SRC, s, r["image"]), os.path.join(OUT, s, name))
        e = {"file": name, "ai": r["label"] == "generated"}
        if e["ai"]:
            e.update(R=int(r["sparsity"][1:]), dist=int(r["dist_to_nearest_acquired"]), psnr=float(r["psnr_db"]),
                     ssim=float(r["ssim"]), lin_psnr=float(r["linear_psnr_db"]), lin_ssim=float(r["linear_ssim"]))
        key[s].append(e)
    print(s, [("AI" if e["ai"] else "real") for e in key[s]])
blob = base64.b64encode(json.dumps(key).encode()).decode()
open(os.path.join(SITE, "assets", "data", "challenge.js"), "w").write(f"window.CHALLENGE = '{blob}';\n")
