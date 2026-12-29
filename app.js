'use strict'
const $=s=>document.querySelector(s), main=$('#main'), db=window.guide, ids=['ml','bc','pm','ss']
const meta={
 ml:['Machine Learning','PECICB702A','7554','Machine Learning','004944','004959'],
 bc:['Blockchain and Cryptocurrency','PECICB701A','7804','Blockchain','005107','005120'],
 pm:['Project Management and Entrepreneurship','HSMC 701','7559','Project Management','005201','005218'],
 ss:['Soft Skill & Interpersonal Communication','OECICB701A','7839','Soft Skills','005247','005254']
}
const paths={
 home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 questions:'M5 6a3 3 0 0 1 3-3h11v18H8a3 3 0 0 1-3-3zM5 18a3 3 0 0 1 3-3h11M9.5 8a2.2 2.2 0 1 1 3 2v.5M12.5 12.7h.01',
 cards:'M2 7l1-3 15-2 .5 2M4 11l1 10 17-2-1-12L4 9zm6 1 6-.8m-6 4 4-.5',
 saved:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
 moon:'M20.9 14.5a9.4 9.4 0 1 1-11.5-11.5 8.6 8.6 0 0 0 11.5 11.5Z',
 sun:'M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',up:'M5 19 19 5M7 5h12v12',
 plan:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M8 3v4m8-4v4m-8 7h.1m4 0h.1m4 0h.1m-8 3h.1m4 0h.1',
 tick:'m4 12 5 5L20 6', next:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
 stack:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 book:'M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3m-12-4h12v8H6zm11-2h1',
 shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 check:'M21 12a9 9 0 1 1-9-9q3 0 5 1M8 11l4 4 9-10'
}
const icon=(k,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
let local=true
function read(k,def){try{return JSON.parse(localStorage.getItem('sem7.'+k))??def}catch{return def}}
function write(k,value){try{localStorage.setItem('sem7.'+k,JSON.stringify(value))}catch{local=false}}
let state=read('progress',{done:{},saved:{},last:{}})
function persist(){write('progress',state);$('#local').innerHTML=local?icon('check',16)+' Progress saved in this browser':'Storage unavailable · session only'}
persist()
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function inline(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>')}
function rich(t){
 let lines=t.trim().split('\n'), html='',i=0
 while(i<lines.length){
  let line=lines[i].trim();i++
  if(!line)continue
  if(line.startsWith('```')){
   let rows=[]
   while(i<lines.length&&!lines[i].trim().startsWith('```'))rows.push(lines[i++])
   i++;html+='<pre>'+esc(rows.join('\n'))+'</pre>'
  }else if(line.startsWith('|')){
   let table='',cell='th'
   do{
    if(!/^\|[\s|:\-]+$/.test(line)){
     table+='<tr>'+line.replace(/^\||\|$/g,'').split('|').map(x=>'<'+cell+'>'+inline(x.trim())+'</'+cell+'>').join('')+'</tr>'
     cell='td'
    }
    if(!lines[i]?.trim().startsWith('|'))break
    line=lines[i++].trim()
   }while(line)
   html+='<div class="table"><table>'+table+'</table></div>'
  }else if(/^(- |\d+\. )/.test(line)){
   let tag=line.startsWith('-')?'ul':'ol',re=tag==='ul'?/^- /:/^\d+\. /
   html+='<'+tag+(tag==='ol'?' start="'+parseInt(line)+'"':'')+'>'
   do{
    html+='<li>'+inline(line.replace(re,''))+'</li>'
    if(!re.test(lines[i]?.trim()))break
    line=lines[i++].trim()
   }while(line)
   html+='</'+tag+'>'
  }else if(line.startsWith('### '))html+='<h3>'+inline(line.slice(4))+'</h3>'
  else if(line.startsWith('> '))html+='<blockquote>'+inline(line.slice(2))+'</blockquote>'
  else if(line.startsWith('= '))html+='<div class="formula">'+inline(line.slice(2))+'</div>'
  else{
   let p=[line]
   while(lines[i]?.trim()&&!/^(```|\||### |[-=>] |\d+\. )/.test(lines[i].trim()))p.push(lines[i++].trim())
   html+='<p>'+p.map(inline).join('<br>')+'</p>'
  }
 }
 return html
}
const items=[], lookup={}
for(const id of ids){
 db[id].units.forEach((u,i)=>{
  const n=i+1
  for(const type of ['lessons','exam','quiz'])u[type].forEach((row,j)=>{
   const key=[id,n,type,j].join('-')
   const [marks,title,body,basis]=type==='exam'?row:[type==='quiz'?1:0,...row]
   let a={key,id,n,j,type,marks,title,body,basis,u}
   a.url='#read/'+id+'/'+n+'/'+key
   a.text=[title,body,u.title,...meta[id].slice(0,2)].join(' ').toLowerCase()
   lookup[key]=a; items.push(a)
  })
 })
}
const total=ids.reduce((a,id)=>a+db[id].units.length,0),exams=items.filter(a=>a.type==='exam')
const done=(id,n)=>state.done[id+'-'+n], count=id=>db[id].units.filter((u,i)=>done(id,i+1)).length
const resume=id=>Number.isInteger(state.last[id])&&db[id].units[state.last[id]-1]?state.last[id]:1
const nav={home:'Overview',questions:'Question bank',cards:'Flashcards',saved:'Saved'}
function theme(){
 const dark=document.documentElement.dataset.dark==='yes'
 $('#theme').innerHTML=icon(dark?'sun':'moon',21)
 $('#theme').title='Use '+(dark?'light':'dark')+' mode'
}
theme()
$('#theme').onclick=()=>{let d=document.documentElement.dataset.dark!=='yes';document.documentElement.dataset.dark=d?'yes':'no';write('dark',d);theme()}
$('#search-open').innerHTML=icon('search',18)+'<span>Search notes</span><kbd>/</kbd>'
const fileLink=path=>window.localFiles?.[path]||path
function card(id){
 let [name,code]=meta[id],len=db[id].units.length,c=count(id)
 return `<a class="subject ${id}" href="#read/${id}/${resume(id)}"><div class="course"><span class="code">${code}</span><h3>${name}</h3></div>
 <img src="${fileLink('art/'+id+'.svg')}" alt="" class="subjectArt">
 <div class="progress"><span>${c} of ${len} units</span><progress value="${c}" max="${len}"></progress></div>
 <span class="go">${icon('right',21)}</span></a>`
}
function home(){
 return `<section class="hero"><div><div class="eyebrow"><span></span>MAKAUT <b>/</b> SEMESTER 7</div>
 <h1>Your study <span>desk<svg viewBox="0 0 120 14" aria-hidden="true"><path d="M2 10Q57 -3 118 6Q80 4 37 13" fill="none" stroke="#edaf3b" stroke-width="3.2" stroke-linecap="round"/></svg></span></h1>
 <div class="stats"><span>${icon('book')}4 subjects</span><i></i><span>${icon('stack')}${total} units</span><i></i><span>${icon('questions')}${exams.length} exam questions</span></div></div>
 <img src="art/desk.svg" alt="" class="heroArt"></section>
 <section><div class="between sectionhead"><h2>Subjects</h2><a href="#plan" class="button">${icon('plan',17)}Study plan</a></div>
 <div class="subjects">${ids.map(card).join('')}</div></section>`
}
const action=(act,text,style='',key='')=>`<button class="button ${style}" data-act="${act}" data-key="${key}">${text}</button>`
const saveBtn=key=>`<button class="iconbtn save" data-act="save" data-key="${key}" aria-pressed="${!!state.saved[key]}" title="${state.saved[key]?'Remove from saved':'Save for later'}" aria-label="Save for later">${icon('saved',20)}</button>`
function tabs(id,which){
 const [name,code,upid]=meta[id]
 return `<div class="subjectHead ${id}"><div class="crumb"><a href="#home">${icon('left',16)} Overview</a> / ${code} · UPID ${upid}</div>
 <h1>${name}</h1>
 <div class="tabs">${Object.entries({'read':'Study notes','revise':'Quick revision','questions':'Exam questions','analysis':'Paper analysis'}).map(([r,t])=>`<a class="${r===which?'active':''}" href="#${r}/${id}${r==='read'?'/'+resume(id):''}">${t}</a>`).join('')}</div></div>`
}
const strip=t=>t.replaceAll('**','').replaceAll('`','')
function itemRow(a){
 return `<div class="item" id="${a.key}"><details><summary>${icon('next',17)}${a.marks>1?'<span class="mark">'+a.marks+' marks</span>':''}<span>${esc(a.title)}</span></summary>
 <div class="answer prose">${a.basis?'<div class="basis">'+esc(a.basis)+'</div>':''}${rich(a.body)}<a class="link" href="#read/${a.id}/${a.n}">Read Unit ${a.n} ${icon('right',15)}</a></div></details>${saveBtn(a.key)}</div>`
}
const unitLink=(id,n)=>`<a class="unitLink" href="#read/${id}/${n}"><span>${done(id,n)?icon('tick',15):n}</span>${esc(db[id].units[n-1].title)} ${icon('next',16)}</a>`
const list=arr=>'<ul>'+arr.map(s=>'<li>'+inline(s)+'</li>').join('')+'</ul>'
function notes(id,n){
 const s=db[id],units=s.units,u=units[n-1]
 state.last[id]=n;persist()
 let links=units.map((a,i)=>`<a href="#read/${id}/${i+1}" class="${n===i+1?'on':''} ${done(id,i+1)?'done':''}"><span>${done(id,i+1)?icon('tick',14):i+1}</span>${esc(a.title)}</a>`).join('')
 return tabs(id,'read')+`<div class="reader ${id}"><aside><details id="unitmenu" ${innerWidth>800?'open':''}><summary>Units · ${count(id)}/${units.length} complete ${icon('down',15)}</summary><div>${links}</div></details>
 <a class="link" href="#cards/${id}/${n}">${icon('cards')}Unit flashcards</a></aside>
 <article><div class="between"><span class="eyebrow">Unit ${n} of ${units.length}${id==='bc'?' · '+[10,10,15,10,5,10,10][n-1]+' marks':''}</span>
 ${action('print',icon('print',17)+'Print','quiet')}</div>
 <h2>${esc(u.title)}</h2><p class="intro">${esc(u.why)}</p>
 <div class="toc">${u.lessons.map(([t],j)=>`<a href="#read/${id}/${n}/${id}-${n}-lessons-${j}">${j+1}. ${esc(t)}</a>`).join('')}<a href="#read/${id}/${n}/practice">Test yourself ↓</a></div>
 ${u.lessons.map(([t,b],j)=>{let k=[id,n,'lessons',j].join('-');return `<section class="lesson" id="${k}"><div class="between"><h2>${esc(t)}</h2>${saveBtn(k)}</div><div class="prose">${rich(b)}</div>${demo(k)}</section>`}).join('')}
 <section class="recap prose" id="practice"><h2>Remember this</h2>${list(u.recap)}</section>
 <div class="between sub"><h2>Test yourself</h2><a class="button" href="#cards/${id}/${n}">${icon('cards',17)}Flashcards</a></div>
 <p class="muted">Say your answer first, then open each question to check it.</p>
 ${u.quiz.map((_,j)=>itemRow(lookup[[id,n,'quiz',j].join('-')])).join('')}
 <h2 class="sub">Exam questions</h2>
 ${u.exam.map((_,j)=>itemRow(lookup[[id,n,'exam',j].join('-')])).join('')}
 <div class="unitEnd"><a class="button" href="${n>1?'#read/'+id+'/'+(n-1):'#home'}">${icon('left',16)}${n>1?'Previous':'Overview'}</a>
 ${action('complete',(done(id,n)?icon('tick')+'Completed':'Mark complete'),done(id,n)?'':'solid',id+'-'+n)}
 <a class="button" href="${n<units.length?'#read/'+id+'/'+(n+1):'#revise/'+id}">${n<units.length?'Next unit':'Revise'}${icon('right',16)}</a></div>
 </article></div>`
}
// Point directly at model answers, keeping predictions separate from the paper evidence.
const priority={
 ml:[
  [4,0,'Ensembles','2024–25 Q9 and 2025–26 Q11 were both long questions. Draw the training sets, trees and vote.'],
  [8,0,'Recommenders','Q10 in both latest sessions. Rehearse a small rating matrix and explain the missing entries.'],
  [3,0,'KNN and Naive Bayes','Long questions in 2023–24 and 2024–25. Practise both voting and probability.'],
  [3,4,'Regression','2024–25 Q5 and Q7, then 2025–26 Q7. Also be ready to explain squared error.'],
  [4,2,'Overfitting and validation','2023–24 Q2 and Q11, then 2025–26 Q6. Diagnose a training versus test gap.'],
  [7,0,'K-means','2024–25 Q8 and 2025–26 Q2. Show one reassignment and centroid update.'],
  [3,1,'Classification scores','2023–24 Q7 and 2024–25 Q2. Label your matrix before substituting numbers.'],
  [2,0,'PCA','2025–26 Q8 plus a 2024–25 one-mark appearance. Know selection versus extraction.']
 ],
 bc:[
  [3,0,'Crypto primitives','Chapter 3 carries 15 marks. Pair each tool with its job and one example.'],
  [4,0,'A complete Bitcoin payment','Chapter 4 and several course outcomes. Draw input, outputs, fee and confirmation.'],
  [2,0,'Consensus and PBFT','Connect chapters 1 and 2. Use four replicas to explain an honest overlap.'],
  [6,0,'Fabric','Chapter 6 carries 10 marks. Draw the three stages and name the parties.'],
  [7,1,'Threats and protections','Chapter 7 carries 10 marks. Explain each threat and the limits of each defence.'],
  [4,1,'Proof of work and proof of stake','Chapter 4 asks about alternatives to Bitcoin consensus. Compare the resource and incentive.'],
  [5,0,'Bitcoin Script and Ethereum','Chapter 5 carries 5 marks. Contrast what a spending condition and a stateful program can do.'],
  [7,0,'Pseudonymity and privacy','A second angle on Chapter 7. Explain what a shielded payment keeps private.']
 ],
 pm:[
  [11,0,'PERT and CPM','PERT in all four papers. Rehearse both a comparison and applications.'],
  [10,0,'WBS and OBS','WBS in four papers, twice as a one-mark definition. Prepare a small tree.'],
  [2,0,'Founder qualities','15 marks in both 2024–25 and 2025–26. Pair each quality with an action.'],
  [8,0,'Life cycle','Three papers including 2025–26 Q10. Use one example through all phases.'],
  [2,1,'Innovation management','Three sessions. Learn the steps for a short or expanded answer.'],
  [1,0,'Entrepreneurial risk','Long-answer parts in 2023–24 and 2025–26. Pair each risk with a response.'],
  [4,0,'Motivation and TRIZ','McClelland in the latest three papers. Revise the three drives as well as the contradiction example.'],
  [9,0,'Payback','Numerical practice from 2022–23 and 2024–25. Find the year when cumulative cash flow reaches the investment.']
 ],
 ss:[
  [7,0,'Nonverbal communication','Older shared paper, Q2, Q5 and Group C. Connect every technical term to a real cue.'],
  [7,1,'Group discussion','Older Group C and current Unit 7. Rehearse entering, disagreeing and concluding politely.'],
  [6,0,'Communication process','Current Unit 6. Draw the feedback loop and add one remedy per barrier.'],
  [4,0,'Listening and telephone skills','Current Unit 4. Use a caller scenario to show the whole process.'],
  [8,0,'Public speaking','Older short prompts and current Units 7–8. Explain preparation and delivery together.'],
  [2,0,'Win–win conflict resolution','Current Unit 2 asks for two cases. State the position and underlying interest in each.'],
  [5,1,'Email and application','Unit 5 is about email. The old paper also tested CV and application writing.'],
  [1,0,'Motivation','Older Group C extension. Prioritise the current self-management topics before this extra.']
 ]
}
function priorities(id){
 return priority[id].map(([n,j,t,d],i)=>{
  const a=lookup[[id,n,'exam',j].join('-')]
  return `<section class="shortlist"><h3>${i+1}. ${t}</h3><p class="muted">${d}</p>${itemRow(a)}</section>`
 }).join('')
}
function analysis(id){
 const s=db[id]
 return tabs(id,'analysis')+`<div class="narrow ${id}"><h2>What to prioritise</h2><div class="prose">${rich(s.evidence)}</div>
 <h2 class="sub">Eight questions to practise first</h2>
 <p class="muted">These are original practice prompts. The reasoning below explains their order. The marks beside a prompt are a writing target.</p>
 ${priorities(id)}
 <h2 class="sub">Suggested revision order</h2>
 <p class="muted">Use this for a second pass. Predictions are study priorities and cannot guarantee a repeat.</p>
 ${s.order.map(n=>unitLink(id,n)).join('')}
 <h2 class="sub">Your syllabus</h2>
 <div class="row">${meta[id].slice(4).map((num,i)=>`<a class="button" href="${fileLink('syllabus/Screenshot%202026-12-26%20'+num+'.png')}" target="_blank">Page ${i+1} · ${num} ${icon('up',16)}</a>`).join('')}</div>
 <h2 class="sub">Sources and checks</h2><p class="muted">External references need internet. All study material is included locally.</p>
 ${s.sources.filter(([,url])=>url.startsWith('https')).concat([['Research notes · '+meta[id][1],'research/'+id+'.md','Local source checks and supporting references.']]).map(([t,url,d])=>`<div class="source"><a class="link" href="${esc(fileLink(url))}" target="_blank" rel="noopener">${esc(t)} ${icon('up',16)}</a><div>${esc(d)}</div></div>`).join('')}</div>`
}
function revision(id){
 return tabs(id,'revise')+`<div class="narrow ${id}"><div class="between"><h2>Last pass</h2>${action('print',icon('print',15)+'Print')}</div><p class="muted">Cover the points and explain each heading from memory. Open any unit to check the full steps.</p>
 ${db[id].units.map((u,i)=>`<section class="rev prose">${unitLink(id,i+1)}${list(u.recap)}</section>`).join('')}<a class="button solid" href="#cards/${id}">Start flashcards ${icon('right')}</a></div>`
}

function heading(title,subtitle){
 return `<div class="pageHead"><div class="eyebrow">MAKAUT / Semester 7</div><h1>${title}</h1><p class="intro">${subtitle}</p></div>`
}
const pick=(id,n)=>`<select aria-label="Subject" id="subjectPicker">${ids.map(k=>`<option value="${k}" ${id===k?'selected':''}>${meta[k][3]}</option>`).join('')}</select>
 ${n===null?'':`<select aria-label="Unit" id="unitPicker"><option value="0">All units</option>${db[id].units.map((u,i)=>`<option value="${i+1}" ${n===i+1?'selected':''}>${i+1}. ${esc(u.title)}</option>`).join('')}</select>`}`
function shuffle(arr){
 let copy=arr.slice()
 for(let i=copy.length-1;i>0;i--){
  let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]
 }
 return copy
}
function questions(id,n,marks){
 const s=db[id], mock=marks==='mock'
 const results=items.filter(a=>a.id===id&&a.marks&&(!n||a.n===n)&&(!+marks||a.marks===+marks))
 let body=''
 if(mock){
  body=`<div class="prose"><h2>70-mark practice paper</h2><p>Try this in 3 hours. These are original practice questions using the 10 + 15 + 45 format. Follow the instructions on your actual paper. Open each answer only after writing.</p></div>`
  for(const [score,num,title] of [[1,12,'A · Answer any 10 for 1 mark each'],[5,5,'B · Answer any 3 for 5 marks each'],[15,5,'C · Answer any 3 for 15 marks each']]){
   const pool=shuffle(results.filter(a=>a.marks===score)),seen=new Set()
   let first=[],rest=[]
   for(const a of pool){(seen.has(a.n)?rest:first).push(a);seen.add(a.n)}
   body+=`<h3 class="sub">${title}</h3>`+first.concat(rest).slice(0,num).map(itemRow).join('')
  }
 }else{
  for(const no of s.order){
   const block=results.filter(a=>a.n===no)
   if(!block.length)continue
   body+=`<div class="qgroup">${unitLink(id,no)}${block.map(itemRow).join('')}</div>`
  }
 }
 return tabs(id,'questions')+`<div class="narrow ${id}"><div class="between"><h2>Question bank</h2>
 ${action('mock',mock?icon('shuffle',16)+'New paper':'Try a mock paper','',id)}</div>
 <div class="filters">${pick(id,mock?null:n)}
 <select aria-label="Marks" id="marks">${[['all','5 & 15 marks'],[1,'1 mark · recall'],[5,'5 marks'],[15,'15 marks'],['mock','Mock paper']].map(([v,t])=>`<option value="${v}" ${marks==v?'selected':''}>${t}</option>`).join('')}</select></div>
 ${mock?'':`<p class="muted">In revision priority order. Open a question for the model answer and why it matters. <a class="link" href="#analysis/${id}">Top 8 questions and paper evidence ${icon('right',14)}</a></p>`}
 ${body||'<p class="empty">No questions of this length in this unit. Choose a different mark value.</p>'}</div>`
}
let session
function cards(id,n){
 const pool=items.filter(a=>a.id===id&&a.type==='quiz'&&(!n||a.n===n))
 session={pool,queue:pool.slice(),missed:[],show:false}
 return heading('Flashcards','Try to answer from memory. Revisit the ones you miss at the end.')+`<div class="deck ${id}"><div class="filters">${pick(id,n)}${action('shuffle',icon('shuffle',16)+'Shuffle')}</div><div id="flash"></div></div>`
}
function updateFlash(){
 const {queue,missed,pool,show}=session,a=queue[0]
 $('#flash').innerHTML=a?`<div class="between"><span>Card ${pool.length-queue.length+1} of ${pool.length}</span><small>${missed.length} to revisit</small></div><progress max="${pool.length}" value="${pool.length-queue.length+1}"></progress>
 <section class="flashcard"><div class="between"><a class="link" href="${a.url.replace('/'+a.key,'')}">Unit ${a.n} · ${esc(a.u.title)} ${icon('up',14)}</a>${saveBtn(a.key)}</div>
 <div><h2>${esc(a.title)}</h2>${show?'<div class="prose">'+rich(a.body)+'</div>':''}</div><div class="row center">${show?action('miss','Review again')+action('got',icon('tick')+'Got it','solid'):action('flip','Reveal answer','solid')}</div></section>`:
 `<div class="empty"><h2>Round complete</h2><p>${pool.length-missed.length} of ${pool.length} remembered. ${missed.length?'Try the '+missed.length+' you marked for review.':'You recalled this whole set.'}</p>${missed.length?action('repeat','Review missed cards','solid'):action('restart','Practise again','solid')}</div>`
}
function saved(){
 const entries=Object.keys(state.saved).map(k=>lookup[k]).filter(Boolean).reverse()
 return heading('Saved','A personal revision list of your bookmarked topics and questions.')+
 (entries.length?`<div class="narrow">${entries.map(a=>`<div class="savedRow"><a href="${a.url}"><small>${meta[a.id][3]} · Unit ${a.n} · ${a.marks?a.marks+' mark'+(a.marks===1?'':'s'):'Study notes'}</small><div>${esc(a.title)}</div></a>${saveBtn(a.key)}</div>`).join('')}</div>`:
 `<div class="empty">${icon('saved',32)}<h2>Nothing saved yet</h2><p>Use the bookmark beside a lesson or question to keep it here.</p><a class="button" href="#home">Browse subjects</a></div>`)
}
function plan(){
 const link=(id,n,j,title)=>`<a href="#read/${id}/${n}/${id}-${n}-lessons-${j}">${title}</a>`
 const rounds=[
 ['1','Build the foundations',`Start with ${link('ml',1,0,'the canteen forecast')} in ML Unit 1. Follow the same decision through Units 2–3. In Blockchain Units 1–3, start at ${link('bc',1,0,'the two festival gates')} and explain why a valid signature alone cannot settle a dispute. Follow ${link('pm',1,0,'the lunch queue')} through Project Units 1–7, from the first customer to the funding application.`],
 ['2','Connect the methods',`Take Project Units 8–13 in order. Redo ${link('pm',9,1,'payback')} and work out the ${link('pm',11,2,'critical path')} on paper. In ML Units 4–8, start with the errors from Unit 3. Compare ${link('ml',4,1,'bagging and boosting')}, explain ${link('ml',8,0,'recommendations')} and trace a hidden state. Follow a ${link('bc',4,0,'Bitcoin payment')}, then cover Blockchain Units 5–7. Close your notes and sketch the ${link('bc',6,2,'Fabric transaction flow')}.`],
 ['3','Finish the first pass',`For Soft Skills, follow ${link('ss',1,0,'the lab booking demonstration')} through Units 1–8. Explain how the team handles credit, the missing receipt and the unclear deadline. Then open Paper analysis in each subject to choose the first topics to revise. That order reflects exam priorities. The notes follow the order in which the ideas build on one another.`],
 ['4','Practise under time pressure',`Prioritise your next paper. Try a mock paper in the question bank. If time is tight, write one 15-mark answer, two five-mark answers and ten definitions. Compare with the models. Bookmark gaps. Revisit those first before bed.`]
 ]
 return heading('Study plan','Use the first three stages for learning and the last one for exam practice. Spread each stage across the study sessions you have.')+
 `<div class="narrow plan"><div class="recap"><div class="between"><h3>Overall progress</h3><span>${ids.reduce((n,id)=>n+count(id),0)} / ${total} units</span></div><progress max="${total}" value="${ids.reduce((n,id)=>n+count(id),0)}"></progress></div>
 <div class="prose"><h2>Before the first exam</h2>
 <p>Read one lesson at a time. Before moving on, close the notes and explain why the method was needed, what it did and when it could fail. Space out ML and Blockchain practice early. If you have only a day, use each subject’s <strong>Paper analysis</strong> to choose priorities, then work through <strong>Quick revision</strong> and check any point you cannot explain.</p>
 ${rounds.map(([n,t,b])=>`<h3>${n}. ${t}</h3><p>${b}</p>`).join('')}
 <h2 class="sub">Maths without the rush</h2>
 <p>First say what the answer means. Then copy the formula, replace letters with numbers and calculate one line at a time. Cover the solution and redo it. Finish with a sentence interpreting your number.</p>
 <ol><li>${link('ml',3,2,'KNN')} · distance, rank, vote.</li><li>${link('ml',3,3,'Naive Bayes')} · prior times likelihoods, compare scores.</li><li>${link('ml',3,6,'Confusion matrix')} · count correct positives, then choose the denominator.</li><li>${link('ml',3,0,'Least squares')} · find the line, predict, check errors.</li><li>${link('ml',7,0,'K-means')} · assign and recompute averages.</li><li>${link('ml',6,0,'Association rules')} · count baskets, change the denominator.</li></ol>
 <h2 class="sub">Writing for marks</h2><p>For 1 mark, give a precise term or sentence. For 5, define the idea, explain the mechanism and give an example. For 15, divide space according to the printed subparts. Add a labelled diagram or table, explain the steps, work an example and mention a limitation.</p>
 <p>For a three-hour 70-mark paper, try 10 minutes to choose questions, 15 for Group A, 35 for B, 110 for C and 10 to check. Verify the instructions on the actual paper.</p>
 <h2 class="sub">Provisional exam order</h2>
 <p>The <a target="_blank" href="https://makautexam.net/pdf21/Provisional_Routine_Odd_Sem_2026-27_P1.pdf#page=30">MAKAUT provisional routine</a> for programmes 309 and 314 lists these slots, 2–5 pm. Programme 309 has an inconsistent programme name on the HSMC row. Check your <strong>admit card</strong> and <a target="_blank" href="https://makautexam.net/routine.html">latest routine</a> before relying on a date.</p></div>
 ${['pm','ml','bc','ss'].map((id,i)=>`<a class="unitLink" href="#analysis/${id}">${[7,8,9,13][i]} Jan 2027 · ${meta[id][3]} · ${meta[id][2]}${icon('next')}</a>`).join('')}
 </div>`
}
const dialog=$('#search'),query=$('#query')
function search(){
 const q=query.value.trim().toLowerCase(),terms=q.split(/\s+/)
 let matches=q?items.filter(a=>terms.every(t=>a.text.includes(t))).sort((a,b)=>score(b)-score(a)).slice(0,60):[]
 function score(a){let t=a.title.toLowerCase();return (t.includes(q)?12:0)+terms.filter(v=>t.includes(v)).length*4+(a.marks===0?3:0)+(a.body.toLowerCase().includes(q)?2:0)}
 $('#results').innerHTML=!q?`<p class="muted">Try a topic</p><div class="row">${['KNN','Naive Bayes','Consensus','PERT','Nonverbal','Hyperledger'].map(s=>action('suggest',s,'',s)).join('')}</div>`:matches.map(a=>{
  let t=strip(a.body),idx=t.toLowerCase().indexOf(terms[0]),start=Math.max(0,idx-35)
  return `<a href="${a.url}"><small>${meta[a.id][3]} · Unit ${a.n} · ${a.marks?a.marks===1?'Recall':a.marks+' marks':'Notes'}</small><strong>${esc(a.title)}</strong><div>${start?'…':''}${esc(t.slice(start,start+124))}…</div></a>`
 }).join('')||'<p>No results. Try a shorter term or the full name.</p>'
}
query.oninput=search
$('#search-open').onclick=()=>{query.value='';search();dialog.showModal();query.focus()}
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a'))dialog.close()}
query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#results a')?.click()}}
document.addEventListener('keydown',e=>{
 if(dialog.open||e.target.closest('input,select,button,textarea'))return
 if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k')){e.preventDefault();$('#search-open').click()}
})
let view,id,n,mode,timer
function toast(text){let t=$('#toast');t.textContent=text;clearTimeout(timer);timer=setTimeout(()=>t.textContent='',2100)}
// Tables and diagrams may be wider than a phone. Only hint when more content exists.
const widths=new ResizeObserver(entries=>{
 for(const {target} of entries){
  const wide=target.scrollWidth>target.clientWidth+2
  target.classList.toggle('wide',wide)
  if(wide)target.tabIndex=0
  else target.removeAttribute('tabindex')
 }
})
function watchWideContent(){
 widths.disconnect()
 for(const el of main.querySelectorAll('.table,pre'))widths.observe(el)
}
function render(){
 let [route,sub,num,modeKey]=location.hash.slice(1).split('/')
 view=route||'home';id=ids.includes(sub)?sub:'ml';mode=modeKey||'all'
 n=+num>0&&db[id].units[num-1]?+num:view==='read'?resume(id):0
 if(view==='questions'&&mode==='mock')n=0
 const top=nav[view]?view:'home'
 $('nav').innerHTML=Object.entries(nav).map(([k,t])=>`<a class="${k===top?'here':''}" ${k===top?'aria-current="page"':''} href="#${k}${['cards','questions'].includes(k)?'/'+id:''}">${icon(k,17)}<span>${k==='questions'?'Question<span class="desktopLabel"> bank</span><span class="phoneLabel">s</span>':t}</span></a>`).join('')
 const pages={home,read:notes,revise:revision,analysis,questions,cards,saved,plan}
 main.innerHTML=(Object.hasOwn(pages,view)?pages[view]:home)(id,n,mode)
 document.title=(view==='home'?'MAKAUT Semester 7':$('main h1')?.textContent||'Semester 7')+' · Studyroom'
 if(view==='cards')updateFlash()
 if(view==='read'){
  const units=$('#unitmenu')
  units.ontoggle=()=>{
   if(units.open&&innerWidth<=800){
    const current=units.querySelector('.on'), list=units.querySelector('div')
    list.scrollTop=current.offsetTop-(list.clientHeight-current.clientHeight)/2
   }
  }
 }
 watchWideContent()
 if(view==='read'&&modeKey){
   const target=document.getElementById(modeKey)
   if(target&&main.contains(target)){
    const det=target.querySelector('details')
    if(det)det.open=true
    target.scrollIntoView();return
   }
 }
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
matchMedia('(max-width: 800px)').addEventListener('change',e=>{
 const menu=$('#unitmenu')
 if(menu)menu.open=!e.matches
})
document.addEventListener('change',e=>{
 if(!e.target.matches('.filters select'))return
 let newId=$('#subjectPicker').value,unit=id===newId?$('#unitPicker')?.value||0:0
 location.hash=[view,newId,unit,$('#marks')?.value].filter(x=>x!=null).join('/')
})
document.addEventListener('click',e=>{
 const menu=$('#unitmenu')
 if(innerWidth<=800&&menu?.open&&!menu.contains(e.target))menu.open=false
 const same=e.target.closest('a')
 if(same?.getAttribute('href')==='#main'){e.preventDefault();main.focus();return}
 if(same&&same.hash&&same.href===location.href){
  e.preventDefault()
  if(view==='read'||view==='home')render()
  else scrollTo(0,0)
  return
 }
 const el=e.target.closest('[data-act]');if(!el)return
 const {act,key}=el.dataset
 if(act==='close')dialog.close()
 if(act==='suggest'){query.value=key;search();query.focus()}
 if(act==='save'){
  if(state.saved[key])delete state.saved[key];else state.saved[key]=true
  persist()
  if(view==='saved'){let y=scrollY;render();scrollTo(0,y)}else el.outerHTML=saveBtn(key)
  toast(state.saved[key]?'Saved for revision':'Removed from saved')
 }
 if(act==='complete'){
  state.done[key]=!state.done[key];persist()
  const r=el.getBoundingClientRect().top
  el.innerHTML=state.done[key]?icon('tick')+'Completed':'Mark complete'
  el.classList.toggle('solid',!state.done[key])
  const menu=$('#unitmenu')
  menu.querySelector('summary').innerHTML='Units · '+count(id)+'/'+db[id].units.length+' complete '+icon('down',15)
  menu.querySelector('.on').classList.toggle('done',state.done[key])
  menu.querySelector('.on span').innerHTML=state.done[key]?icon('tick',14):n
  scrollBy(0,el.getBoundingClientRect().top-r)
  toast(state.done[key]?'Unit complete':'Marked as unfinished')
 }
 if(act==='mock'){if(mode==='mock')render();else location.hash='questions/'+id+'/0/mock'}
 if(act==='print'){
  const closed=[...main.querySelectorAll('article details:not([open])')];closed.forEach(d=>d.open=true)
  window.print();closed.forEach(d=>d.open=false)
 }
 if(view!=='cards')return
 if(act==='flip')session.show=true
 else if(act==='got'||act==='miss'){
  if(act==='miss')session.missed.push(session.queue[0])
  session.queue.shift();session.show=false
 }else if(['repeat','shuffle','restart'].includes(act)){
  if(act==='restart'){render();return}
  const pool=act==='repeat'?session.missed:shuffle(session.pool)
  session={pool,queue:pool.slice(),missed:[],show:false}
 }else return
 updateFlash()
})
render()
const backTop=document.createElement('button')
backTop.className='iconbtn backTop'
backTop.innerHTML=icon('down')
backTop.setAttribute('aria-label','Back to top')
backTop.onclick=()=>{window.scrollTo(0,0);main.focus({preventScroll:true})}
document.body.append(backTop)
window.addEventListener('scroll',()=>document.body.classList.toggle('scrolled',scrollY>800),{passive:true})
