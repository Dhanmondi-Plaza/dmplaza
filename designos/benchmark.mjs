import {chromium} from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=path.dirname(fileURLToPath(import.meta.url))
const library=JSON.parse(fs.readFileSync(path.join(root,'library.json')))
const sizes=[[390,844],[1440,900],[320,740]]
const runs=[]
async function inspect([group,name,domain], [width,height]){
 const row={owned:library.slice(0,8).some(s=>s[1]===name),group,name,url:domain?'https://'+domain:null,width}
 if(!domain)return {...row,error:'No verified public page'}
 let browser
 try{
 browser=await chromium.launch({timeout:15000})
 const page=await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500})
 const response=await page.goto(row.url,{waitUntil:'domcontentloaded',timeout:22000})
 if(!response?.ok())throw Error('HTTP '+response?.status())
 await page.waitForTimeout(1600)
 const host=u=>new URL(u).hostname.replace(/^www\./,'')
 if(host(page.url())!==host(row.url))throw Error('Different host')
 const metrics=await page.evaluate(()=>{
 const body=document.body.innerText.trim()
 if(body.length<75||/just a moment|access denied|verify you are human|security checkpoint|captcha|checking your browser|domain is for sale/i.test(document.title+' '+body.slice(0,180)))return null
 const visible=e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&e.offsetWidth>0&&e.offsetHeight>0&&e.getBoundingClientRect().right>0&&e.getBoundingClientRect().left<innerWidth
 const all=q=>Array.from(document.querySelectorAll(q)).filter(visible)
 const controls=all('a[href],button,input:not([type=hidden]),select,[role=button]').filter(e=>!e.disabled)
 const label=e=>[e.innerText,e.getAttribute('aria-label'),e.getAttribute('title'),e.querySelector('img')?.alt,e.labels?.[0]?.innerText,e.placeholder].filter(Boolean).join(' ').trim()
 const ratio=(arr,f)=>arr.length?Math.round(100*arr.filter(f).length/arr.length):0
 const copy=all('p,li,h2,h3,label').filter(e=>e.innerText.trim().length>15)
 const actions=controls.filter(e=>/order|book|reserve|inquir|request|contact|explore|view|browse|visit|call|directions|shop|menu|specials|sign up|appointment|check.in|find|park now|get started|updates|plan your|schedule|see all|quote|tell us/i.test(label(e))||/^tel:/.test(e.getAttribute('href')||''))
 const hit=e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return y>0&&y<innerHeight&&e.contains(document.elementFromPoint(x,y))}
 const m={overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),heading:all('h1').length,readable:ratio(copy,e=>parseFloat(getComputedStyle(e).fontSize)>=16),targets:ratio(controls,e=>e.offsetWidth>=44&&e.offsetHeight>=44),named:ratio(controls,e=>!!label(e)),actions:actions.length,early:actions.some(hit),location:/queens|jamaica|hillside|directions|location|address|find us|visit us/i.test(body),hours:/[0-9]\s*(am|pm)\b|hours|24\/7|coming soon|opening date|opening early/i.test(body),price:/\$\s*\d|insurance|self.pay/i.test(body),controls:controls.length}
 return m
 })
 if(!metrics)throw Error('Insufficient text or challenge')
 const m=metrics
 const parts=[m.overflow<=2?15:0,m.heading===1?10:0,m.readable*.15,m.targets*.15,m.named*.1,m.actions?10:0,m.early?10:0,m.location?5:0,m.hours?5:0,m.price?5:0].map(x=>Math.round(x*10)/10)
 if(process.env.CAPTURE)await page.screenshot({path:'shots/'+library.findIndex(s=>s[1]===name)+'-'+width+'.jpg',quality:55,timeout:5000}).catch(()=>{})
 return {...row,m,parts,score:Math.round(parts.reduce((a,b)=>a+b,0))}
 }catch(e){return {...row,error:e.message.split('\n')[0].slice(0,80)}}
 finally{if(browser)await Promise.race([browser.close().catch(()=>{}),new Promise(r=>setTimeout(r,2000))])}
}
if(process.env.CAPTURE)fs.mkdirSync('shots',{recursive:true})
const previous=path.join(root,'latest.json')
const prior=fs.existsSync(previous)?JSON.parse(fs.readFileSync(previous)):null
const jobs=library.flatMap(site=>sizes.map(size=>[site,size]))
await Promise.all(Array.from({length:3},async()=>{while(jobs.length){
 const job=jobs.shift()
 const r=await inspect(...job)
 const old=prior?.runs.find(t=>t.name===r.name&&t.url===r.url&&t.width===r.width)
 if(old?.score!=null)r.previous=old.score
 runs.push(r)
 console.log(r.name,r.width,r.score??r.error)
}}))
runs.sort((a,b)=>library.findIndex(t=>t[1]===a.name)-library.findIndex(t=>t[1]===b.name)||a.width-b.width)
if(sizes.some(([w])=>runs.filter(t=>t.width===w&&t.owned&&t.score!=null).length<5||runs.filter(t=>t.width===w&&!t.owned&&t.score!=null).length<12))throw Error('Coverage dropped. Preserve prior report and investigate.')
fs.writeFileSync(previous,JSON.stringify({date:new Date().toISOString(),previousDate:prior?.date,runs}))
