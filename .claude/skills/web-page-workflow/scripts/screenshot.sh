#!/usr/bin/env bash
# Usage: screenshot.sh <html-abs-path> <out-png-abs-path> [width=1440] [height=2600]
# Edge headless ile sayfa ekran görüntüsü (ek kurulum gerekmez).
# Tema: Edge varsayılanına göre (genelde koyu). Light tema görüntüsü için sayfadaki
# tema düğmesi elle değiştirilmeli; geçici kopya yöntemi güvenilir çalışmadı.
set -e
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
[ -x "$EDGE" ] || EDGE="/c/Program Files/Microsoft/Edge/Application/msedge.exe"
SRC="$1"; OUT="$2"; W="${3:-1440}"; H="${4:-2600}"
[ -f "$SRC" ] || { echo "Dosya yok: $SRC"; exit 1; }
rm -f "$OUT"
"$EDGE" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=4000 \
  --window-size=$W,$H --screenshot="$(cygpath -m "$OUT")" "file:///$(cygpath -m "$SRC")" \
  </dev/null >/dev/null 2>&1 || true
# Edge arka planda çalışabilir: dosya oluşana kadar bekle (en fazla 60 sn)
for i in $(seq 1 60); do [ -s "$OUT" ] && break; sleep 1; done
[ -s "$OUT" ] || { echo "Ekran görüntüsü oluşmadı: $OUT"; exit 1; }
sleep 1; ls -la "$OUT"
