const [home,start,privacy]=process.argv.slice(2)
const labels={
uk:['Політика|конфіденційності','Вибір|конфіденційності'],
en:['Privacy|Policy','Privacy|Choices'],
de:['Datenschutz|erklärung','Datenschutz|optionen'],
fr:['Politique de|confidentialité','Choix de|confidentialité'],
it:['Informativa|sulla privacy','Scelte sulla|privacy'],
pl:['Polityka|prywatności','Wybory|prywatności']}
const dir='public/social'
async function main(){
 const { default: sharp } = await import('sharp')
 const { mkdir, readFile } = await import('node:fs/promises')
 const { join } = await import('node:path')
 const messages = {}
 for (const locale of Object.keys(labels)) {
   const file = join(__dirname, '..', 'messages', locale + '.json')
   messages[locale] = JSON.parse(await readFile(file, 'utf8'))
 }
 async function text(str,size,color){
   return sharp({text:{text:'<span foreground="'+color+'">'+str+'</span>',font:'Arial Bold '+size,rgba:true}}).png().toBuffer({resolveWithObject:true})
 }
 await mkdir(dir,{recursive:true})
 const mark=await sharp('public/header-progo.jpg').extract({left:128,top:356,width:250,height:248}).resize(72).png().toBuffer()
 const name=await sharp('public/header-progo.jpg').extract({left:415,top:385,width:501,height:149}).resize(151).png().toBuffer()
 const domain=await text('progo.one',25,'#06477c')
 for(const [kind,path] of Object.entries({home,start,privacy,'privacy-choices':privacy})){
 const bg=await sharp(path).resize(1200,630).png().toBuffer()
 for(const [l,legal] of Object.entries(labels)){
 const {meta,cta}=messages[l]
 let lines=kind==='home'?meta.ogTitle.split(/(?<=\.) /):kind==='start'?[cta.title,cta.line]:legal[Number(kind==='privacy-choices')].split('|')
 if(l==='de'&&kind.startsWith('privacy'))lines[0]+='-'
 if(kind==='start' && l==='en')lines[1]='Your first month\nis free.'
 const parts=[]
 for(const [i,line] of lines.entries()){
 let row=''
 for(const w of line.split(' ')){
 if(w.includes('\n')){const [a,b]=w.split('\n');parts.push([row+' '+a,i]);row=b;continue}
 const next=row?row+' '+w:w
 if(row&&(await text(next,51,'#062d52')).info.width>460){parts.push([row,i]);row=w}else row=next
 }
 parts.push([row,i])
 }
 const max=Math.max(...(await Promise.all(parts.map(([v])=>text(v,60,'#062d52')))).map(t=>t.info.width))
 const size=Math.min(65,Math.floor(60*422/max))
 const items=[{input:mark,top:65,left:56,blend:'multiply'},{input:name,top:79,left:136,blend:'multiply'},{input:domain.data,left:58,top:539}]
 let y=Math.round(320-(parts.length-1)*size*.56-size*.4)
 for(const [v,i]of parts){
 const t=await text(v,size,i?'#006fc8':'#062d52')
 if(t.info.width>465||y+t.info.height>495)throw Error(l+kind+v)
 items.push({input:t.data,left:57,top:y});y+=Math.round(size*1.12)
 }
 await sharp(bg).composite(items).jpeg({quality:92,chromaSubsampling:'4:4:4'}).toFile(dir+'/'+l+'-'+kind+'.jpg')
 console.log(l,kind,size,parts.map(a=>a[0]).join('/'))
 }
 }
}
main()
