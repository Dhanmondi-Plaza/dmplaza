const {chromium}=require('playwright-core'),fs=require('fs');
(async()=>{let b=await chromium.launch({executablePath:process.env.CHROME_PATH});
try{for(let width of [320,390,1440])for(let lang of ['en','bn']){
let p=await b.newPage({viewport:{width,height:width===320?640:900}});p.setDefaultTimeout(2200);
p.on('pageerror',e=>console.log(e.message.slice(0,95)));
await p.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({contentType:'text/html',body:fs.readFileSync(r.request().url().includes('preview-studio')?'app/preview-studio/studio.html':'public/index.html')}):r.abort());
await p.goto('http://localhost/preview-studio?app=events&lang='+lang);
let a=p.locator('article').first(), click=t=>a.getByText(t,{exact:true}).click(),bn=lang==='bn';
let check=async()=>{if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1||[...document.querySelectorAll('article')].some(a=>a.scrollWidth>a.clientWidth+1)))throw Error('overflow')};
console.log(width,lang,(await a.innerText()).slice(0,62));await check();
await click(bn?'১৫০+':'150+');await a.locator('input').fill('2027-04-05');await click(bn?'নাশতা':'Snacks');await click(bn?'অনুরোধ দেখুন':'Review inquiry');await check();
if(!(await a.innerText()).includes(bn?'২০২৭-০৪-০৫':'2027-04-05'))throw Error('date');
await click(bn?'স্থানীয়ভাবে পরীক্ষা করুন':'Test locally');await a.getByText(/Test complete|পরীক্ষা শেষ/).waitFor();await click(bn?'পরিবর্তন করুন':'Edit inquiry');
if(await a.locator('input').inputValue()!=='2027-04-05')throw Error('edit');
await p.goto('http://localhost/');if(bn)await p.locator('[data-lang=bn]').first().evaluate(el=>el.click());
if(await p.locator('.biz-site-link[href^="/meridian-hill"]').getAttribute('href')!=='/meridian-hill?lang='+lang||await p.locator('form[data-preview]').count()!==1)throw Error('preview routing');await p.close()
}}finally{await b.close()}})()