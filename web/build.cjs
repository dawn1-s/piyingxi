// Run with Node from the project root after editing a module or the loading screen.
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),write=(f,t)=>fs.writeFileSync(path.join(root,f),t);
const code=JSON.parse(read('web/modules.json')).map(f=>'\n// '+f+'\n'+read(f).replace(/[ \t]+$/gm,'')+'\n;').join('\n');
write('web/runtime.js',"'use strict';\nwindow.startCourtyard=function(){\n"+code+"\n};\n");
write('game.html',read('game.html').replace(/<style>[\s\S]*?<\/section>/,()=>read('web/loading.html').trim()).replace(/<script>[\s\S]*?<\/script>/,()=>'<script>\n'+read('web/boot.js')+'\n</script>'));
