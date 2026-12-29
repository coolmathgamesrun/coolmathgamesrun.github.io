(function(){
/* Copy protection. If the site moves to its own domain, add the new name to HOSTS here and in play/kit.js first. */
var HOME='https://coolmathgamesrun.github.io',HOSTS=['coolmathgamesrun.github.io','coolmathgamesrun-github-io.translate.goog'];
if(HOSTS.indexOf(location.hostname)<0){location.replace(HOME+(/^https?:$/.test(location.protocol)?location.pathname:'/'));return}
if(window.top!==window.self&&!/^https:\/\/([\w-]+\.)*google\.com\//.test(document.referrer)){var same=false;try{same=window.top.location.hostname===location.hostname}catch(e){}
if(!same){document.body.textContent='';var out=document.createElement('a');out.href=HOME+location.pathname;out.target='_blank';out.rel='noopener';out.textContent='Play this game on coolmathgamesrun.github.io';out.style.cssText='display:block;padding:60px 20px;text-align:center;color:#fff;font-size:22px';document.body.append(out);return}}
document.addEventListener('contextmenu',function(e){if(!e.target.closest('input,textarea')&&(e.target.closest('img')||!e.target.closest('a')))e.preventDefault()});
document.addEventListener('dragstart',function(e){if(e.target.tagName==='IMG')e.preventDefault()});
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&/^[us]$/i.test(e.key))e.preventDefault()});
document.addEventListener('copy',function(e){if(/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||''))return;var t=String(window.getSelection());if(t.length<60||!e.clipboardData)return;e.clipboardData.setData('text/plain',t+'\n\nSource: '+HOME+location.pathname);e.preventDefault()});
var KEY='gig_recent',FAV='gig_fav',list=null;
var GONE=/^(super-mario-bros|pokemon-clicker|minecraft-builder|tetris-99|uno|among-us|hollow-knight|meat-boy|meat-boy-3d|super-meat-boy-2|super-meat-boy-forever|kinitopet|friday-night-funkin-vs-hatsune-miku|geometry-dash|geometry-dash-wave|fruit-ninja|crossy-road|temple-run-2-.*|bitlife|retro-bowl|the-baby-in-yellow-.*|papa-louie-when-pizzas-attack|papa-s-burgeria|papas-pizzeria|papas-taco-mia|a-little-to-the-left-.*)$/;
function read(k){try{return (JSON.parse(localStorage.getItem(k))||[]).filter(function(g){return !GONE.test(g[0])})}catch(e){return[]}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function load(){return list?Promise.resolve(list):fetch('/assets/games.json').then(function(r){return r.json()}).then(function(j){return list=j})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
var bar=document.querySelector('.header .wrapper');
if(bar){
var box=el('div','gsearch'),inp=el('input'),rnd=el('button','gbtn','Random'),res=el('div','gres');
inp.type='search';inp.placeholder='Search games';inp.setAttribute('aria-label','Search games');rnd.type='button';rnd.title='Open a random game';res.hidden=true;
box.append(inp,rnd,res);bar.insertBefore(box,bar.children[1]||null);
var show=function(){var q=inp.value.trim().toLowerCase();if(!q){res.hidden=true;return}
load().then(function(l){if(inp.value.trim().toLowerCase()!==q)return;
var m=l.filter(function(g){return g[1].toLowerCase().indexOf(q)>-1}).sort(function(a,b){return a[1].toLowerCase().indexOf(q)-b[1].toLowerCase().indexOf(q)}).slice(0,8);
res.textContent='';m.forEach(function(g){var a=el('a'),i=el('img');a.href='/gs/'+g[0]+'.html';i.src=g[2];i.alt='';a.append(i,el('span','',g[1]));res.append(a)});
if(!m.length)res.append(el('p','','No game found. Try another name.'));res.hidden=false})};
inp.addEventListener('input',show);inp.addEventListener('focus',show);
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=res.querySelector('a');if(a&&!res.hidden)location.href=a.href}if(e.key==='Escape')res.hidden=true});
document.addEventListener('click',function(e){if(!box.contains(e.target))res.hidden=true});
rnd.addEventListener('click',function(){load().then(function(l){location.href='/gs/'+l[Math.floor(Math.random()*l.length)][0]+'.html'})});
}
var m=location.pathname.match(/^\/gs\/([^\/]+?)(?:\.html)?$/);
if(m){
var h=document.querySelector('.game_title h1'),im=document.querySelector('.player-overlay-image img'),t=document.querySelector('.game_title');
if(h&&im&&t){
var me=[m[1],h.textContent.trim(),im.getAttribute('src')],not=function(g){return g[0]!==me[0]};
var play=document.getElementById('js-player-start');
if(play)play.addEventListener('click',function(){save(KEY,[me].concat(read(KEY).filter(not)).slice(0,12))});
var b=el('button','gbtn gfav');b.type='button';
var paint=function(){var on=!read(FAV).every(not);b.textContent=on?'Saved':'Save';b.setAttribute('aria-pressed',on)};
b.addEventListener('click',function(){var f=read(FAV);save(FAV,f.every(not)?[me].concat(f).slice(0,48):f.filter(not));paint()});
paint();t.append(b);
}}
var spot=document.querySelector('.midle_block');
if(location.pathname==='/'&&spot)load().then(function(l){var ok={};l.forEach(function(g){ok[g[0]]=1});[['Your Saved Games',read(FAV)],['Recently Played',read(KEY)]].forEach(function(r){
r[1]=r[1].filter(function(g){return ok[g[0]]});if(!r[1].length)return;
var w=el('div','midle_block'),c=el('div','catalog home_page'),hd=el('div','main__head new_games'),g=el('div','catalog__list');
hd.append(el('div','heading',r[0]));
r[1].slice(0,12).forEach(function(x){var d=el('div','game-card'),th=el('div','thumb'),a=el('a'),i=el('img'),n=el('div','name'),a2=el('a','',x[1]);
a.href=a2.href='/gs/'+x[0]+'.html';i.src=x[2];i.alt=x[1];a.append(i);th.append(a);n.append(a2);d.append(th,n);g.append(d)});
c.append(hd,g);w.append(c);spot.parentNode.insertBefore(w,spot)})});
if(m){var hs=document.querySelectorAll('.main__head.new_games'),at=hs[hs.length-1];
if(at)load().then(function(l){var n=l.filter(function(g){return g[3]&&g[0]!==m[1]}).sort(function(){return Math.random()-.5}).slice(0,6);if(!n.length)return;
var hd=el('div','main__head new_games'),all=el('a','gbtn glink gall','See all'),c=el('div','catalog related_posts'),g=el('div','catalog__list');hd.append(el('div','heading','New Games'),all);all.href='/new-games/';
n.forEach(function(x){var d=el('div','game-card'),th=el('div','thumb'),a=el('a'),i=el('img'),nm=el('div','name'),b=el('a','',x[1]);a.href=b.href='/gs/'+x[0]+'.html';i.loading='lazy';i.src=x[2];i.alt=x[1];a.append(i);th.append(a);nm.append(b);d.append(th,nm);g.append(d)});
c.append(g);at.before(hd,c)})}
var nav=document.getElementById('top-nav-ul');
if(nav&&document.querySelector('.header').contains(nav)){var li=el('li','menu-item'),na=el('a'),ni=el('i','icon-top10');ni.style.backgroundImage='url(/assets/crypto-miner.svg)';na.href='/crypto-games/';na.append(ni,el('span','','Crypto Games'));li.append(na);nav.append(li)}
function day(o){var d=new Date();d.setDate(d.getDate()-(o||0));return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function streak(){var s;try{s=JSON.parse(localStorage.getItem('gig_streak'))}catch(e){}return s&&(s.d===day()||s.d===day(1))?s:{d:'',n:0}}
function wa(t){return'https://wa.me/?text='+encodeURIComponent(t)}
if(m){
var gt=document.querySelector('.game_title'),gh=document.querySelector('.game_title h1'),gp=document.getElementById('js-player-start'),here=location.origin+'/gs/'+m[1]+'.html',win=document.querySelector('.game-offer__window__top'),bt=new URLSearchParams(location.search).get('beat');
if(gp&&gh&&gt&&win){
var nmg=gh.textContent.trim(),sb=el('button','gbtn gshare','Share');sb.type='button';sb.addEventListener('click',function(){var t='Play '+nmg+' with me, free in the browser:';if(navigator.share)navigator.share({title:nmg,text:t,url:here}).catch(function(){});else window.open(wa(t+' '+here),'_blank','noopener')});gt.append(sb);
gp.addEventListener('click',function(){var s=streak();if(s.d!==day())save('gig_streak',{d:day(),n:s.n+1})});
if(bt&&/^[\w .,:$]{1,50}$/.test(bt)){var bb=el('div','gbeat');bb.append(el('span','','A friend got '+bt+' in '+nmg+'. Can you beat that?'));win.after(bb)}
var rb=null;window.addEventListener('message',function(e){if(e.origin!==location.origin||!e.data||e.data.gig!==1||typeof e.data.text!=='string')return;var t=e.data.text.slice(0,50);if(!rb){rb=el('div','gbeat');win.after(rb)}rb.textContent='';
var u=here+'?beat='+encodeURIComponent(t)+(/^[\w-]{1,40}$/.test(e.data.board||'')?'&board='+e.data.board:''),l=el('a','gbtn gshare','Challenge on WhatsApp'),cp=el('button','gbtn','Copy link');l.href=wa('I got '+t+' in '+nmg+'. Can you beat me? '+u);l.target='_blank';l.rel='noopener';cp.type='button';cp.addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){cp.textContent='Copied'},function(){})});rb.append(el('span','','You got '+t+'. Challenge a friend to beat it.'),l,cp)})
}}
if(location.pathname==='/'&&spot)load().then(function(l){var o=l.filter(function(g){return g[4]});if(!o.length)return;var g=o[Math.floor(Date.now()/864e5)%o.length],s=streak(),w=el('div','midle_block'),c=el('div','catalog home_page gday'),i=el('img'),t=el('div'),a=el('a','gbtn glink','Play now');i.src=g[2];i.alt='';a.href='/gs/'+g[0]+'.html';t.append(el('strong','','Game of the day: '+g[1]),s.n?'You are on a '+s.n+'-day streak.'+(s.d===day()?' Come back tomorrow to keep it going.':' Play any game today to keep it.'):'Play any game each day to build a streak.');c.append(i,t,a);w.append(c);spot.parentNode.insertBefore(w,document.querySelector('.midle_block'))});
var fm=document.querySelector('.footer .menu');if(fm){var cr=el('p','','\u00a9 '+new Date().getFullYear()+' Github io Games. Our articles and original games may not be copied without permission.');cr.style.cssText='margin:16px 0 0;font-size:14px;color:#cdb9bd';fm.append(cr)}
})();
