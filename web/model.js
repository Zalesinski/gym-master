'use strict'
// A session owns its exercise order and values. Routines are only templates.
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,10)
const pad = n => String(n).padStart(2,'0')
function dayKey(t) {
  const d=new Date(t)
  return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
}
function duration(s) {
  const m=Math.floor(s/60)
  return (m>=60 ? Math.floor(m/60)+':' : '') + pad(m%60)+':'+pad(s%60)
}
function seed() {
  const templates=[
    ['Push day','push',['bench','incline','press','lateral','pushdown']],
    ['Pull day','pull',['pullup','row','lat','face','hammer']],
    ['Leg day','legs',['squat','rdl','legpress','curlleg','calf']],
    ['Full body','full',['dead','pushup','goblet','cableRow','plank']],
    ['Cardio & mobility','run',['tread','dog','warrior','child']]
  ]
  return {version:1,profile:{},active:null,sessions:[],routines:templates.map(([name,id,list])=>({
    name,id,list:list.map(ex=>({ex,count:['tread','dog','warrior','child'].includes(ex)?1:3}))
  }))}
}
const sorted = sessions=>[...sessions].sort((a,b)=>b.start-a.start)
function prior(sessions,work,ex) {
  return sorted(sessions).find(s=>s.id!==work.id&&s.start<work.start&&s.list.some(i=>i.ex===ex&&i.sets.some(s=>s.done)))?.list.find(i=>i.ex===ex)?.sets.filter(s=>s.done)||[]
}
function startSession(routine,sessions,start=Date.now()) {
  const w={id:uid(),rid:routine.id,name:routine.name,start,date:dayKey(start),seconds:0,list:[]}
  w.list=routine.list.map(({ex,count})=>{
    const old=prior(sessions,w,ex)
    return {ex,sets:Array.from({length:count},(_,i)=>({a:'',b:'',...(old[i]||{}),done:false}))}
  })
  return w
}
const round=n=>Math.round(n*100)/100
const doneCount=i=>i.sets.filter(s=>s.done).length
function total(work) {
  const by={},result={volume:0,sets:0,by}
  for(const item of work.list) {
    const {mode,muscle}=EX[item.ex]
    for(const s of item.sets) if(s.done) {
      result.sets++
      if(mode==='lift'||mode==='body') {
        const load=Number(s.a)*Number(s.b)
        if(load>0) by[muscle]=round((by[muscle]||0)+load)
        result.volume=round(result.volume+load)
      }
    }
  }
  return result
}
function recap(work,sessions) {
  const past=sorted(sessions.filter(s=>s.id!==work.id&&s.start<work.start))
  const last=past.find(s=>s.rid===work.rid)
  const records=[],changes=[]
  for(const {ex,sets} of work.list){
    const history=past.flatMap(s=>s.list.filter(i=>i.ex===ex).flatMap(i=>i.sets.filter(s=>s.done)))
    const now=sets.filter(s=>s.done)
    if(!history.length||!now.length) continue
    const {mode,name}=EX[ex]
    const metrics={lift:[['a','kg']],body:[['b','reps'],['a','kg added']],hold:[['a','sec']],cardio:[['b','km']],time:[['a','min']]}
    for(const [key,unit] of metrics[mode]){
      const best=values=>values.reduce((m,s)=>Math.max(m,Number(s[key])),0)
      const before=best(history),after=best(now)
      if(after>before) records.push({name,before,after,unit})
    }
  }
  if(last) {
    const a=total(work),b=total(last)
    for(const [label,x,y] of [['Volume',a.volume,b.volume],['Duration',work.seconds,last.seconds],['Sets',a.sets,b.sets]]) {
      const percent=y?Math.round((x-y)*100/y):0
      if(y>0&&Math.abs(x-y)*10>=y)changes.push({label,percent})
    }
  }
  return {records,changes,last}
}
function validSet(mode,s) {
  const valid=(v,max,whole=false)=>Number(v)>0&&Number(v)<=max&&(!whole||Number.isInteger(Number(v)))
  const blank=v=>v===''||v==null
  if(mode==='hold')return valid(s.a,86400)
  if(mode==='time')return valid(s.a,1440)
  if(mode==='cardio')return valid(s.a,1440)&&(blank(s.b)||valid(s.b,10000))
  return (mode==='body'&&(blank(s.a)||Number(s.a)===0)||valid(s.a,10000))&&valid(s.b,100000,true)
}
function bmi({kg,cm}) {return kg>0&&cm>0?(kg/((cm/100)**2)).toFixed(1):'—'}
if(typeof module!=='undefined')module.exports={total,recap,bmi,seed,startSession,prior,validSet,dayKey,duration}
