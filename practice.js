// Small, self-contained examples keyed to the lessons that introduce them.
const demos={
 'ml-1-lessons-3':{
  title:'Who would you trust tomorrow?',
  prompt:'Asha calls every dry day busy. Ravi only calls the two dates he stored busy. Each wrong decision costs one point.',
  labels:['Five training days','Three unseen days'],
  draw(i){
   const rows=i?['Dry · busy','Wet · quiet','Dry · busy']:['Dry · busy','Dry · busy','Wet · quiet','Wet · quiet','Dry · quiet']
   let a=0,r=0
   const cells=rows.map((day,j)=>{
    const busy=day.endsWith('busy')
    const x=Number(day.startsWith('Dry')!==busy),y=Number((!i&&j<2)!==busy)
    a+=x;r+=y
    return `<span>${day}</span><b class="${x?'chosen':''}">${x}</b><b class="${y?'chosen':''}">${y}</b>`
   }).join('')
   return `<div class="matrix"><span>Actual day</span><span>Asha’s loss</span><span>Ravi’s loss</span>${cells}<strong>Average</strong><strong>${a}/${rows.length}</strong><strong>${r}/${rows.length}</strong></div>`+
    (i?'Ravi misses both busy days. Asha wins on these three examples. More unseen days would give us a better estimate of how often each rule fails.':'Ravi wins on the days he studied. Before switching, predict what he will say on a new dry Monday.')
  }
 },
 'ml-1-lessons-4':{
  title:'Can one shift cover these times?',
  prompt:'Tap a time to switch between yes and no. Both ends of a shift count. Try every pattern on two points, then add the middle point. Can you find the one pattern that defeats a continuous shift?',
  labels:['Two points','Three points'],
  draw(i){
   return `<div class="shift">${(i?['Noon','1 pm','2 pm']:['Noon','2 pm']).map(t=>`<button type="button" class="button" data-time="${t}" aria-pressed="true">${t} · Yes</button>`).join('')}</div><p class="shiftResult">Work from noon to 2 pm. All selected times fit.</p>`
  }
 },
 'ml-3-lessons-0':{
  title:'Fit the line by eye',
  prompt:'All three lines pass through the averages (2, 4). Which slope gives the smallest total squared error?',
  labels:['Slope 1','Slope 2.5','Slope 3'],
  draw(i){
   const b=[1,2.5,3][i],line=x=>4+(x-2)*b, X=x=>80+(x-1)*110,Y=y=>174-y*20
   let sum=0,errors=[]
   const dots=[2,3,7].map((y,j)=>{
    const x=j+1,error=y-line(x);errors.push(error);sum+=error**2
    return `<line x1="${X(x)}" y1="${Y(y)}" x2="${X(x)}" y2="${Y(line(x))}" stroke="#c9763f" stroke-width="4" stroke-dasharray="3 2"/><circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="currentColor"/><text x="${X(x)+10}" y="${Y(y)-7}">(${x}, ${y})</text>`
   }).join('')
   return chart(`<path d="M35 15V174H356" class="axis"/><path d="M${X(.8)} ${Y(line(.8))}L${X(3.2)} ${Y(line(3.2))}" class="graphLine"/>${dots}`)+
   `The vertical gaps are ${errors.join(', ')}. Square each gap and add. <strong>Total = ${sum}.</strong> ${i===1?'This is the least-squares line. One point still misses by 1.':'Try another slope. A hit on one point can still leave a larger total error.'}`
  }
 },
 'ml-3-lessons-2':{
  title:'See which neighbours count',
  prompt:'The new point is at (2, 2). Orange rings show the votes included. What changes when k increases?',
  labels:['k = 1','k = 2','k = 3','k = 4'],
  draw(i){
   const X=x=>110+x*26,Y=y=>178-y*26
   let g='<path class="axis" d="M110 10V178H280"/>'
   for(let v=1;v<=6;v++)g+=`<text x="${X(v)-4}" y="195">${v}</text><text x="88" y="${Y(v)+4}">${v}</text>`
   ;[[2,3,'A'],[1,1,'B'],[4,2,'A'],[5,6,'B']].forEach(([x,y,c],j)=>{
    g+=`<g transform="translate(${X(x)} ${Y(y)})">${j<=i?`<line x2="${X(2)-X(x)}" y2="${Y(2)-Y(y)}" stroke="currentColor" stroke-dasharray="3 3"/><circle r="13" fill="none" stroke="#d88a30" stroke-width="2"/>`:''}<circle r="10" fill="${c==='A'?'#267359':'#7066b6'}"/><text x="-5" y="5" style="fill:white">${c}</text></g>`
   })
   g+=`<circle cx="${X(2)}" cy="${Y(2)}" r="10" fill="#efb344"/><text x="${X(2)-4}" y="${Y(2)+5}" style="fill:black">?</text>`
   return chart(g)+['One A. The single closest example decides.','One A and one B. A tie needs a rule, for example favouring the closest vote.','Two A and one B. Class A wins. The distant B has no vote.','Two of each. The vote is tied again. Choosing odd k avoids this two-class tie.'][i]
  }
 },
 'ml-3-lessons-3':{
  title:'Which pile goes underneath?',
  prompt:'Of 100 orders, 20 were late. It rained during 12 of the late orders and 18 of the 80 on-time orders.',
  labels:['Late given rain','Rain given late'],
  draw(i){
   return `<div class="matrix"><span></span><span>Rain</span><span>Dry</span><span>Late</span><b class="hit">12</b><b class="${i?'chosen':''}">8</b><span>On time</span><b class="${!i?'chosen':''}">18</b><b>62</b></div>`+
   (i?'Read across the late row. It rained during 12 of those 20 orders. <strong>12 ÷ (12 + 8) = 60%.</strong>':'Read down the rain column. Of those 30 orders, 12 were late. <strong>12 ÷ (12 + 18) = 40%.</strong>')
  }
 },
 'ml-3-lessons-6':{
  title:'Choose a denominator',
  prompt:'Use the same 100 transactions. Which cells matter for each score?',
  labels:['Precision','Recall','Accuracy','F1'],
  draw(i){
   return `<div class="matrix"><span>Actual ↓</span><span>Flagged</span><span>Cleared</span><span>Fraud</span><b class="hit">TP 8</b><b class="${i!==0?'chosen':''}">FN 2</b><span>Honest</span><b class="${i!==1?'chosen':''}">FP 4</b><b class="${i===2?'hit':''}">TN 86</b></div>`+
   ['Of those flagged, how many were fraud? <strong>8 ÷ (8 + 4) ≈ 66.7%.</strong>','Of all actual frauds, how many were caught? <strong>8 ÷ (8 + 2) = 80%.</strong>','How often was the decision correct? <strong>(8 + 86) ÷ 100 = 94%.</strong>','Count true positives twice, then include both kinds of mistake. <strong>16 ÷ (16 + 4 + 2) ≈ 72.7%.</strong>'][i]
  }
 },
 'ml-7-lessons-0':{
  title:'Watch point 4 change groups',
  prompt:'The diamonds are the centres used to assign the circles in this round. Predict which group 4 joins before switching rounds.',
  labels:['Round 1','Round 2','Round 3'],
  draw(i){
   const centers=[[1,4],[1.5,23/3],[7/3,9.5]][i],x=v=>32+(v-1)*35,colors=['#24785d','#7864b0']
   const g=centers.map((v,j)=>`<path d="M${x(v)-8} 37l8-8 8 8-8 8z" fill="${colors[j]}"/><text y="18" x="${x(v)}" text-anchor="middle">${+v.toFixed(2)}</text>`).join('')+[1,2,4,9,10].map(v=>{
    const j=Number(v>(centers[0]+centers[1])/2)
    return `<path d="M${x(v)} 82L${x(centers[j])} 40" stroke="${colors[j]}"/><circle cx="${x(v)}" cy="82" r="8" fill="${colors[j]}"/><text x="${x(v)}" text-anchor="middle" y="105">${v}</text>`
   }).join('')
   return chart(g,116)+['Point 4 starts at the second centre. Average each group to get 1.5 and 7.67.','4 is now closer to 1.5 than to 7.67. New means are (1 + 2 + 4) ÷ 3 ≈ 2.33 and (9 + 10) ÷ 2 = 9.5.','No one switches groups, so the means stay the same. Stop.'][i]
  }
 },
 'bc-2-lessons-2':{
  title:'Why two quorums overlap',
  prompt:'Imagine two groups voting on different proposals. Each has 2f + 1 members. Choose the maximum allowed number of faulty replicas.',
  labels:['f = 1','f = 2','f = 3'],
  draw(i){
   const f=i+1,n=3*f+1,q=2*f+1
   const row=(name,start)=>`<div class="voters"><span>${name}</span>${Array.from({length:n},(_,k)=>`<b class="${k>=start&&k<start+q?(k>=f&&k<q?'hit':'chosen'):''}">${String.fromCharCode(65+k)}</b>`).join('')}</div>`
   return row('Vote 1',0)+row('Vote 2',f)+`<p>At most ${n} different replicas can vote. Two sets of ${q} overlap in at least <strong>${q} + ${q} − ${n} = ${f+1}</strong> places. These are the dark cells. Only ${f} can be faulty. At least one member of the overlap is honest.</p>`
  }
 },
 'bc-4-lessons-0':{
  title:'Balance a Bitcoin transaction',
  prompt:'One old output is worth 10,000 sats. The fee is 200 sats. How much comes back to Riya?',
  labels:['Spend 6,000','Spend 9,800','Spend 10,000'],
  draw(i){
   const spent=[6000,9800,10000][i]
   return (i===2?'':`<div class="bars"><b style="width:${spent/100}%"></b><i style="width:${98-spent/100}%"></i><em></em></div>`)+
    ['Shop 6,000 · Change 3,800 · Fee 200. The old output is fully consumed and two new outputs are created.','Shop 9,800 · Change 0 · Fee 200. Only the shop needs a new output.','The requested amount plus fee is 10,200 sats. Riya needs another input or must lower the payment. A negative change output is impossible.'][i]
  }
 },
 'bc-6-lessons-2':{
  title:'Trace a Fabric transaction',
  prompt:'Two clients read version 5 of the same record and propose different updates. Both collect the required endorsements. Will both updates take effect?',
  labels:['1 · Execute','2 · Order','3 · Validate'],
  draw(i){
   return ['Endorsing peers simulate each proposal against version 5 and sign the results. The ledger has not changed.','The ordering service places proposal A before B in a block. Ordering fixes a sequence. It does not check whether the simulated reads are still current.','Assume A passes all checks. Its write changes the version. B still expects version 5 and fails the read-version check. Both transactions remain in the block, but only A updates the world state.'][i]
  }
 },
 'pm-11-lessons-1':{
  title:'When does the critical path change?',
  prompt:'A takes 2 days, B takes 4 and D takes 3. Change the length of parallel task C.',
  labels:['C = 2 days','C = 4 days','C = 5 days'],
  draw(i){
   const c=[2,4,5][i]
   return [[4,'B'],[c,'C']].map(([v,s])=>`<div class="pathBar"><span style="flex:2">A</span><b style="flex:${v}">${s}</b><span style="flex:3">D</span><i style="flex:${5-v}"></i></div>`).join('')+`<strong>Finish = 2 + max(4, ${c}) + 3 = ${5+Math.max(4,c)} days.</strong> `+['A–B–D controls the project. C has two days of float.','Both paths are critical. Shortening just one branch will not help.','A–C–D now controls the project. B can slip one day without delaying completion.'][i]
  }
 },
 'ss-4-lessons-0':{
  title:'Respond to a frustrated caller',
  prompt:'“I submitted the form twice, but there’s still no receipt.” Which response checks understanding?',
  labels:['“Submit again.”','“You’ve tried twice?”','“Calm down.”'],
  initial:1,
  draw(i){
   return ['Advice before listening can lead to a third unnecessary submission. First confirm what happened.','That checks one detail. Make it stronger by reflecting both the problem and feeling. “Two attempts and still no receipt. That sounds frustrating. Is the missing confirmation the issue?”','This judges the caller’s reaction. Acknowledge the problem, check the facts and agree on a next step.'][i]
  }
 }
}
function chart(content,height=200){return `<svg class="chart" role="img" aria-label="Diagram of the worked example" viewBox="0 0 380 ${height}">${content}</svg>`}
function demo(key){
 const d=demos[key]
 if(!d)return ''
 const sel=d.initial||0
 return `<div class="demo" data-demo="${key}"><h3>${d.title}</h3><p>${d.prompt}</p><div class="row">${d.labels.map((label,i)=>`<button class="button" aria-pressed="${i===sel}" data-option="${i}">${label}</button>`).join('')}</div><div class="worked" aria-live="polite">${d.draw(sel)}</div></div>`
}
document.addEventListener('click',e=>{
 const time=e.target.closest('[data-time]')
 if(time){
  const yes=time.getAttribute('aria-pressed')!=='true'
  time.setAttribute('aria-pressed',yes)
  time.textContent=time.dataset.time+' · '+(yes?'Yes':'No')
  const panel=time.closest('.worked')
  const times=[...panel.querySelectorAll('[data-time]')]
  const chosen=times.filter(b=>b.getAttribute('aria-pressed')==='true')
  const first=chosen[0],last=chosen.at(-1)
  let msg
  if(!chosen.length)msg='Start after 2 pm. None of the marked times is covered.'
  else if(chosen.length===1)msg='Work for 30 minutes starting at '+first.dataset.time.toLowerCase()+'. Only that time is covered.'
  else if(times.indexOf(last)-times.indexOf(first)+1!==chosen.length)msg='Impossible. Every shift covering noon and 2 pm also covers 1 pm. This single missing pattern rules out shattering these three points.'
  else msg='Work from '+first.dataset.time.toLowerCase()+' to '+last.dataset.time.toLowerCase()+'. That covers exactly the selected times.'
  panel.querySelector('.shiftResult').textContent=msg
  return
 }
 const button=e.target.closest('[data-option]')
 if(!button)return
 const box=button.closest('[data-demo]')
 for(const b of box.querySelectorAll('button'))b.setAttribute('aria-pressed',b===button)
 box.querySelector('.worked').innerHTML=demos[box.dataset.demo].draw(+button.dataset.option)
})
