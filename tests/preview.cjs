const { chromium }=require('playwright-core')
const { pathToFileURL }=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
 const page=await b.newPage({viewport:{width:400,height:830}})
 page.on('pageerror',err=>console.error(err))
 const url=pathToFileURL(require('path').resolve('web/index.html')).href
 for(const name of process.argv.slice(2)){
  await page.goto(url+'?demo='+name)
  await page.waitForSelector('main button')
  await page.evaluate(async()=>{ await document.fonts.ready; await Promise.all([...document.images].filter(el=>el.getBoundingClientRect().top<innerHeight).map(el=>el.decode())) })
  await page.screenshot({path:'docs/'+name+'.png'})
 }
 }finally{await b.close()}
})()
