const test=require('node:test')
const assert=require('node:assert/strict')
global.EX=require('../web/catalog.js')
const art=require('../web/art.js')
const {total,recap,bmi,seed,startSession,prior,validSet,dayKey,duration}=require('../web/model.js')
const set=(a,b,done=true)=>({a,b,done})
const exercise=(ex,...sets)=>({ex,sets})
const workout=(id,start,...list)=>({id,rid:'a',list,start,seconds:600})
test('Every exercise and starter routine has complete metadata and an illustration',()=>{
 const library=Object.values(EX)
 assert.equal(library.length,75)
 for(const e of library){
  assert.ok(e.name&&e.equipment&&e.description&&e.types.length&&e.muscle)
  assert.match(art(e),/<img /)
  assert.ok(require('node:fs').statSync('web/media/exercises/'+e.id+'.jpg').size>1000)
  assert.ok(art(e,true).includes('exercises/'+e.id+'.jpg'))
  assert.doesNotMatch(art(e),/undefined|NaN/)
 }
 const state=seed()
 assert.equal(state.sessions.length,0)
 for(const r of state.routines)for(const item of r.list)assert.ok(EX[item.ex])
})
test('External volume counts completed sets once and excludes distance and time',()=>{
 const w=workout(1,1,exercise('bench',set(82.5,9),set(90,1,false)),exercise('pushup',set('',12)),
 exercise('plank',set(30,'')),exercise('pullup',set(10,4)),exercise('bike',set(20,8)))
 assert.deepEqual(total(w),{volume:782.5,sets:5,by:{Chest:742.5,Back:40}})
})
test('Previous uses latest earlier result across routines and respects subsequent corrections',()=>{
 const a=workout('1',100,exercise('bench',set(60,9)))
 const b=workout('2',200,exercise('bench',set(70,8)))
 b.rid='another'
 const sessions=[b,a]
 const current=startSession(seed().routines[0],sessions,300)
 assert.deepEqual(prior(sessions,b,'bench'),[set(60,9)])
 assert.deepEqual(current.list[0].sets[0],set(70,8,false))
 current.list[0].sets[0]=set(75,9)
 assert.equal(recap(current,sessions).records[0].before,70)
 b.list[0].sets[0].a=80
 assert.deepEqual(recap(current,sessions).records,[])
 assert.equal(current.list[0].sets[0].a,75)
})
test('First workout is baseline and comparisons use the same template ID',()=>{
 const a=workout('1',100,exercise('bench',set(80,10)))
 const b=workout('2',200,exercise('bench',set(88,10)))
 assert.equal(recap(a,[a,b]).records.length,0)
 assert.deepEqual(recap(b,[a,b]).changes,[{label:'Volume',percent:10}])
 b.list[0].sets[0].a=73
 assert.deepEqual(recap(b,[a]).changes,[])
})
test('Validation permits optional resistance and distance, requires reps or positive elapsed time',()=>{
 for(const [mode,a,b,ok] of [['lift',0,1,false],['lift','82.5','10',true],['lift','10',1.2,false],
 ['body','',8,true],['body',-1,1,false],['body','',0,false],['cardio',20,'',true],['time',0.5,'',true],
 ['cardio',0,4,false],['hold','.',2,false]])assert.equal(validSet(mode,set(a,b)),ok)
})
test('Time, local day and BMI formatting',()=>{
 assert.equal(duration(3605),'1:00:05')
 assert.equal(dayKey(new Date(2026,1,1,0,1)),'2026-02-01')
 assert.equal(bmi({cm:181,kg:78.5}),'24.0')
 assert.equal(bmi({}),'—')
})
