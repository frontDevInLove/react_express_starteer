#!/usr/bin/env bash
set -euo pipefail

# --- Проверка 1 ---
# Смотрим: изменялся ли client/package.json (попал ли он в staged area для коммита).
if git diff --cached --name-only -- client/package.json | grep -q "client/package.json"; then
  # Если package.json изменён, проверяем, что вместе с ним изменился и client/package-lock.json.
  if ! git diff --cached --name-only -- client/package-lock.json | grep -q "client/package-lock.json"; then
    echo "❌ Найдены изменения в client/package.json, но client/package-lock.json не обновлён."
    echo "👉 Исправь: cd client && npm install --package-lock-only"
    echo "   Затем добавь lock в коммит: git add client/package-lock.json и попробуй снова."
    exit 1
  fi
fi

# --- Проверка 2 (опциональная) ---
# Если изменился lock, но package.json НЕ менялся — предупреждаем.
# Такое бывает редко (например, при пересборке зависимостей), поэтому выводим предупреждение.
if git diff --cached --name-only -- client/package-lock.json | grep -q "client/package-lock.json"; then
  if ! git diff --cached --name-only -- client/package.json | grep -q "client/package.json"; then
    echo "⚠️  Изменился client/package-lock.json, но client/package.json не трогали."
    echo "   Обычно lock меняется вместе с package.json."
    echo "   Если это сделано специально (например, пересобрали зависимости), можно обойти проверку: git commit --no-verify."
  fi
fi

# --- Проверка 3 ---
# Проверяем, что lock и package.json синхронизированы.
# Для этого пробуем сделать 'npm ci --dry-run' (быстрая проверка без скачивания пакетов).
( cd client && npm ci --dry-run --prefer-offline --no-audit --no-fund >/dev/null ) || {
  echo "❌ Проверка npm ci --dry-run провалилась: lock не соответствует package.json."
  echo "👉 Исправь: cd client && npm install --package-lock-only"
  exit 1
}

# --- Итог ---
echo "✅ Проверка client/package-lock.json прошла успешно."
