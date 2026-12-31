import {chromium} from 'playwright-core'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {GET}=await import('data:text/javascript;base64,'+readFileSync('app/preview-studio/route.js').toString('base64'))
const url='https://studio.test/preview-studio'
process.env.VERCEL_ENV='production'
assert.equal((await GET(new Request(url+'?op=lab'))).status,404)
process.env.VERCEL_ENV='preview'
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-gpu']})
try{
for(const width of [320,390,1440]){
 const p=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await p.route('**/*',async r=>{
  if(!r.request().url().startsWith(url))return r.abort()
  const res=await GET(new Request(r.request().url()))
  await r.fulfill({status:res.status,contentType:res.headers.get('content-type'),body:await res.text()})
 })
 const check=async label=>{
  if(process.env.CAPTURE)await p.screenshot({path:label+width+'.jpg'})
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label)
 }
 await p.goto(url)
 await p.click('#dosOpen')
 await p.click('#editView')
 await p.waitForURL('**/*edit=1')
 const frame=p.frameLocator('iframe[title=Editable]')
 await frame.locator('.screen').waitFor()
 await check('studio')
 const upload=async (name,html)=>p.setInputFiles('#html',{name,mimeType:'text/html',buffer:Buffer.from(html)})
 await upload('first.html','<style>h1{font-size:24px}</style><h1>Hello</h1><button class="action">Begin</button><button class="action" style="font-size:20px">Next</button><script>parent.test=1</script><img src="/test" onerror="parent.test=1">')
 await frame.locator('h1').click()
 assert(!await p.evaluate(()=>window.test))
 await p.selectOption('[aria-label="font-size"]','32px')
 assert.equal(await frame.locator('h1').evaluate(x=>getComputedStyle(x).fontSize),'32px')
 await p.click('#compare')
 await check('pair')
 await p.click('#undo')
 assert.equal(await frame.locator('h1').evaluate(x=>getComputedStyle(x).fontSize),'24px')
 await frame.getByText('Next').click()
 p.once('dialog',d=>d.accept())
 await p.click('#reuse')
 assert.equal(await frame.getByText('Begin').evaluate(x=>getComputedStyle(x).fontSize),'20px')
 await p.click('#undo')
 assert.notEqual(await frame.getByText('Begin').evaluate(x=>getComputedStyle(x).fontSize),'20px')
 await p.click('#baseline')
 await upload('second.html','<h1 style="font-size:40px">Different</h1>')
 await frame.getByText('Different').click()
 await p.click('#audit')
 assert.match(await p.innerText('#notes'),/differs/)
 await p.selectOption('[aria-label="font-size"]','32px')
 await p.click('#accept')
 await p.reload()
 await p.click('[data-page=memory]')
 assert.match(await p.innerText('#list'),/second.html/)
 await p.selectOption('#product','PuckRated')
 assert.doesNotMatch(await p.innerText('#list'),/second.html/)
 await p.fill('#search','xGF')
 await check('memory')
 await p.selectOption('#product','Saireen Medical')
 assert.match(await p.innerText('#list'),/Directions/)
 const capture=await p.screenshot()
 await p.click('[data-page=review]')
 await p.setInputFiles('#files',['a','b'].map(name=>({name:name+'.png',mimeType:'image/png',buffer:capture})))
 await p.getByText(/0.0% of sampled/).waitFor()
 await check('review')
 await p.fill('#screen','Example')
 await p.fill('#why','Density')
 await p.selectOption('#verdict','avoid')
 await p.click('#save')
 await p.locator('#list img').waitFor()
 await p.reload()
 await p.selectOption('#product','Saireen Medical')
 await p.locator('#list img').waitFor()
 await p.click('[data-page=review]')
 await p.evaluate(()=>{
  navigator.mediaDevices.getDisplayMedia=async()=>{
   const c=document.createElement('canvas'),ctx=c.getContext('2d')
   const stream=c.captureStream(25)
   let i=0
   const t=setInterval(()=>{ctx.fillStyle=i++%2?'red':'black';ctx.fillRect(0,0,300,150);if(i>30)clearInterval(t)},40)
   return stream
  }
 })
 await p.click('#record')
 await p.waitForTimeout(850)
 await p.click('#stop')
 await p.locator('video').evaluate(v=>v.play())
 await p.getByText(/frame pairs/).waitFor()
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 await p.close()
}
}finally{await browser.close()}