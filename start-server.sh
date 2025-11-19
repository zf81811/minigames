#!/bin/bash
# 华容道游戏 - 本地服务器启动脚本

echo "🧩 华容道游戏 - 启动本地服务器..."
echo ""

# 检查 Python 版本
if command -v python3 &> /dev/null; then
    echo "✅ 使用 Python 3 启动服务器"
    echo "🌐 访问地址: http://localhost:8000"
    echo "⏹️  按 Ctrl+C 停止服务器"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ 使用 Python 2 启动服务器"
    echo "🌐 访问地址: http://localhost:8000"
    echo "⏹️  按 Ctrl+C 停止服务器"
    echo ""
    python -m SimpleHTTPServer 8000
else
    echo "❌ 未找到 Python"
    echo "💡 请安装 Python 或直接用浏览器打开 index.html"
    exit 1
fi

