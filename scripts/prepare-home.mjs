import {mkdir,readFile,writeFile} from 'node:fs/promises';
await mkdir('public',{recursive:true});
let html=await readFile('index.html','utf8');
if(process.env.VERCEL_ENV==='preview'){
  html=html.replace('action="/api/homepage"','action="#" data-preview')
    .replace('<div class="nform-fields">','<p role="status">Preview only. No details will be sent.</p>$&')
    .replace("if (button.disabled || !form.reportValidity()) return;", "$&\n    if(form.hasAttribute('data-preview')){error.textContent=siteT('Preview only. No details will be sent.');return;}");
}
await writeFile('public/index.html',html);
