'use strict'
// Each exercise has an offline illustration named for its stable catalog ID.
const pairImages=new Set(['ohp','squat','lateral'])
function illustration(e,large=false) {
  const pair=pairImages.has(e.id)
  const alt=e.name+' · '+e.muscle+' highlighted'+(pair?' · start and finish':'')
  return `<span class="art${large?' big':''}${pair?' pair':''}"><img src="media/exercises/${e.id}.jpg" alt="${alt}" loading="${large?'eager':'lazy'}" decoding="async" draggable="false"></span>`
}
if(typeof module!=='undefined')module.exports=illustration
