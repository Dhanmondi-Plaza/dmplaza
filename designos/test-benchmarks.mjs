import {chromium} from 'playwright-core'
import {readFileSync} from 'node:fs'
const {GET}=await import('data:text/javascript;base64,'+readFileSync('app/preview-studio/route.js').toString('base64'))
import assert from 'node:assert/strict'
const url='https://studio.test/preview-studio'
process.env.VERCEL_ENV='production'
assert.equal((await GET(new Request(url+'?op=benchmarks'))).status,404)
process.env.VERCEL_ENV='preview'
const b=await chromium.launch()
try{
for(const width of [320,390,1440]){
 const p=await b.newPage({viewport:{width,height:850}})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',async route=>{
 const u=route.request().url()
 if(!u.startsWith(url))return route.abort()
 const res=await GET(new Request(u))
 return route.fulfill({status:res.status,contentType:res.headers.get('content-type'),body:await res.text()})
 })
 await p.goto(url)
 await p.locator('#dosOpen').click()
 await p.locator('#dosPanel a[href*="benchmarks"]').click()
 await p.locator('#pair .big').first().waitFor()
 assert.equal(await p.locator('#rows tr').count(),JSON.parse(readFileSync('designos/library.json')).length)
 await p.keyboard.press('Tab')
 for(const w of [320,1440,390]){
 await p.locator('[data-w="'+w+'"]').click()
 for(const n of [0,1,2,3,4,5,6,7]){
 await p.locator('[data-i="'+n+'"]').click()
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 }}
 await p.locator('[data-i="2"]').click()
 await p.selectOption('#peer',{label:'Tangra'})
 assert.match(await p.innerText('#pair'),/Tangra/)
 assert.equal(await p.locator('.line').count(),10)
 console.log(width,await p.innerText('#pair'),errors)
 assert.equal(errors.length,0)
 await p.close()
}
}finally{await b.close()}