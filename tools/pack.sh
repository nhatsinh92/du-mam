#!/bin/sh
# đóng gói bản web tĩnh: dist/dumam-web.zip
tools_dir="$(dirname "$0")"; "$tools_dir/stamp.sh"; cd "$(dirname "$0")/.." && mkdir -p dist && rm -f dist/dumam-web.zip && python3 - <<'P'
import zipfile,os
z=zipfile.ZipFile('dist/dumam-web.zip','w',zipfile.ZIP_DEFLATED)
for f in ['index.html','manifest.webmanifest','sw.js']: z.write(f)
for r in ('src','assets'):
    for d,_,fs in os.walk(r):
        for f in sorted(fs):
            if f!='zz_test.js': z.write(os.path.join(d,f))
z.close(); print('dist/dumam-web.zip',os.path.getsize('dist/dumam-web.zip')//1024,'KB')
P
