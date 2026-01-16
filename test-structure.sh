#!/bin/bash

echo "=== TanStack DB 文檔結構驗證 ==="
echo ""

# 檢查文件夾結構
echo "1. 檢查文件夾結構..."
for dir in getting-started guides collections frameworks reference; do
  if [ -d "src/content/docs/$dir" ]; then
    count=$(ls -1 "src/content/docs/$dir"/*.mdx 2>/dev/null | wc -l)
    echo "  ✓ $dir/ ($count 個文件)"
  else
    echo "  ✗ $dir/ (不存在)"
  fi
done

echo ""
echo "2. 測試主要頁面..."

# 測試首頁
if curl -s http://localhost:4321/ | grep -q "TanStack DB 文檔"; then
  echo "  ✓ 首頁 (/)"
else
  echo "  ✗ 首頁 (/)"
fi

# 測試概觀頁面
if curl -s http://localhost:4321/getting-started/overview/ | grep -q "概觀"; then
  echo "  ✓ 概觀頁面 (/getting-started/overview/)"
else
  echo "  ✗ 概觀頁面 (/getting-started/overview/)"
fi

# 測試快速開始頁面
if curl -s http://localhost:4321/getting-started/quick-start/ | grep -q "快速開始"; then
  echo "  ✓ 快速開始 (/getting-started/quick-start/)"
else
  echo "  ✗ 快速開始 (/getting-started/quick-start/)"
fi

# 測試指南頁面
if curl -s http://localhost:4321/guides/live-queries/ | grep -q "Live Queries"; then
  echo "  ✓ Live Queries (/guides/live-queries/)"
else
  echo "  ✗ Live Queries (/guides/live-queries/)"
fi

# 測試框架頁面
if curl -s http://localhost:4321/frameworks/react/ | grep -q "React 整合"; then
  echo "  ✓ React 框架頁面 (/frameworks/react/)"
else
  echo "  ✗ React 框架頁面 (/frameworks/react/)"
fi

echo ""
echo "3. 檢查側邊欄導航..."
sidebar_items=(
  "開始使用"
  "概觀"
  "快速開始"
  "安裝"
  "指南"
  "Collections"
  "框架整合"
  "API 參考"
)

homepage=$(curl -s http://localhost:4321/)
for item in "${sidebar_items[@]}"; do
  if echo "$homepage" | grep -q "$item"; then
    echo "  ✓ $item"
  else
    echo "  ? $item (可能需要手動檢查)"
  fi
done

echo ""
echo "=== 驗證完成 ==="
