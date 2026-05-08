# YFI Free Scripts

Free Adobe ExtendScript (.jsx) utilities — 44 time-savers for Photoshop,
Illustrator, InDesign, and After Effects. MIT licensed, commercial use OK.

> 日本語版: **[YFI-Free-Scripts-jp](https://github.com/YFIGlobal/YFI-Free-Scripts-jp)**

---

## Download

<p>
  <a href="https://github.com/YFIGlobal/YFI-Free-Scripts/archive/refs/heads/main.zip">
    <img src="https://img.shields.io/badge/Download-ZIP_(44_scripts)-2ea44f?style=for-the-badge&logo=adobe" alt="Download ZIP" />
  </a>
  <a href="https://github.com/YFIGlobal/YFI-Free-Scripts/releases/latest">
    <img src="https://img.shields.io/badge/Latest_Release-blue?style=for-the-badge&logo=github" alt="Latest Release" />
  </a>
</p>

Need just one script? Click the filename in the tables below, then hit the **Download raw file** button (⬇).

---

## How to use

**Photoshop / Illustrator / InDesign**: File → Scripts → Browse... and pick the `.jsx` file.

**After Effects**: drop the `.jsx` into `Adobe After Effects/Scripts/ScriptUI Panels/`, or run via File → Scripts → Run Script File...

To pin a script to the menu permanently, drop it into the host app's `Presets/Scripts` folder and restart.

---

## Photoshop (16)

| # | File | What it does |
|---|---|---|
| 01 | [save_all_documents.jsx](photoshop/01_save_all_documents.jsx) | Save every open document at once |
| 02 | [save_with_date.jsx](photoshop/02_save_with_date.jsx) | Save the active doc with a `YYYYMMDD-HHMM` suffix |
| 03 | [batch_export_web_jpg.jsx](photoshop/03_batch_export_web_jpg.jsx) | Convert a folder of images to web-optimized JPG |
| 04 | [export_retina.jsx](photoshop/04_export_retina.jsx) | Export `@2x` and `@1x` from the active document |
| 05 | [delete_empty_layers.jsx](photoshop/05_delete_empty_layers.jsx) | Remove empty layers from the active document |
| 06 | [delete_hidden_layers.jsx](photoshop/06_delete_hidden_layers.jsx) | Remove hidden layers from the active document |
| 07 | [rename_layers_sequential.jsx](photoshop/07_rename_layers_sequential.jsx) | Rename layers as `base_001`, `base_002`, ... |
| 08 | [group_same_name_layers.jsx](photoshop/08_group_same_name_layers.jsx) | Group layers that share a name |
| 09 | [colorize_layers_by_kind.jsx](photoshop/09_colorize_layers_by_kind.jsx) | Color-tag layers by kind (text/smart/normal) |
| 10 | [batch_rasterize_smart_objects.jsx](photoshop/10_batch_rasterize_smart_objects.jsx) | Rasterize all smart objects in every PSD in a folder |
| 11 | [batch_resize_long_edge.jsx](photoshop/11_batch_resize_long_edge.jsx) | Resize a folder of images by long edge |
| 12 | [batch_cmyk_to_rgb.jsx](photoshop/12_batch_cmyk_to_rgb.jsx) | Convert CMYK images in a folder to sRGB |
| 13 | [batch_change_resolution.jsx](photoshop/13_batch_change_resolution.jsx) | Change dpi for a folder of images |
| 14 | [batch_watermark.jsx](photoshop/14_batch_watermark.jsx) | Add a text watermark to a folder of images |
| 15 | [batch_trim_transparent.jsx](photoshop/15_batch_trim_transparent.jsx) | Trim transparent edges in a folder |
| 16 | [batch_square_canvas.jsx](photoshop/16_batch_square_canvas.jsx) | Expand canvas to a square in a folder |

## Illustrator (14)

| # | File | What it does |
|---|---|---|
| 17 | [cleanup_unused.jsx](illustrator/17_cleanup_unused.jsx) | Remove unused swatches, brushes, and symbols |
| 18 | [random_position.jsx](illustrator/18_random_position.jsx) | Scatter selection randomly inside the active artboard |
| 19 | [generate_grid.jsx](illustrator/19_generate_grid.jsx) | Draw a column/row grid on a new layer |
| 20 | [remove_duplicates.jsx](illustrator/20_remove_duplicates.jsx) | Detect and delete identical-position duplicates |
| 21 | [rename_artboards.jsx](illustrator/21_rename_artboards.jsx) | Rename all artboards with a base + zero-padded index |
| 22 | [find_missing_fonts.jsx](illustrator/22_find_missing_fonts.jsx) | Pre-flight: list fonts used but not installed |
| 23 | [resize_artboards_to_content.jsx](illustrator/23_resize_artboards_to_content.jsx) | Resize every artboard to fit the artwork on it |
| 24 | [batch_export_ai_to_pdf.jsx](illustrator/24_batch_export_ai_to_pdf.jsx) | Convert a folder of `.ai` files to multi-page PDFs |
| 25 | [batch_export_ai_to_png.jsx](illustrator/25_batch_export_ai_to_png.jsx) | Convert a folder of `.ai` files to per-artboard PNGs |
| 26 | [extract_text_to_file.jsx](illustrator/26_extract_text_to_file.jsx) | Save all document text to a `.txt` file |
| 27 | [text_case_change.jsx](illustrator/27_text_case_change.jsx) | Convert selected text to upper / lower / title case |
| 28 | [distribute_in_circle.jsx](illustrator/28_distribute_in_circle.jsx) | Arrange selected objects evenly around a circle |
| 29 | [add_artboard_numbers.jsx](illustrator/29_add_artboard_numbers.jsx) | Add `01`, `02`, ... labels to every artboard |
| 30 | [rgb_to_cmyk_per_object.jsx](illustrator/30_rgb_to_cmyk_per_object.jsx) | Convert all RGB fills/strokes to CMYK |

## InDesign (6)

| # | File | What it does |
|---|---|---|
| 31 | [export_pages_pdf.jsx](indesign/31_export_pages_pdf.jsx) | Export every page as its own PDF |
| 32 | [split_spreads.jsx](indesign/32_split_spreads.jsx) | Convert spreads into single pages |
| 33 | [delete_empty_frames.jsx](indesign/33_delete_empty_frames.jsx) | Delete empty text frames |
| 34 | [list_broken_links.jsx](indesign/34_list_broken_links.jsx) | Report broken or modified linked images |
| 35 | [cards_from_csv.jsx](indesign/35_cards_from_csv.jsx) | Generate one page per CSV row |
| 36 | [set_bleed_marks.jsx](indesign/36_set_bleed_marks.jsx) | Set 3 mm bleed and enable PDF crop marks |

## After Effects (5)

| # | File | What it does |
|---|---|---|
| 37 | [rename_layers_ae.jsx](aftereffects/37_rename_layers_ae.jsx) | Rename every layer in the active comp sequentially |
| 38 | [distribute_keyframes.jsx](aftereffects/38_distribute_keyframes.jsx) | Distribute selected keyframes evenly in time |
| 39 | [random_time_offset.jsx](aftereffects/39_random_time_offset.jsx) | Offset selected layers' start time randomly |
| 40 | [queue_all_comps.jsx](aftereffects/40_queue_all_comps.jsx) | Add every comp in the project to the render queue |
| 41 | [parent_to_null.jsx](aftereffects/41_parent_to_null.jsx) | Create a null and parent the selection to it |

## Common (3)

| # | File | What it does |
|---|---|---|
| 42 | [work_timer.jsx](common/42_work_timer.jsx) | Toggle START/STOP and log to a CSV in Documents |
| 43 | [auto_backup.jsx](common/43_auto_backup.jsx) | Save a timestamped backup PSD to a `backups` subfolder |
| 44 | [sanitize_filename.jsx](common/44_sanitize_filename.jsx) | Replace non-ASCII / unsafe chars in filenames in a folder |

---

MIT License · YFI-Global · Issues and feature requests welcome.
