# Project website

Static website for the *Generative Slice Reconstruction for Accelerated, Patient-Centred MRI*
programme (ICSPIS, EUVIP, residual diffusion, IR3C, ISBI, review). Plain HTML/CSS/JS, no build
step, deployed to GitHub Pages by `.github/workflows/pages.yml`, which publishes `website/site/`.

```
site/                    <- what GitHub Pages serves
  index.html             global summary (hero, journey, findings, 3-D explorer, outputs, team)
  explore.html           full-page interactive scan explorer
  progress.html          status board + filterable timeline
  projects/*.html        one page per study: icspis, euvip, residual, ir3c, isbi, review
  assets/js/site.js      nav/footer, MRI viewer, charts, and the SITE config (edit this!)
  assets/css/site.css    theme (GITEX poster palette: ivory, charcoal, brass, terracotta)
  assets/data/           cases.json (viewer cases), ir3c.json (tables parsed from the paper)
  assets/vol/<case>/     gt / linear / ours volumes, uint8 [z,y,x] RAS, gzipped
  assets/img/            WebP figures
scripts/                 how the assets were made (run with ~/miniforge3/envs/xdiff/bin/python)
```

## Common edits

* **Paper links, venues, statuses, team:** the `SITE` object at the top of `site/assets/js/site.js`.
  `reviewPaper` is empty until the review paper is public; the "Read the paper" button stays
  hidden until it is set.
* **Text on a study page:** edit `site/projects/<study>.html` directly.
* **Timeline entries:** the `TL` array in `site/progress.html`.

## Regenerating assets (local machine only; sources are read-only)

```sh
PY=~/miniforge3/envs/xdiff/bin/python
$PY scripts/export_volumes.py                 # score all review cases (no writing)
$PY scripts/export_volumes.py --write --picks BRATS_CASE_06,BRATS_CASE_01,BRATS_CASE_09,KNEE_CASE_04,KNEE_CASE_07,IXI_CASE_05,IXI_CASE_08
$PY scripts/prep_assets.py                    # poster panels, paper figures, logos, fonts -> WebP
$PY scripts/extract_tables.py                 # IR3C_BSPC/tables -> assets/data/ir3c.json
python3 scripts/check_links.py                # every local link/asset resolves
scripts/shot.sh index.html home               # headless screenshot -> shots/
```

## Previewing locally

`cd site && python3 -m http.server 8000`, then open http://localhost:8000. (Opening the files
directly with `file://` does not load the data in most browsers.)

## Notes

* Numbers come from the current manuscripts: IR3C from `IR3C_BSPC/tables` (after the
  2026-12-14 re-selection on 122 validation volumes), ISBI from `ISBI_paper/tab_headline.tex`,
  EUVIP from the camera-ready text, ICSPIS from Table I of the corrected paper, review from its
  public website.
* Viewer volumes come from the 2026-11-25/26 radiologist-review export, which used the
  matched-budget IR3C checkpoints. They illustrate the method and are not the paper's test numbers.
* The `cn*` knee images are from the follow-up strided ControlNet run (1 in 4 kept,
  best-scoring slices), not the single-anchor EUVIP setting, and the page says so.
