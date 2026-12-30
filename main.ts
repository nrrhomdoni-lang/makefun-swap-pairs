const L=require('fs').readFileSync(0,'utf8').split('\n');if(L[L.length-1]==='')L.pop(); process.stdout.write(L.map(l=>l.replace(/(.)(.)/gu,'$2$1')).join('\n')+'\n');
