const fs = require('fs')
const {execFileSync} = require('child_process')
const rows = fs.readFileSync('topics.md','utf8').split('\n').filter(row=>/^\d\d\|/.test(row))
const pairs = [[31,30],[32,33],[34,35],[36,37],[0,38],[39,40],[31,45],[30,46],[47,48],[49,47],[41,42],[43,41],[4,0],[2,50],[51,52]]
const wrong = ['Milk Coffee','Cat Dog','Flower Grass','Car Bus','Juice Tea','Bird Frog','Bee Ladybug','Pen Paper','House Library','Team Friends','Tea Juice','Lion Tiger','Mind Hand','Music Radio','Wake Read']
const other = 'Sorry Pen Window Snow Tea Jump Warm Cold Small Big Yesterday Night Wait Start Leave'.split(' ')
const titles = ['Guess the ASL sign!', 'What does it mean?', 'Which one is']
const colors = ['#FFD348','#68E3BB','#FF927B']
const cta = 'Try Curify’s ASL Video Translator → https://www.curify-ai.com/tools/asl-video-translator'
let html = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Curify ASL · 45</title><style>body{margin:4%;background:#faf7ef;color:#11264a;font:17px system-ui}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:22px}img{width:100%;border-radius:14px}summary{cursor:pointer;padding:10px 0}article{overflow-wrap:anywhere}a{color:inherit}</style><h1>Curify · ASL 图卡评审</h1>插画待语言复核 · 点击图片查看大图，展开查看拟定答案与配文。 <a href="#A">单词</a> / <a href="#B">动作</a> / <a href="#C">对照</a>'
for (const [k,series] of ['A','B','C'].entries()){
 const name = ['单词三选一','箭头猜动作','两图找区别'][k]
 let doc = '# '+name+' · 15 张待审稿\n\n'+['替换单人手型、目标词和两个干扰词。检查三项是否互斥。','替换动作图和二选一选项。核对起终点、轨迹及重复次数。','替换两张对照图与标题目标。核对左右顺序、手型和接触点。'][k]+' 底色 '+colors[k]+'，1080 × 1350。所有答案均为创作意图，需 ASL 复核后发布。\n'
 html+='<h2 id="'+series+'">'+series+' · '+name+'</h2><section>'
 rows.forEach((row,i)=>{
 const fields = row.split('|')
 const [term,example] = fields[k+1].split(' · ')
 const [answer,contrast] = term.split(' / ')
 const id = series+fields[0]
 const pos = k===0?(i+1)%3:(i+k-1)%2
 const options = k===0?wrong[i].split(' '):k===1?[other[i]]:[contrast]
 options.splice(pos,0,answer)
 const ids = k===2?pairs[i].slice():[i+15*k]
 if(k===2 && pos) ids.reverse()
 const title = k===2?titles[k]+' '+answer.toUpperCase()+'?':titles[k]
 const path = series+'/'+id+'.jpg'
 const args = ['-size','1080x1350','xc:'+colors[k],'-gravity','center','-font','Arial-Rounded-MT-Bold','-fill','#102040']
 function label(value,size,x,y){
 args.push('-pointsize',String(size),'-annotate',(x>=0?'+':'')+x+(y>=0?'+':'')+y,value)
 }
 label('Curify',48,0,-607)
 label(title,Math.min(94,Math.floor(1700/title.length)),0,-489)
 ids.forEach((n,j)=>{
 const size = k===2?504:780
 args.push('(', 'art/'+n+'.png','-resize',size+'x'+size+'!',')','-geometry',k===2?(j?'+262-20':'-262-20'):'+0-33','-composite')
 })
 const width = 1020/options.length
 options.forEach((opt,j)=>{
 const x=30+width*(j+0.5)
 args.push('-fill','#fff9e9','-draw','roundrectangle '+(x-width/2+8)+',1058 '+(x+width/2-8)+',1192 45,45','-fill','#102040')
 label('ABC'[j]+(k===2?'':'  '+opt),k===2?70:Math.min(58,Math.floor((width-40)*1.65/(opt.length+3))),x-540,450)
 })
 label('Try Curify’s ASL Video Translator',51,0,592)
 execFileSync('magick',[...args,'-quality','91',path])
 const review = ({A01:"W 手型与下巴接触点",A04:"飞机手型",A09:"双掌朝向",A13:"胸前手型",B01:"离开下巴的方向",C05:"W 手型",C09:"动作次数",C10:"双手接触",C12:"P 手型",C13:"W 手型",C15:"教师需展示完整两段动作"})[id] || ""
 const note = review ? "重点复核 · "+review : ""
 const caption=title+' Pick '+(k===0?'A, B or C.':'A or B.')+'\n\nAnswer: '+'ABC'[pos]+' — '+answer+'. '+(k===2?'The other option is '+contrast+'.':'“'+example+'”')+'\n\n'+cta
 doc+='\n## ['+id+' · '+term+']('+id+'.jpg)\n\n'+(k===2?'观察点：'+example+'\n\n':'')+note+"\n\n"+caption+"\n"
 html+='<article><a href="'+path+'"><img loading="lazy" src="'+path+'" alt="'+id+'"></a><details><summary>'+id+" "+note+' · 答案与配文</summary>'+caption.replaceAll('\n','<br>')+'</details></article>'
 })
 fs.writeFileSync(series+'/README.md',doc)
 html+='</section>'
}
fs.writeFileSync('index.html',html)
