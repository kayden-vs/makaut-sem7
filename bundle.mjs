// Run "node bundle.mjs" from this directory to refresh the single-file guide.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
const read=path=>readFileSync(path,'utf8')
const base64=path=>readFileSync(path).toString('base64')
const svg=path=>'data:image/svg+xml;base64,'+base64(path)
const files={}
for(const name of ['ml','bc','ss','pm']){
  const path='art/'+name+'.svg'
  files[path]=svg(path)
}
const media={}
for(const folder of ['syllabus','research']){
  for(const file of readdirSync(folder)){
    if(!file.endsWith('.png')&&!file.endsWith('.md'))continue
    const path=folder+'/'+file
    media[encodeURI(path)]=[file.endsWith('.png')?'image/png':'text/plain;charset=utf-8',base64(path)]
  }
}
const init=`<script>
window.localFiles=${JSON.stringify(files)}
for(const [path,[type,data]] of Object.entries(${JSON.stringify(media)})){
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
  window.localFiles[path]=URL.createObjectURL(new Blob([bytes],{type}))
}
</script>`
const css=read('style.css').replace(/url\((fonts\/[^)]+)\)/g,(_,path)=>'url(data:font/woff2;base64,'+base64(path)+')')
const licenses=['dm-sans','fraunces'].map(name=>read('fonts/'+name+'-LICENSE.txt')).join('\n')
const html=read('index.html')
 .replace(/<link href="style.css" rel="stylesheet">/,()=>'<style>'+css+'</style>\n<!--\n'+licenses+'\n-->')
 .replaceAll('art/book.svg',svg('art/book.svg'))
 .replace('art/desk.svg',svg('art/desk.svg'))
 .replace(/<script src="([^"]+)"><\/script>/g,(_,path)=>'<script>\n'+read(path).replace(/<\/script/gi,'<\\/script')+'\n</script>')
 .replace('<body>',()=>'<body>'+init)
writeFileSync('Studyroom.html',html)

