"""Copy + compress the images and fonts the website uses into site/assets/ (read-only sources).

  ~/miniforge3/envs/xdiff/bin/python scripts/prep_assets.py
"""
import glob, os, shutil, subprocess, tempfile
from PIL import Image

X = "/home/aleena/xdiffusion"
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "assets")
IMG = os.path.join(SITE, "img")
os.makedirs(IMG, exist_ok=True)


def save(src, name, max_w=1100, q=84):
    im = Image.open(src)
    im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(os.path.join(IMG, name + ".webp"), "WEBP", quality=q, method=6)


def pdf(src, name, dpi=220, max_w=1800):
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(["pdftoppm", "-png", "-r", str(dpi), "-singlefile", src, f"{t}/x"], check=True,
                       stderr=subprocess.DEVNULL)
        save(f"{t}/x.png", name, max_w=max_w, q=88)


# 1. GITEX poster panels (already curated, best-scoring held-out cases)
skip = ("seg_full_img", "seg_lin_img", "seg_ir3c_img", "qr", "uspn_logo_src", "ud_logo")
for f in sorted(glob.glob(f"{X}/GITEX_poster/img/*.png")):
    n = os.path.basename(f)[:-4]
    if n in skip:
        continue
    save(f, n, max_w=1400 if n.startswith("cube") else 900)

# 2. logos
save(f"{X}/GITEX_poster/img/ud_logo_transparent.png", "logo_ud", 600)
save(f"{X}/GITEX_poster/img/uspn_logo_transparent.png", "logo_uspn", 600)
save(f"{X}/ICSPIS-conference-sparse-slice-simulation/figures/American-University-of-Sharjah-Logo-02.png", "logo_aus", 600)

# 3. paper figures
pdf(f"{X}/IR3C_BSPC/figs/fig_architecture3d.pdf", "ir3c_architecture")
save(f"{X}/IR3C_BSPC/figs/fig7_qualitative.png", "ir3c_qualitative", 1800)
save(f"{X}/IR3C_BSPC/figs/fig9_cubes.png", "ir3c_cubes", 1400)
save(f"{X}/IR3C_BSPC/figs/fig11_seg.png", "ir3c_seg", 1800)
pdf(f"{X}/for_ISBI/ISBI_paper/figures/fig_method.pdf", "isbi_method")
pdf(f"{X}/for_ISBI/ISBI_paper/figures/fig_qualitative.pdf", "isbi_qualitative")
for c in ("2023", "2021"):
    for m in ("quadratic", "bspline", "sincfft"):
        save(f"{X}/ICSPIS-conference-sparse-slice-simulation/figures/brats{c}_125_{m}.png", f"icspis_{c}_{m}", 1400)
save(f"{X}/camera_ready/figures/NEW_cn_propagation_run2_incore_3col.png", "euvip_propagation", 1400)

# 4. fonts (vendored for the poster; Google Fonts is fine on the web but vendoring keeps it offline-safe)
for f in ("fraunces-latin.woff2", "inter-latin.woff2"):
    shutil.copy(f"{X}/GITEX_poster/fonts/{f}", os.path.join(SITE, "fonts", f))
print(len(os.listdir(IMG)), "images")
