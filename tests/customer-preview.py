"""Run from the repo root with Playwright and Chromium. All requests are local fixtures."""
from pathlib import Path
from os import getenv
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,parse_qs

ROOT = "http://localhost/preview-studio"

def fixture(route):
    url=urlparse(route.request.url)
    if url.netloc!="localhost":
        return route.abort()
    if url.path=="/preview-studio":
        params=parse_qs(url.query)
        if "op" in params: return route.fulfill(json={"build":"__BUILD__"})
        path="redesign" if params.get("pearl")==["redesign"] else "studio"
        return route.fulfill(path=f"app/preview-studio/{path}.html",content_type="text/html")
    path=Path("public"+url.path)
    if path.is_file() and Path("public").resolve() in path.resolve().parents:
        return route.fulfill(path=path)
    route.abort()

def run(browser,width,height,lang):
    p=browser.new_page(viewport=dict(width=width,height=height))
    errors=[]
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.route("**/*",fixture)
    p.set_default_timeout(4500)
    p.clock.set_fixed_time("2026-12-30T04:30:00Z")
    p.goto(f"{ROOT}?app=home&lang={lang}")
    def click(key,val):
        p.locator(f""".screen button[onclick="act('{key}',{val})"]""").first.click()
    def cta():
        p.locator(".foot button").click()
    def check(name):
        assert p.evaluate("""() => {
          const a=document.querySelector("article"),f=document.querySelector(".foot")||document.querySelector("nav")
          if(document.documentElement.scrollWidth>innerWidth||a.scrollWidth>a.clientWidth||a.getBoundingClientRect().bottom>f.getBoundingClientRect().top+1)return false
          const b=f.querySelector('button'),r=b.getBoundingClientRect()
          return r.height>=43 && r.bottom<=innerHeight && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
        }"""),(name,width,lang)
        if getenv("EVIDENCE"):
            p.screenshot(path=f"{getenv('EVIDENCE')}/{width}-{lang}-{name}.png")
    def content():
        return p.locator(".screen").inner_text()
    check("home")
    click("page",8)
    check("parking")
    click("hours",2)
    assert p.evaluate("document.activeElement.getAttribute('aria-pressed')")=="true"
    cta()
    check("review")
    assert "QA1221" in content()
    if lang=="en": assert "$10.00" in content() and "Dec 30, 1:30 AM" in content()
    cta()
    p.reload()
    check("pass")
    assert "B02" in content() and "QA1221" in content()
    cta()
    click("hours",1)
    cta()
    check("extension")
    if lang=="en": assert "$5.00" in content() and "2:30 AM" in content()
    cta()
    p.reload()
    assert p.evaluate("historyData.pass.charges")==[2,1]
    if lang=="en": assert "$15.00" in content()
    check("receipt")
    click("page",10)
    click("page",1)
    click("id",1)
    check("pearl")
    click("tea",1)
    click("size",1)
    click("sugar",25)
    click("ice",5)
    click("qty",2)
    check("custom")
    cta()
    check("bag")
    if lang=="en": assert "$14.00" in content()
    p.reload()
    click("page",2)
    assert p.evaluate("draft()")==dict(id=1,qty=2,tea=1,size=1,sugar=25,ice=5)
    cta()
    cta()
    check("pickup")
    click("page",10)
    p.reload()
    check("activity")
    assert "B02" in content() and "Pearl & Leaf" in content()
    click("page",0)
    click("id",1)
    click("tea",2)
    cta()
    assert p.evaluate("historyData.order.tea===1 && historyData.bag.tea===2")
    cta()
    assert p.evaluate("s.page===4 && historyData.order.status===0")
    cta()
    check("ready")
    cta()
    assert p.evaluate("historyData.order.status===2")
    click("page",3)
    click("remove",1)
    assert p.evaluate("!historyData.bag")
    click("page",0)
    click("page",8)
    cta()
    cta()
    p.clock.set_fixed_time("2026-12-30T09:00:00Z")
    cta()
    assert p.evaluate("historyData.pass.charges.length===2 && !activePass()")
    check("expired")
    cta()
    assert p.evaluate("!historyData.pass")
    p.click("#exitDemo")
    p.select_option("#business",index=2)
    for n in range(1,6):
        p.select_option("#scenario",index=n)
        assert not p.locator(".foot").count()
        p.locator("article .cta").first.click()
        assert p.locator(".foot").count()==3
    p.select_option("#profile",index=1)
    assert p.evaluate("!historyData.order")
    p.select_option("#profile",index=0)
    assert p.evaluate("historyData.order.status===2")
    p.click("#restart")
    assert p.evaluate("!historyData.order && !historyData.bag && !historyData.pass")
    p.select_option("#business",index=7)
    p.locator('.ios .foot button').click()
    assert p.locator('article').count()==3
    assert all("QA1221" in v for v in p.locator('article').all_inner_texts())
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('article')].every(a=>a.scrollWidth<=a.clientWidth)")
    if getenv("EVIDENCE") and width==1440:
        p.screenshot(path=f"{getenv('EVIDENCE')}/compare.png",full_page=True)
    assert not errors,errors
    print("Passed",width,lang,flush=True)
    p.close()

def recipe(browser):
    p=browser.new_page(viewport=dict(width=390,height=844))
    p.route("**/*",fixture)
    p.set_default_timeout(6000)
    p.goto(ROOT+"?app=pearl&lang=bn")
    for key,value in [("tea",2),("size",1),("qty",2),("ice",5),("sugar",75)]:
        p.locator(f""".screen button[onclick="act('{key}',{value})"]""").first.click()
    p.click("a.mixlink")
    assert p.locator("#tea").evaluate("e=>e.selectedIndex")==2
    assert p.input_value("#ice")=="5" and p.input_value("#sweet")=="75"
    p.select_option("#tea",index=1)
    p.fill("#sweet","25")
    p.fill("#ice","3")
    p.click("#saveMix")
    p.click("#tryApp")
    p.wait_for_selector(".pour")
    assert p.evaluate("s.qty===2 && s.size===1 && s.tea===1 && s.ice===3 && s.sugar===25 && lang.value==='bn'")
    p.click("#toggleLang")
    assert "Matcha milk tea" in p.locator(".screen").inner_text()
    p.close()
    print("Saved mix passed")

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=getenv("CHROMIUM"),args=["--enable-unsafe-swiftshader"])
    for w,h in [(390,844),(320,640),(1440,960)]:
        for language in ["en","bn"]:
            run(browser,w,h,language)
    recipe(browser)
    browser.close()
