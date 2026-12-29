#!/bin/sh
# gắn ?v=<mã nội dung> vào mọi script/css trong index.html để máy người chơi không lẫn tệp cũ với tệp mới. Chạy trước khi commit.
cd "$(dirname "$0")/.." && V=$(cat $(find src -name '*.js' -o -name '*.css' | grep -v zz_test | sort) | sha1sum | cut -c1-8) && sed -i -E "s#(src|href)=\"(src/[^\"?]+\.(js|css))(\?v=[0-9a-f]+)?\"#\1=\"\2?v=$V\"#g" index.html && echo "v=$V"
