(function(){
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
if(location.pathname==='/'&&spot){[['Your Saved Games',read(FAV)],['Recently Played',read(KEY)]].forEach(function(r){
if(!r[1].length)return;
var w=el('div','midle_block'),c=el('div','catalog home_page'),hd=el('div','main__head new_games'),g=el('div','catalog__list');
hd.append(el('div','heading',r[0]));
r[1].slice(0,12).forEach(function(x){var d=el('div','game-card'),th=el('div','thumb'),a=el('a'),i=el('img'),n=el('div','name'),a2=el('a','',x[1]);
a.href=a2.href='/gs/'+x[0]+'.html';i.src=x[2];i.alt=x[1];a.append(i);th.append(a);n.append(a2);d.append(th,n);g.append(d)});
c.append(hd,g);w.append(c);spot.parentNode.insertBefore(w,spot)})}
if(m){var hs=document.querySelectorAll('.main__head.new_games'),at=hs[hs.length-1];
if(at)load().then(function(l){var n=l.filter(function(g){return g[3]&&g[0]!==m[1]}).sort(function(){return Math.random()-.5}).slice(0,6);if(!n.length)return;
var hd=el('div','main__head new_games'),all=el('a','gbtn glink gall','See all'),c=el('div','catalog related_posts'),g=el('div','catalog__list');hd.append(el('div','heading','New Games'),all);all.href='/new-games/';
n.forEach(function(x){var d=el('div','game-card'),th=el('div','thumb'),a=el('a'),i=el('img'),nm=el('div','name'),b=el('a','',x[1]);a.href=b.href='/gs/'+x[0]+'.html';i.loading='lazy';i.src=x[2];i.alt=x[1];a.append(i);th.append(a);nm.append(b);d.append(th,nm);g.append(d)});
c.append(g);at.before(hd,c)})}
})();
