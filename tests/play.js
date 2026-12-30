// Plays the game in a browser: win, loss, boosters, levels, saved progress. Needs Playwright. Usage: node tests/play.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const errs=[],p=await b.newPage({viewport:{width:390,height:780},reducedMotion:'reduce',hasTouch:true});p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'../index.html')).href);await p.click('[data-a=close]');
const dlg=()=>p.evaluate(()=>document.getElementById('dlg').open&&document.getElementById('dlg').querySelector('h2').textContent);
const play=async(max)=>{for(let i=0;i<max;i++){if(await dlg())break;const q=await p.evaluate(()=>{const m=haat.best(),r=document.getElementById('board').getBoundingClientRect(),s=haat.size();return m.slice(0,2).map(c=>[r.left+(c[1]+.5)*s,r.top+(c[0]+.5)*s])});
 if(i%2){await p.mouse.click(...q[0]);await p.mouse.click(...q[1])}else{await p.mouse.move(...q[0]);await p.mouse.down();await p.mouse.move(...q[1],{steps:3});await p.mouse.up()}
 await p.waitForFunction(()=>!haat.busy()||document.getElementById('dlg').open)}return dlg()};
const chk=()=>p.evaluate(()=>({domTiles:document.querySelectorAll('.t').length,coins:document.getElementById('wal').textContent,lv:haat.state().lv,left:haat.state().left}));
console.log('L1 tap+swipe:',await play(40),await chk());await p.screenshot({path:require('path').join(require('os').tmpdir(),'haat-win.png')});await p.click('[data-a=next]');
const mv=await p.evaluate(()=>haat.state().left);
await p.click('#b-shuffle');await p.waitForTimeout(350);await p.click('#b-mallet');console.log('mallet armed/disabled ok',await chk());
await p.evaluate(()=>{haat.state().left=1;haat.state().orders={0:99}});await p.keyboard.press('Escape');if(await p.$('#b-mallet.on'))await p.click('#b-mallet');
console.log('forced loss:',await play(2));await p.screenshot({path:require('path').join(require('os').tmpdir(),'haat-lose.png')});await p.click('[data-a=free]');console.log('after free moves',await chk());
await p.click('#lvb');console.log(await dlg());await p.screenshot({path:require('path').join(require('os').tmpdir(),'haat-levels.png')});await p.click('[data-l="1"]');
await p.focus('#board');await p.keyboard.press('Enter');await p.keyboard.press('ArrowRight');await p.waitForTimeout(500);
await p.reload();console.log('after reload',await chk(),await dlg());
await p.evaluate(()=>{haat.begin(14);const g=haat.state().g;g[2][2].s='row';g[5][1].s='col'});await p.setViewportSize({width:391,height:780});await p.waitForTimeout(300);await p.screenshot({path:require('path').join(require('os').tmpdir(),'haat-phone.png')});
const bad=await p.evaluate(()=>{const o=[];for(let n=1;n<=100;n++){haat.begin(n);const w=document.getElementById('want'),b=document.getElementById('board').getBoundingClientRect();if(w.scrollWidth>w.clientWidth+1||b.width<230||document.querySelectorAll('.t').length!==56||/undefined|NaN/.test(document.getElementById('app').textContent))o.push(n)}return o});
console.log('levels that fail to open or fit:',bad);if(bad.length)process.exitCode=1;
await p.evaluate(()=>{haat.begin(68)});await p.click('#lvb');console.log('picker buttons',await p.$$eval('[data-l]',a=>a.length));await p.waitForTimeout(200);await p.screenshot({path:require('path').join(require('os').tmpdir(),'haat-picker.png')});await p.click('[data-a=close]');
await p.evaluate(()=>{haat.begin(78)});await p.waitForTimeout(200);await p.screenshot({path:require('path').join(require('os').tmpdir(),'haat-double.png')});
await p.evaluate(()=>{haat.begin(100);const s=haat.state();s.orders={};s.mat=s.mat.map(r=>r.map(()=>0))});
await play(1);console.log('level 100 win:',await dlg());await p.screenshot({path:require('path').join(require('os').tmpdir(),'haat-last.png')});await p.click('[data-a=levels]');console.log('then:',await dlg());
console.log('errors',errs);if(errs.length)process.exitCode=1;await b.close()})()
