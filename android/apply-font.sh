#!/bin/bash
# Re-apply the bundled bold Arabic font to a www payload. Idempotent.
set -e
W="${1:?path to www}"
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE/fonts/NotoNaskhArabic-Bold.ttf"
mkdir -p "$W/assets/fonts"
[ -f "$SRC" ] || { echo "font file missing at $SRC"; exit 1; }
cp "$SRC" "$W/assets/fonts/NotoNaskhArabic-Bold.ttf"
if grep -q "RaidaNaskhBold" "$W/assets/css/app.css"; then
  echo "font css already present"
else
cat >> "$W/assets/css/app.css" <<'CSS'

/* ---------- Arabic type: heavier, wider, larger ----------
   The file is Noto Naskh Arabic Bold; it is registered as the 400 face so the
   bold cut is used for every Arabic glyph, while Latin text (French subject,
   numbers, chrome) keeps its own font and weight. Arabic only: unicode-range. */
@font-face{
  font-family:'RaidaNaskhBold';
  src:url('../fonts/NotoNaskhArabic-Bold.ttf') format('truetype');
  font-weight:400 900;
  font-display:swap;
  unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200D,U+061F,U+060C;
}
body{font-family:'RaidaNaskhBold',"Noto Naskh Arabic","Segoe UI",Tahoma,"Traditional Arabic",Arial,sans-serif}
.q-prompt[dir="rtl"]{font-size:1.16rem;line-height:1.9}
.row[dir="rtl"] .lbl{font-size:1.08rem;line-height:1.8}
CSS
  echo "font css appended"
fi
