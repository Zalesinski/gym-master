'use strict'
const $=s=>document.querySelector(s)
const app=$('#app'),sheet=$('#sheet')
const params=new URLSearchParams(location.search)
const native=window.GymJournal
const demo=!native&&params.get('demo')
const key='gym-master-v1'
let state,screenName='home',draft,editing,detailId,summaryId,selectedDate,month=new Date()
let filters={},noticeId,historyFrom='history',editMinutes,editDate,libraryScroll=0,dirty=false
const work=()=>editing||state.active
const elapsed=()=>duration(Math.max(0,Math.floor((Date.now()-state.active.start)/1000)))
function sample(page){
  state=seed()
  state.profile={kg:78.5,cm:181,age:29}
  const when=ago=>{const d=new Date();d.setDate(d.getDate()-ago);return +d-3600000}
  const weights={bench:80,incline:48,press:36,lateral:16,pushdown:24,row:64,lat:50,face:20,hammer:24,squat:95,rdl:80,legpress:150,curlleg:45,calf:60}
  for(const [i,ago] of [1,3,5,8,10,12,15,17,19,22,24,26,29,31].entries()){
    const s=startSession(state.routines[[2,1,0][i%3]],[],when(ago))
    s.seconds=(42+i%5*3)*60+16
    for(const entry of s.list)entry.sets=entry.sets.map((_,j)=>({a:weights[entry.ex]||0,b:10-j,done:true}))
    state.sessions.push(s)
  }
  draft=clone(state.routines[0])
  detailId='bench'
  if(page==='correct'){
    editing=clone(state.sessions[2])
    editDate=editing.date
    editMinutes=String(round(editing.seconds/60))
    page='work'
  }
  if((page==='work'&&!editing)||page==='summary'){
    const s=startSession(draft,state.sessions,Date.now()-(page==='summary'?3214:1102)*1000)
    s.list.forEach((v,i)=>v.sets.forEach((set,j)=>{set.done=page==='summary'||i===0&&j<2}))
    s.list[0].sets[1].a=82.5
    if(page==='summary'){
      s.seconds=3214
      summaryId=s.id
      state.sessions.unshift(s)
    }else state.active=s
  }
  screenName=page
}
function boot(){
  if(demo)sample(demo)
  else {
    const raw=native?native.load():localStorage.getItem(key)
    state=raw?JSON.parse(raw):seed()
    if(state.version!==1)throw Error('Unknown journal version')
    delete state.layout // v0.1 had a layout selector. All sessions now use Logbook.
  }
  draw()
}
function draw(){
  app.className='log'+(['home','work','edit','profile','library','body','summary','detail','review'].includes(screenName)?' dock':'')
  app.innerHTML=({home,edit:builder,library,detail:guide,work:workout,summary:recapView,review:recapView,profile,history:historyView,body:bodyView})[screenName]()
}

const clone=v=>JSON.parse(JSON.stringify(v))
function persist(changed){
  if(demo)return true
  try{
    if(native){
      // A routine/profile/draft change must not reserialize a user's entire history.
      const {sessions,...current}=state
      if(!native.save(JSON.stringify(current),changed?JSON.stringify(changed):''))throw Error('Storage write failed')
    }else localStorage.setItem(key,JSON.stringify(state))
    if($('#notice').classList.contains('storage-error')){
      $('#notice').classList.remove('storage-error')
      $('#notice').textContent=''
    }
    return true
  }catch(error){
    console.error(error)
    sheet.close()
    clearTimeout(noticeId)
    $('#notice').classList.add('storage-error')
    $('#notice').textContent='Could not save. Free device storage and try again.'
    return false
  }
}
function message(text){
  const n=$('#notice')
  if(n.classList.contains('storage-error'))return
  n.textContent=text
  clearTimeout(noticeId)
  noticeId=setTimeout(()=>n.textContent='',3600)
}
function go(name,y=0){
  sheet.close()
  if(!$('#notice').classList.contains('storage-error'))$('#notice').textContent=''
  screenName=name
  draw()
  window.scrollTo(0,y)
}
function openSheet(title,content){
  sheet.innerHTML='<div class="head"><h2>'+esc(title)+'</h2>'+icon('dismiss','close','Close')+'</div>'+content
  if(!sheet.open)sheet.showModal()
  sheet.scrollTop=0
}
function ask(title,body,action,label){
  openSheet(title,'<p>'+esc(body)+'</p><div class="stack section">'+btn(action,label,'primary wide')+btn('dismiss','Cancel','soft wide')+'</div>')
}
function menu(r){
  openSheet(r.name,btn('start:'+r.id,I('play')+'Start workout','left')+
    btn('edit:'+r.id,I('edit')+'Edit or rename','left')+
    (state.routines[0]!==r?btn('pin:'+r.id,I('pin')+'Move to top','left'):'')+
    btn('delete:'+r.id,I('trash')+'Delete routine','left'))
}
function showOrder(){
  openSheet('Workout order','<p>Drag the handles to reorder. Tap a name to jump to it.</p>'+orderRows(work().list,true)+btn('dismiss','Done','wide soft gap'))
}
const getBody=()=>({gender:$('#gender').value,...Object.fromEntries(['kg','cm','age'].map(k=>[k,$('#'+k).value===''?null:Number($('#'+k).value)]))})
function back(){
  if(sheet.open){sheet.close();return true}
  switch(screenName){
    case 'home':return false
    case 'body':case 'history':go('profile');break
    case 'review':go(historyFrom);break
    case 'detail':go('library',libraryScroll);break
    case 'library':go('edit');break
    case 'edit':
      if(dirty)ask('Discard changes?','The saved routine will stay as it was.','home','Discard changes')
      else go('home')
      break
    case 'work':
      if(editing)ask('Leave without saving?','Your original workout will stay in history.','leaveEdit','Leave without saving')
      else {persist();go('home')}
      break
    default:go('home')
  }
  return true
}
window.journalBack=back
function validateEntry(item,j){
  if(validSet(EX[item.ex].mode,item.sets[j]))return true
  message('Check set '+(j+1)+'. '+hint(EX[item.ex]))
  return false
}
function finish(){
  const w=state.active
  const logged=total(w).sets
  if(!logged)return message('Tap the box under Done to confirm a set first.')
  const skipped=w.list.reduce((a,i)=>a+i.sets.length,0)-logged
  ask('Finish workout?',countText(logged,'set')+' will be saved.'+(skipped?' Unchecked sets ('+skipped+') will be skipped.':''),'complete','Save workout')
}
function saveWorkout(){
  const w=clone(work())
  if(editing){
    if(!editDate||editDate>dayKey(Date.now())||editDate<'1900-01-01')return message('Choose a valid date up to today.')
    if(editMinutes===''||!Number.isFinite(+editMinutes)||+editMinutes<0||+editMinutes>525600)return message('Check the duration in minutes.')
    if(editDate!==w.date){
      const d=new Date(w.start),[year,m,day]=editDate.split('-').map(Number)
      d.setFullYear(year,m-1,day)
      w.start=Math.min(+d,Date.now())
      w.date=editDate
    }
    w.seconds=Math.round(Number(editMinutes)*60)
  }else w.seconds=Math.max(0,Math.floor((Date.now()-w.start)/1000))
  for(const item of w.list){
    item.sets=item.sets.filter(s=>s.done)
    if(item.sets.some(s=>!validSet(EX[item.ex].mode,s)))return message('Check the values in '+EX[item.ex].name+'.')
  }
  w.list=w.list.filter(i=>i.sets.length)
  if(!w.list.length)return message('Keep at least one completed set.')
  const before=state
  state={...state,active:editing?state.active:null,sessions:sorted([w,...state.sessions.filter(s=>s.id!==w.id)])}
  if(!persist(w)){state=before;return}
  if(editing){
    editing=null
    selectedDate=null
    month=new Date(w.start)
    go(historyFrom)
    message('Workout updated')
  }else{
    summaryId=w.id
    month=new Date(w.start)
    go('summary')
  }
}
function changeSet(action,i,j){
  const item=work().list[i],set=item.sets[j]
  if(action==='done'){
    if(!set.done&&!validateEntry(item,j))return
    set.done=!set.done
  }else if(action==='addSet'){
    const last=item.sets[item.sets.length-1]
    item.sets.push({...last,done:false})
  }else if(action==='removeSet'){
    if(item.sets.length<=1)return message('Uncheck the last set to skip this exercise.')
    return ask('Remove set '+(j+1)+'?',EX[item.ex].name,'drop:'+i+':'+j,'Remove set')
  }else {sheet.close();item.sets.splice(j,1)}
  if(!editing)persist()
  draw()
  if(action==='addSet')$('[data-set="'+i+':'+(item.sets.length-1)+':a"]').scrollIntoView({block:'nearest'})
}
function actionHandler(action){
  const [a,id,sub]=action.split(':'),i=Number(id),j=Number(sub)
  const r=state.routines.find(r=>r.id===id)
  const y=window.scrollY
  switch(a){
   case 'back':return back()
   case 'dismiss':return sheet.close()
   case 'home':case 'profile':case 'body':return go(a)
   case 'menu':return menu(r)
   case 'pin':state.routines=[r,...state.routines.filter(v=>v!==r)];persist();return go('home')
   case 'delete':return ask('Delete '+r.name+'?','Completed and active workouts will be kept.','confirmDelete:'+id,'Delete routine')
   case 'confirmDelete':state.routines=state.routines.filter(v=>v!==r);persist();return go('home')
   case 'new':case 'edit':
    draft=r?clone(r):{name:'',list:[]};dirty=false;filters={};go('edit')
    if(!r)$('#routineName').focus()
    return
   case 'saveRoutine':
    draft.name=draft.name.trim()
    if(!draft.name){$('#routineName').focus();return message('Name your routine.')}
    if(!draft.list.length)return message('Add at least one exercise.')
    if(draft.id)state.routines=state.routines.map(r=>r.id===draft.id?draft:r)
    else {draft.id=uid();state.routines.unshift(draft)}
    if(persist()){go('home');message('Routine saved')}
    return
   case 'remove':draft.list.splice(i,1);dirty=true;return draw()
   case 'setcount':
    openSheet(EX[draft.list[i].ex].name,'<label>Planned sets<input type="number" id="planned" min="1" max="99" value="'+draft.list[i].count+'"></label>'+btn('plan:'+i,'Apply','wide primary gap'))
    $('#planned').select()
    return
   case 'plan':{
    const n=Number($('#planned').value)
    if(!Number.isInteger(n)||n<1||n>99){$('#planned').setCustomValidity('Choose 1 to 99 sets.');return $('#planned').reportValidity()}
    draft.list[i].count=n;dirty=true;return go('edit',y)}
   case 'filter':
    openSheet(filterLabels[id],'<div class="search">'+I('search')+'<input autocomplete="off" type="search" data-filter="'+id+'" id="tagQuery" aria-label="Search '+filterLabels[id]+'" placeholder="Search '+filterLabels[id].toLowerCase()+'"></div><div class="choices">'+filterChoices(id)+'</div>')
    return $('#tagQuery').focus()
   case 'choose':
    filters[id]=sub==null?'':optionsFor(id)[j]
    return go('library')
   case 'library':filters={};return go('library')
   case 'reset':filters={};return go('library')
   case 'editReturn':return go('edit')
   case 'detail':libraryScroll=y;detailId=id;return go('detail')
   case 'pick':
    if(picked(id))draft.list=draft.list.filter(x=>x.ex!==id)
    else draft.list.push({ex:id,count:['lift','body'].includes(EX[id].mode)?3:1})
    dirty=true
    return go('library',screenName==='detail'?libraryScroll:y)
   case 'start':
    if(state.active)return ask('Workout already in progress','Resume '+state.active.name+' to finish or discard it before starting another.','resume','Resume workout')
    state.active=startSession(r,state.sessions)
    if(!persist()){state.active=null;return}
    editing=null
    return go('work')
   case 'resume':{
    editing=null
    go('work')
    const next=state.active.list.findIndex(x=>doneCount(x)<x.sets.length)
    if(next>0)document.querySelectorAll('.exercise')[next].scrollIntoView()
    return}
   case 'jump':
    sheet.close()
    return document.querySelectorAll('.exercise')[i].scrollIntoView()
   case 'order':return showOrder()
   case 'previous':{
    const e=EX[work().list[i].ex],sets=prior(state.sessions,work(),e.id)
    return openSheet(e.name,'<div class="label">Last workout</div>'+(sets.length?sets.map((s,k)=>'<div class="split gap"><span>Set '+(k+1)+'</span><b>'+valueString(e.mode,s)+'</b></div>').join(''):'<p class="gap">No earlier results for this exercise.</p>'))}
   case 'exerciseInfo':{
    const e=EX[work().list[i].ex]
    return openSheet(e.name,illustration(e,true)+'<p class="gap">'+e.description+'</p><p class="gap">'+hint(e)+'</p>')}
   case 'done':case 'removeSet':case 'drop':case 'addSet':return changeSet(a,i,j)
   case 'volume':return openSheet('Volume by muscle',breakdown(work()))
   case 'cancelWorkout':return ask('Discard workout?','This session and all its sets will be lost.','discard','Discard workout')
   case 'discard':state.active=null;persist();return go('home')
   case 'finish':return finish()
   case 'complete':return saveWorkout()
   case 'history':case 'date':selectedDate=id;return go('history')
   case 'month':month=new Date(month.getFullYear(),month.getMonth()+i,1);return draw()
   case 'review':historyFrom=screenName;summaryId=id;return go('review')
   case 'historyEdit':
    if(screenName!=='review')historyFrom=screenName
    editing=clone(state.sessions.find(s=>s.id===id))
    editDate=editing.date;editMinutes=String(round(editing.seconds/60))
    return go('work')
   case 'saveEdit':{
    const skipped=editing.list.reduce((n,x)=>n+x.sets.length-doneCount(x),0)
    if(total(editing).sets===0)return message('Keep at least one completed set.')
    if(skipped)return ask('Save changes?',countText(skipped,'unchecked set')+' will be removed.','complete','Save changes')
    return saveWorkout()}
   case 'leaveEdit':editing=null;return go(historyFrom)
   case 'saveBody':{
    const p=getBody()
    if(['kg','cm','age'].some(k=>$('#'+k).validity.badInput||p[k]!=null&&(p[k]<=0||p[k]>{kg:1500,cm:300,age:130}[k]))||p.age!=null&&!Number.isInteger(p.age))return message('Check the measurements. Age must be in whole years.')
    state.profile=p
    if(persist())go('profile')
    return}
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-action]')
  if(b)actionHandler(b.dataset.action)
})
document.addEventListener('input',e=>{
  const el=e.target
  if(el.id==='tagQuery')$('.choices').innerHTML=filterChoices(el.dataset.filter,el.value)
  if(el.id==='query'){
    filters.q=el.value
    $('#results').innerHTML=libraryRows()
  }
  if(el.id==='planned')el.setCustomValidity('')
  if(el.id==='routineName'){draft.name=el.value;dirty=true}
  if(el.id==='workDate')editDate=el.value
  if(el.id==='workMinutes')editMinutes=el.value
  if(['age','kg','cm'].includes(el.id))$('#bmi').textContent=bmi(getBody())
  if(el.dataset.set){
    const [i,j,k]=el.dataset.set.split(':'),item=work().list[i],s=item.sets[j]
    const v=el.value.replace(',','.')
    if(!/^\d*\.?\d*$/.test(v)){el.value=s[k];return}
    s[k]=v
    const row=el.closest('.setrow')
    if(s.done&&!validSet(EX[item.ex].mode,s)){
      s.done=false
      el.dataset.rechecking='yes'
      row.classList.remove('done')
      row.lastElementChild.className='icon unchecked'
      row.lastElementChild.setAttribute('aria-label','Complete set '+(+j+1)+' of '+EX[item.ex].name)
    }else if(el.dataset.rechecking&&validSet(EX[item.ex].mode,s)){
      s.done=true
      delete el.dataset.rechecking
      row.classList.add('done')
      row.lastElementChild.className='icon primary'
      row.lastElementChild.setAttribute('aria-label','Uncheck set '+(+j+1)+' of '+EX[item.ex].name)
    }
    $('#load').innerHTML=loadLabel(work())
    if(!editing)persist()
  }
})
document.addEventListener('focusin',e=>{if(e.target.dataset.set)e.target.select()})
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.id==='tagQuery'){
    e.preventDefault()
    const matches=document.querySelectorAll('.choices .choice')
    if(matches.length===2)matches[1].click()
    return
  }
  if(e.key!=='Enter'||!e.target.dataset.set)return
  e.preventDefault()
  const [i,j,k]=e.target.dataset.set.split(':')
  const next=k==='a'&&$('[data-set="'+i+':'+j+':b"]')
  if(next)next.focus()
  else e.target.blur()
})
setInterval(()=>{if(state?.active&&$('#timer'))$('#timer').textContent=elapsed()},1000)
try{boot()}catch(err){
  app.textContent='Could not open your journal. Your data has not been overwritten.'
  console.error(err)
}
