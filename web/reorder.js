'use strict'
// Use pointer events for WebView touch and mouse input. Only handles block vertical scrolling.
;(()=>{
  let drag=null
  function move(from,to,container,keyboard=false){
    const live=screenName==='work'
    const list=live?work().list:draft.list
    if(from===to||!list[from]||!list[to])return
    const inSheet=sheet.contains(container)
    const sheetY=sheet.scrollTop
    const [item]=list.splice(from,1)
    list.splice(to,0,item)
    if(live){
      if(!editing)persist()
    }else dirty=true
    draw()
    if(inSheet){
      showOrder()
      sheet.scrollTop=sheetY
    }
    const root=inSheet?sheet:app
    const moved=root.querySelector('[data-drag="'+to+'"]')
    if(keyboard)moved.focus({preventScroll:true})
    moved.scrollIntoView({block:'nearest'})
    const status=root.querySelector('.sort-status')
    status.textContent=EX[item.ex].name+' is now number '+(to+1)
  }

  function tick(){
    const d=drag
    if(!d||!d.active)return
    if(!d.list.isConnected||(d.modal&&!sheet.open))return finish(false)
    const frame=d.modal?sheet.getBoundingClientRect():{top:0,bottom:innerHeight}
    const top=frame.top+(d.modal?0:($('.workbar')?.offsetHeight||0))
    const bottom=frame.bottom-(d.modal?0:($('.foot')?.offsetHeight||0))
    const step=d.y<top+50?-1:d.y>bottom-50?1:0
    if(step){
      if(d.modal)sheet.scrollTop+=step*9
      else window.scrollBy(0,step*9)
    }
    const rows=[...d.list.querySelectorAll(':scope > [data-row]')]
    const rect=d.list.getBoundingClientRect()
    d.ghost.style.transform='translateY('+(d.y-rect.top-d.offset)+'px)'
    let to=d.from
    for(let i=0;i<rows.length;i++){
      if(i===d.from)continue
      const box=rows[i].getBoundingClientRect()
      // Enter a row from either edge, even if it contains a long set table.
      const inset=Math.min(26,box.height/3)
      if(i<d.from&&d.y<=box.bottom-inset){to=i;break}
      if(i>d.from&&d.y>=box.top+inset)to=i
    }
    if(d.to!==to){
      d.marker?.classList.remove('before-drop','after-drop')
      d.marker=rows[to]
      d.to=to
      if(to!==d.from)d.marker.classList.add(to<d.from?'before-drop':'after-drop')
    }
    d.frame=requestAnimationFrame(tick)
  }

  function finish(drop){
    const d=drag
    if(!d)return
    drag=null
    cancelAnimationFrame(d.frame)
    d.ghost?.remove()
    d.marker?.classList.remove('before-drop','after-drop')
    d.row.classList.remove('moving')
    if(d.handle.hasPointerCapture(d.pointer))d.handle.releasePointerCapture(d.pointer)
    if(drop&&d.active&&d.list.isConnected&&(!d.modal||sheet.open))move(d.from,d.to,d.list)
  }
  document.addEventListener('pointerdown',ev=>{
    const handle=ev.target.closest('[data-drag]')
    if(!handle||ev.button!==0||!ev.isPrimary||drag)return
    const row=handle.closest('[data-row]')
    const list=handle.closest('.sortable')
    const from=Number(handle.dataset.drag)
    ev.preventDefault()
    document.activeElement?.blur()
    handle.setPointerCapture(ev.pointerId)
    drag={from,to:from,row,list,handle,pointer:ev.pointerId,modal:sheet.contains(row),
      start:ev.clientY,y:ev.clientY,offset:ev.clientY-handle.getBoundingClientRect().top+6}
  })
  document.addEventListener('pointermove',ev=>{
    const d=drag
    if(!d||ev.pointerId!==d.pointer)return
    d.y=ev.clientY
    if(d.active||Math.abs(d.y-d.start)<5)return
    d.active=true
    d.ghost=document.createElement('div')
    d.ghost.className='drag-preview'
    d.ghost.setAttribute('aria-hidden','true')
    d.ghost.textContent=d.row.querySelector('h2,h3').textContent
    // Keep the placeholder in normal flow. Only the preview follows the pointer.
    d.list.append(d.ghost)
    d.row.classList.add('moving')
    tick()
  })
  document.addEventListener('pointerup',ev=>{
    if(drag?.pointer!==ev.pointerId)return
    if(drag.active){cancelAnimationFrame(drag.frame);drag.y=ev.clientY;tick()}
    finish(true)
  })
  for(const name of ['pointercancel','lostpointercapture']){
    document.addEventListener(name,ev=>{if(drag?.pointer===ev.pointerId)finish(false)})
  }
  window.addEventListener('blur',()=>finish(false))
  document.addEventListener('keydown',ev=>{
    if(ev.key==='Escape')finish(false)
    const handle=ev.target.closest('[data-drag]')
    if(!handle||!['ArrowUp','ArrowDown'].includes(ev.key))return
    ev.preventDefault()
    const from=Number(handle.dataset.drag)
    move(from,from+(ev.key==='ArrowDown'?1:-1),handle.closest('.sortable'),true)
  })
})()
