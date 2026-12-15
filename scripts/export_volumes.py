"""Export compact volumes for the website's interactive slice explorer.

Source (read only): IR3C_Brats_UQ/nifti_human_review/2026-11-2{5,6}/diagnostic/<CASE>/
  ground_truth, linear_interpolation, ir3c_reconstruction, known_mask (uniform U0 mask).

For every selected case we write, to site/assets/vol/<case>/:
  gt.u8.gz, linear.u8.gz, ours.u8.gz  -- uint8, C-order [z, y, x] in RAS (x=R, y=A, z=S),
                                          windowed at the ground truth's 99.5th percentile
                                          (one window per case, so methods compare fairly)
and one site/assets/data/cases.json with shape, spacing, through-plane axis, kept-slice
indices and PSNR/SSIM on the reconstructed voxels inside the object (as in the poster).
The sparse input and error maps are derived in the browser (acquired slices are copied
unchanged into every reconstruction).

  ~/miniforge3/envs/xdiff/bin/python scripts/export_volumes.py            # score all
  ~/miniforge3/envs/xdiff/bin/python scripts/export_volumes.py --write    # export picks
"""
import argparse, gzip, json, os, csv
import nibabel as nib
import numpy as np
from scipy.ndimage import zoom
from skimage.metrics import structural_similarity as ssim

REVIEW = "/home/aleena/xdiffusion/IR3C_Brats_UQ/nifti_human_review"
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
LABEL = {"BraTS": "Brain tumour · T2-FLAIR", "OAIZIB": "Knee · 3D DESS", "IXI": "Healthy brain · T1"}
# in-plane downsampling to keep downloads small (knee in-plane is 0.36 mm, 384 px)
INPLANE_DS = {"BraTS": 1, "OAIZIB": 2, "IXI": 1}


def load(case_dir, name):
    img = nib.as_closest_canonical(nib.load(os.path.join(case_dir, name + ".nii.gz")))
    return np.asarray(img.dataobj, np.float32), np.array(img.header.get_zooms()[:3], float)


def cases():
    for src in ("2026-11-25", "2026-11-26"):
        for r in csv.DictReader(open(os.path.join(REVIEW, src, "private_case_key.csv"))):
            if r["sparsity_factor"] == "x16":
                continue
            yield r, os.path.join(REVIEW, src, r["diagnostic_folder"])


def score(r, d):
    gt, _ = load(d, "ground_truth"); ir, _ = load(d, "ir3c_reconstruction")
    li, _ = load(d, "linear_interpolation"); m = load(d, "known_mask")[0] > 0
    hi = np.percentile(gt[gt > 0], 99.5)
    g, i, l = (np.clip(a / hi, 0, 1) for a in (gt, ir, li))
    miss = ~m & (g > 0)
    ps = lambda a: float(10 * np.log10(1 / np.mean((a[miss] - g[miss]) ** 2)))
    return dict(psnr_ours=ps(i), psnr_lin=ps(l), ssim_ours=float(ssim(g, i, data_range=1)),
                ssim_lin=float(ssim(g, l, data_range=1)))


def export(cid, r, d, sc):
    gt, sp = load(d, "ground_truth"); ir, _ = load(d, "ir3c_reconstruction")
    li, _ = load(d, "linear_interpolation"); m = load(d, "known_mask")[0] > 0
    tp = [a for a in range(3) if m.any(axis=tuple(b for b in range(3) if b != a)).sum() < m.shape[a]][0]
    kept_full = np.flatnonzero(m.any(axis=tuple(b for b in range(3) if b != tp)))
    # crop to the object (5 % margin), keep the full through-plane extent
    hi0 = np.percentile(gt[gt > 0], 99.5)
    obj = gt > (0.12 * hi0 if r["dataset"] == "OAIZIB" else np.percentile(gt[gt > 0], 2))
    nz = np.argwhere(obj)
    lo, hi_ = nz.min(0), nz.max(0) + 1
    sl = []
    for a in range(3):
        if a == tp:
            sl.append(slice(0, gt.shape[a])); continue
        mg = int(0.05 * (hi_[a] - lo[a])) + 2
        sl.append(slice(max(0, lo[a] - mg), min(gt.shape[a], hi_[a] + mg)))
    sl = tuple(sl)
    hi = np.percentile(gt[gt > 0], 99.5)
    ds = INPLANE_DS[r["dataset"]]
    out = os.path.join(SITE, "assets", "vol", cid); os.makedirs(out, exist_ok=True)
    shape = None
    for name, v in (("gt", gt), ("linear", li), ("ours", ir)):
        v = v[sl]
        if ds > 1:
            f = [1.0 / ds if a != tp else 1.0 for a in range(3)]
            v = zoom(v, f, order=1)
        u = np.clip(np.round(v / hi * 255), 0, 255).astype(np.uint8)
        u = np.transpose(u, (2, 1, 0))            # RAS [x,y,z] -> [z,y,x] C-order
        shape = u.shape
        with gzip.open(os.path.join(out, name + ".u8.gz"), "wb", compresslevel=9) as fh:
            fh.write(np.ascontiguousarray(u).tobytes())
    spc = [sp[a] * (ds if a != tp else 1) for a in range(3)]
    return dict(id=cid, dataset=r["dataset"], label=LABEL[r["dataset"]], factor=int(r["sparsity_factor"][1:]),
                shape_zyx=list(shape), spacing_xyz=[round(s, 4) for s in spc], tp_axis="xyz"[tp],
                kept=[int(k) for k in kept_full], n_kept=int(len(kept_full)), n_slices=int(m.shape[tp]),
                **{k: round(v, 3) for k, v in sc.items()})


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--write", action="store_true")
    ap.add_argument("--picks", default="")
    a = ap.parse_args()
    rows = []
    for r, d in cases():
        sc = score(r, d)
        rows.append((r, d, sc))
        print(f"{r['case_id']:14s} {r['dataset']:6s} {r['sparsity_factor']:3s} ours {sc['psnr_ours']:.2f} "
              f"lin {sc['psnr_lin']:.2f} gain {sc['psnr_ours']-sc['psnr_lin']:+.2f} | "
              f"ssim {sc['ssim_ours']:.3f}/{sc['ssim_lin']:.3f}", flush=True)
    if not a.write:
        return
    meta = []
    for cid in a.picks.split(","):
        r, d, sc = next(x for x in rows if x[0]["case_id"] == cid)
        meta.append(export(cid.lower(), r, d, sc)); print("exported", cid, meta[-1]["shape_zyx"])
    json.dump(meta, open(os.path.join(SITE, "assets", "data", "cases.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
