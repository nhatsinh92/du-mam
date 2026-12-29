#!/bin/bash
cd "$(dirname "$0")/.."; for m in "$@"; do node -e "
const {play,maps}=require('./tools/run.js');for(const n of [1,2,4]){const t=Date.now();let o=[];for(const s of [1,2,3]){const G=play(maps['$m'],n,'gioi',s),S=G.S;o.push(S.score+'đ '+S.served+'món '+S.left+'bỏ')}console.log('$m n='+n,o.join(' | '),(Date.now()-t)+'ms')}"; done
