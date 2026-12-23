'use strict'
const icons={
  grip:'M9 5h.1M15 5h.1M9 12h.1M15 12h.1M9 19h.1M15 19h.1',
  plus:'M5 12h14M12 5v14',back:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',
  prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',up:'m6 15 6-6 6 6',down:'m6 9 6 6 6-6',
  tick:'m4 12 5 5L20 6',close:'M6 6l12 12M6 18 18 6',
  play:'M7 4.8v14.4L19 12Z',more:'M5 12h.2M12 12h.2M19 12h.2',
  user:'M4 21a8 7 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  gym:'m7 7 10 10M5 3l-2 2 6 6 2-2ZM15 13l-2 2 6 6 2-2ZM10 3l3 3M3 10l3 3M14 21l-3-3M21 14l-3-3M2 2l2 2M20 20l2 2',
  routine:'M3 9v6m3-9v12M9 8v8m0-4h6m0-4v8m3-10v12m3-9v6',
  edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  pin:'m10 3 11 11-4 1-3 5-10-10 5-3ZM9 15l-6 6',
  order:'M4 7h15l-4-4M20 17H5l4 4',time:'M10 2h4M12 9v5l3 1M18 7l2-2M20 13a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
  run:'M15 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 1 1 0 3M4 10l4-3 5 1 4 4h4m-9-4-3 6 5 2 1 5m-6-7-3 4H2',
  full:'M12 2v3m0 14v3M2 12h3m14 0h3M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  pull:'M3 4h18M5 4v5l5 4v8m9-17v5l-5 4v8M14 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  legs:'m10 3-4 9 6 3-2 6h5M15 3l-2 7 4 3-1 5h4',
  trophy:'M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 2v5m-5 2h10',
  layers:'m3 7 9-5 9 5-9 5Zm0 5 9 5 9-5m-18 5 9 5 9-5',
  clock:'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0'
}
const I=(k,size=21)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='more'||k==='grip'?3.5:1.85}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const brand=`<div class="brand"><svg width="29" height="22" viewBox="0 0 32 22" fill="currentColor" aria-hidden="true"><path d="M1 14 6 3h6L5 19H0Zm7 5 8-16h6l-8 16Zm10 0 8-16h6l-8 16Z"/></svg>GYM MASTER</div>`
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const btn=(action,body,cls='',label='')=>`<button type="button" class="${cls}" data-action="${action}" ${label?'aria-label="'+esc(label)+'"':''}>${body}</button>`
const icon=(a,k,l,cls='')=>btn(a,I(k),'icon '+cls,l)
const backTop=(title,right='')=>`<header class="top">${icon('back','back','Go back')}<h2>${esc(title)}</h2>${right}</header>`
const nav=page=>`<nav>${btn('home',I('routine',26)+'Routines',page==='home'?'current':'')}${btn('profile',I('user',23)+'Profile',page==='profile'?'current':'')}</nav>`
const foot=html=>'<div class="foot">'+html+'</div>'
const stats=entries=>'<div class="stat">'+entries.map(([value,title])=>`<div><b>${value}</b><small>${title}</small></div>`).join('')+'</div>'
const countText=(n,label)=>n+' '+label+(n===1?'':'s')
const shortDate=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'})
const prettyDate=t=>new Date(t).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'})
function templateInfo(r){
  const last=sorted(state.sessions).find(s=>s.rid===r.id)
  return countText(r.list.length,'exercise')+' &nbsp;·&nbsp; '+(last?'Last '+shortDate(last.start):countText(r.list.reduce((n,i)=>n+i.count,0),'set'))
}
function routineRow(r,i) {
  return `<div class="item"><span class="index">${pad(i+1)}</span>
  ${btn('edit:'+r.id,`<h3>${esc(r.name)}</h3><small>${templateInfo(r)}</small>`,'grow left')}
  ${btn('start:'+r.id,I('play',16),'icon soft round','Start '+r.name)}
  ${icon('menu:'+r.id,'more','Manage '+r.name)}</div>`
}
function sessionStats(arr){
  const sum=arr.reduce((a,w)=>a+total(w).volume,0)
  const mins=Math.round(arr.reduce((a,w)=>a+w.seconds,0)/60)
  return stats([[arr.length,'Workouts'],[num(sum)+' <small>kg</small>','Volume'],[Math.floor(mins/60)+'<small>h</small> '+mins%60+'<small>m</small>','Time']])
}
function home(){
  const w=state.active
  const resume=w?`<section class="panel">
    <div class="split"><span class="label">In progress</span><strong id="timer">${elapsed()}</strong></div>
    <h2 class="gap">${esc(w.name)}</h2>
    <p>${countText(total(w).sets,'set')} logged</p>
    ${btn('resume',I('play',16)+'Resume workout','primary wide gap')}</section>`:''
  const monday=new Date()
  monday.setDate(monday.getDate()-(monday.getDay()+6)%7)
  const thisWeek=state.sessions.filter(s=>s.date>=dayKey(monday))
  const list=state.routines
  return `<header class="top">${brand}</header>
    <div class="split title"><h1>Routines</h1>${btn('new',I('plus',17)+' New','primary round')}</div>
    ${w?resume:'<section class="panel"><div class="label" style="margin-bottom:14px">This week</div>'+sessionStats(thisWeek)+'</section>'}
    ${list.length?`<div class="head"><h2>All routines</h2><small>${pad(list.length)}</small></div>${list.map(routineRow).join('')}`:''}
    ${!list.length?'<div class="empty"><h2>Make your first routine</h2><p>Pick exercises and set a starting number of sets.</p>'+btn('new','Create routine','primary')+'</div>':''}${nav('home')}`
}

function handle(e,i){
  return `<button class="icon handle" type="button" aria-label="Move ${e.name}" aria-keyshortcuts="ArrowUp ArrowDown" data-drag="${i}">${I('grip',22)}</button>`
}
function orderRows(list,live){
  return '<span class="sort-status" role="status"></span><div class="sortable">'+list.map((item,i)=>{
    const e=EX[item.ex]
    return `<div class="item order" data-row="${i}">
      ${handle(e,i)}
      ${btn((live?'jump:':'setcount:')+i,'<h3>'+e.name+'</h3><small>'+(live?doneCount(item)+' / '+countText(item.sets.length,'set'):countText(item.count,'set')+' · '+e.equipment)+'</small>','grow left')}
      ${live?'':icon('remove:'+i,'close','Remove '+e.name,'muted')}</div>`
  }).join('')+'</div>'
}
function builder(){
  return backTop(draft.id?'Edit routine':'New routine',btn('saveRoutine','Save','primary round'))+
    `<label class="gap">Routine name<input id="routineName" maxlength="60" placeholder="e.g. Upper body" value="${esc(draft.name)}"></label>
     <div class="head"><h2>Exercises</h2><small>${countText(draft.list.reduce((a,x)=>a+x.count,0),'set')}</small></div>
     ${draft.list.length?orderRows(draft.list,false)+'<p class="small gap">Drag the handles to reorder. Tap a name to change sets.</p>':'<div class="panel empty"><h3>No exercises yet</h3><p>Choose your first exercise below.</p></div>'}`+
     foot(btn('library',I('plus')+'Add exercises','wide soft'))
}
function exerciseMatches(){
  const norm=s=>s.toLowerCase().replace(/[- ’']/g,'')
  const words=(filters.q||'').trim().split(/\s+/).map(norm)
  return Object.values(EX).filter(e=>
    (!filters.type||e.types.includes(filters.type))&&(!filters.muscle||filters.muscle===e.muscle)&&
    (!filters.equipment||filters.equipment===e.equipment)&&
    words.every(word=>norm([e.name,e.aliases,e.muscle,e.equipment,...e.types].join(' ')).includes(word)))
}
const picked=id=>draft.list.some(item=>item.ex===id)
function libraryRows(){
  const entries=exerciseMatches()
  return `<div class="head"><h3>${countText(entries.length,'exercise')}</h3>${btn('reset','Clear filters','muted')}</div>`+
    (entries.length?entries.map(e=>`<div class="item">
      ${btn('detail:'+e.id,illustration(e)+'<span class="grow"><h3>'+e.name+'</h3><small>'+e.muscle+' · '+e.equipment+'</small></span>','row grow left')}
      ${icon('pick:'+e.id,picked(e.id)?'tick':'plus',(picked(e.id)?'Remove ':'Add ')+e.name,(picked(e.id)?'primary':'soft')+' round')}
    </div>`).join(''):'<p class="empty">No matches. Try another tag or search term.</p>')
}
const filterLabels={type:'Type',muscle:'Muscle',equipment:'Equipment'}
const optionsFor=key=>[...new Set(Object.values(EX).flatMap(e=>key==='type'?e.types:e[key]))].sort()
function filterChoices(key,q=''){
  const values=optionsFor(key)
  const rows=values.map((name,i)=>name.toLowerCase().includes(q.trim().toLowerCase())?
    btn('choose:'+key+':'+i,'<span class="grow">'+name+'</span>'+(filters[key]===name?I('tick'):''),'left choice'):'').join('')
  return btn('choose:'+key,'<span class="grow">All</span>'+(!filters[key]?I('tick'):''),'left choice')+
    (rows||'<p class="empty">No matches found</p>')
}
function library(){
  const controls=Object.entries(filterLabels).map(([k,label])=>
    btn('filter:'+k,'<span>'+esc(filters[k]||label)+'</span>'+I('down',15),
      filters[k]?'primary':'soft',label+(filters[k]?' · '+filters[k]:''))).join('')
  return backTop('Exercises')+`<div class="search">${I('search')}<input id="query" type="search" value="${esc(filters.q)}" placeholder="Search exercises" aria-label="Search exercises"></div>
  <div class="filters">${controls}</div>
  <div id="results">${libraryRows()}</div>`+foot(btn('editReturn','Done · '+countText(draft.list.length,'exercise'),'primary wide'))
}
function guide(){
  const e=EX[detailId]
  return backTop('Exercise guide')+
    `<h1 class="title">${e.name}</h1>
    ${illustration(e,true)}
    <div class="tags gap">${[e.equipment,e.muscle,...e.types].map(t=>'<span>'+t+'</span>').join('')}</div>
    <div class="head"><h2>Movement</h2></div><p>${e.description}</p>
    <div class="head"><h2>Logging</h2></div><p>${hint(e)}</p>`+
    foot(btn('pick:'+e.id,picked(e.id)?'Remove from routine':I('plus')+'Add to routine',picked(e.id)?'soft wide':'primary wide'))
}
function hint(e){
  return {lift:e.equipment==='Dumbbells'?'Enter total kg across both hands and the reps completed.':'Enter total external weight in kg and completed reps.',
    body:'Enter reps. Leave added kg empty for bodyweight only.',hold:'Enter seconds held. Log each side separately when applicable.',
    cardio:'Enter minutes and optionally distance in km.',time:'Enter minutes. Use 0.5 for 30 seconds.'}[e.mode]
}
function valueString(mode,s){
  if(!s)return '—'
  if(mode==='hold')return s.a+' s'
  if(mode==='time')return s.a+' min'
  if(mode==='cardio')return s.a+' min'+(s.b?' · '+s.b+' km':'')
  return (Number(s.a)?s.a+' × ':'')+s.b+(Number(s.a)?'':' reps')
}
function setTable(item,i){
  const e=EX[item.ex],mode=e.mode
  const labels={lift:['kg','Reps'],body:['+kg','Reps'],cardio:['Min','km'],time:['Min'],hold:['Sec']}[mode]
  const old=prior(state.sessions,work(),e.id)
  return `<div class="sets ${labels.length===1?'single':''}">
  <div class="setrow labels"><span>Set</span><span>Previous</span>${labels.map(l=>'<span>'+l+'</span>').join('')}<span>Done</span></div>
  ${item.sets.map((s,j)=>{
    const field=(l,k)=>`<input aria-label="${e.name} set ${j+1} ${l}" inputmode="${l==='Reps'?'numeric':'decimal'}" enterkeyhint="${labels.length===2&&k==='a'?'next':'done'}" autocomplete="off" maxlength="9" value="${esc(s[k])}" data-set="${i}:${j}:${k}" placeholder="—">`
    return `<div class="setrow ${s.done?'done':''}">
    ${btn('removeSet:'+i+':'+j,String(j+1),'setnum','Remove set '+(j+1)+' of '+e.name)}
    <small>${valueString(mode,old[j])}</small>
    ${labels.map((l,n)=>field(l,n?'b':'a')).join('')}
    ${btn('done:'+i+':'+j,I('tick',20),'icon '+(s.done?'primary':'unchecked'),(s.done?'Uncheck':'Complete')+' set '+(j+1)+' of '+e.name)}</div>`
  }).join('')}</div>
  <div class="split gap">${btn('addSet:'+i,I('plus',17)+'Add set','soft grow')}${btn('previous:'+i,I('clock',18)+'Previous','muted')}</div>`
}
function sessionCard(item,i){
  const e=EX[item.ex]
  return `<section class="exercise section" data-row="${i}">
   <div class="row">
    ${btn('exerciseInfo:'+i,illustration(e)+'<span class="grow"><h2>'+e.name+'</h2><small>'+e.equipment+' · '+e.muscle+'</small></span>','row left grow','About '+e.name)}
    ${handle(e,i)}</div>
   ${setTable(item,i)}</section>`
}
function loadLabel(w){
  const t=total(w)
  return `<span>${num(t.volume)} kg</span><small>${countText(t.sets,'set')}</small>${I('next',16)}`
}
function workout(){
  const w=work()
  const fields=editing?`<div class="row gap">
   <label class="grow">Date<input type="date" id="workDate" max="${dayKey(Date.now())}" value="${editDate}"></label>
   <label class="grow">Duration (min)<input id="workMinutes" type="number" step="any" min="0" value="${editMinutes}"></label></div>`:''
  return backTop(w.name,editing?btn('saveEdit','Save','primary round'):btn('finish','Finish','primary round'))+fields+
   `<div class="workbar row">${editing?'<span class="label">Editing</span>':I('time',19)+'<b id="timer">'+elapsed()+'</b>'}
   <div class="grow"></div><button id="load" data-action="volume">${loadLabel(w)}</button></div>
   <div class="split">${btn('order',I('list',19)+'Exercise order','plain')}<small>${countText(w.list.length,'exercise')}</small></div>
   <span class="sort-status" role="status"></span><div class="sortable">${w.list.map(sessionCard).join('')}</div>
   ${btn(editing?'saveEdit':'finish',editing?'Save changes':'Finish workout','wide primary section')}
   ${editing?'':btn('cancelWorkout','Discard workout','wide muted gap')}`
}
function breakdown(w){
 const rows=Object.entries(total(w).by).sort((a,b)=>b[1]-a[1])
 return (rows.map(([m,v])=>`<div class="split gap"><h3>${m}</h3><span>${num(v)} kg</span></div><div class="track"><div style="width:${100*v/rows[0][1]}%"></div></div>`).join('')||'<p class="gap">No added weight logged.</p>')+
 '<p class="small section">External kg × reps, counted once under each exercise’s primary muscle group.</p>'
}
function recapView(){
 const w=state.sessions.find(s=>s.id===summaryId)
 const review=screenName==='review'
 const {records,changes,last}=recap(w,state.sessions),t=total(w)
 const details=w.list.map(item=>`<div class="item"><div class="grow"><h3>${EX[item.ex].name}</h3>
   <small>${item.sets.map(s=>valueString(EX[item.ex].mode,s)).join(' &nbsp;·&nbsp; ')}</small></div></div>`).join('')
 return `${review?backTop('Workout details'):'<div class="top">'+brand+I('tick',24)+'</div>'}
 <div class="panel"><div class="label">Workout complete</div><h1 class="display">${esc(w.name)}</h1><small>${prettyDate(w.start)}</small></div>
 <div class="section">${stats([[duration(w.seconds),'Duration'],[num(t.volume)+' <small>kg</small>','Volume'],[t.sets,'Sets']])}</div>
 <div class="head"><h2>New records</h2>${I('trophy')}</div>
 ${records.map(r=>`<div class="item"><div class="grow"><h3>${r.name}</h3><small>Previous best · ${r.before} ${r.unit}</small></div><b>${r.after} ${r.unit}</b></div>`).join('')||'<p>No new records. This session counts toward future bests.</p>'}
 <div class="head"><h2>Compared with last time</h2></div>
 ${changes.map(c=>`<div class="split gap"><span>${c.label}</span><b>${c.percent>0?'+':''}${c.percent}%</b></div>`).join('')||'<p>'+(last?'Volume, time and set count changed by less than 10%.':'First session for this routine. This is your baseline.')+'</p>'}
 <div class="head"><h2>Volume by muscle</h2></div>${breakdown(w)}
 <div class="head"><h2>Completed sets</h2></div>${details}
 ${foot(review?btn('historyEdit:'+w.id,I('edit')+'Edit workout','wide primary'):btn('history','History','wide soft grow')+btn('home','Done','wide primary grow'))}`
}

function calendar(){
  const y=month.getFullYear(),m=month.getMonth(),offset=(new Date(y,m,1).getDay()+6)%7
  const days=new Date(y,m+1,0).getDate(),logged=new Set(state.sessions.map(w=>w.date))
  const cells=Array.from({length:days},(_,i)=>{
    const date=dayKey(new Date(y,m,i+1)),today=date===dayKey(Date.now())
    return logged.has(date)?btn('date:'+date,i+1,'trained','Workouts on '+date):'<span class="'+(today?'today':'')+'">'+(i+1)+'</span>'
  })
  return `<section class="calendar">
  <div class="split"><h3>${month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h3>
  <div>${icon('month:-1','prev','Previous month')}${icon('month:1','next','Next month')}</div></div>
  <div class="calgrid">${[...'MTWTFSS'].map(d=>'<small>'+d+'</small>').join('')}${'<span></span>'.repeat(offset)}${cells.join('')}</div></section>`
}
function sessionRows(entries){
 return entries.map(w=>`<div class="item">${btn('review:'+w.id,
    '<h3>'+esc(w.name)+'</h3><small>'+prettyDate(w.start)+' · '+duration(w.seconds)+' · '+num(total(w).volume)+' kg</small>','grow left')}
    ${icon('historyEdit:'+w.id,'edit','Edit '+w.name)}</div>`).join('')||
    '<p class="empty">Finished workouts will appear here.</p>'
}
function profile(){
 const p=state.profile
 const body=`<section class="panel section"><div class="split"><h3>My details</h3>${icon('body','edit','Edit measurements')}</div>
 ${p.gender?'<p style="margin-bottom:14px">'+esc(p.gender)+'</p>':''}
 ${p.kg||p.age||p.cm?stats([[p.age||'—','Age'],[(p.kg||'—')+' <small>kg</small>','Weight'],[bmi(p),'BMI']]):btn('body','Add measurements '+I('right',17),'plain')}</section>`
 const recent='<div class="head"><h2>Recent workouts</h2>'+btn('history','View all '+I('next',16),'muted')+'</div>'+sessionRows(sorted(state.sessions).slice(0,3))
 return `<header class="top">${brand}</header>
 <div class="split title"><h1>Profile</h1>${btn('body','Settings '+I('edit',16),'soft round')}</div>
 <div class="label" style="margin-bottom:13px">All time</div>${sessionStats(state.sessions)}
 ${recent+body+calendar()}${nav('profile')}`
}
function historyView(){
 const entries=sorted(state.sessions).filter(s=>!selectedDate||s.date===selectedDate)
 return backTop('History')+
 (selectedDate?'<div class="split"><h3>'+prettyDate(entries[0].start)+'</h3>'+btn('history','All dates','soft')+'</div>':'')+
 '<section class="panel gap">'+sessionStats(entries)+'</section><div class="section">'+sessionRows(entries)+'</div>'
}
function bodyView(){
 const p=state.profile
 return backTop('Profile settings')+`<div class="stack gap">
 <label>Gender<select id="gender"><option value="">Not specified</option>${['Woman','Man','Non-binary','Other','Prefer not to say'].map(value=>'<option '+(p.gender===value?'selected':'')+'>'+value+'</option>').join('')}</select></label>
 ${[['age','Age (years)'],['cm','Height (cm)'],['kg','Weight (kg)']].map(([key,l])=>`<label>${l}<input id="${key}" type="number" step="any" min="0" placeholder="Optional" value="${p[key]??''}"></label>`).join('')}
 </div><div class="panel section"><div class="split"><h3>Body mass index</h3><b id="bmi">${bmi(p)}</b></div>
 <p class="small gap">Calculated from your weight and height. BMI doesn’t distinguish muscle from fat.</p></div>
 <p class="gap small">Only stored on this device.</p>`+foot(btn('saveBody','Save profile','wide primary'))
}
