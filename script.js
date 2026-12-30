const $=s=>document.querySelector(s),D=window.DATA,M=$('main'),pop=$('dialog')
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const asset=f=>'assets/'+encodeURIComponent(f),num=i=>String(i+1).padStart(2,'0')
const logo='<svg><use href="#lotus"/></svg>',img=(f,t)=>'<img src="'+asset(f)+'" alt="'+esc(t)+'">'
const button=(s,fn,on=false)=>'<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+esc(s)+'</button>'
const tabs=(list,fn,index=-1)=>list.map((v,i)=>button(v,fn+'('+i+')',index===i)).join('')
let current=0,who=0,group=0
document.title=D.title+' · '+D.author+'｜雪域幻想美术设定集'
document.documentElement.style.setProperty('--gold',D.accent)
$('#brand').innerHTML=(D.logo?img(D.logo,''):logo)+esc(D.title)
$('nav').innerHTML=tabs(D.nav,'go',0)
$('aside').innerHTML=D.nav.map((s,i)=>'<button aria-label="'+esc(s)+'" title="'+esc(s)+'" onclick="go('+i+')"></button>').join('')
$('.keyart').innerHTML=img(D.cover,D.title)
$('#motto').textContent=D.intro
$('.by').textContent=D.author+'　 /　概念场景设计'
function go(i){$('nav').classList.remove('open');M.children[Math.min(4,Math.max(0,i))].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
function mark(i){current=i;for(let s of ['nav','aside'])[...$(s).children].forEach((b,j)=>b.classList.toggle('on',i===j))
if(i!==3)$('#player video')?.pause()}
mark(0)
M.onscroll=()=>{let y=M.scrollTop+M.clientHeight*.5,i=[...M.children].findLastIndex(s=>s.offsetTop<=y);if(i>=0&&i!==current)mark(i)}
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('#fs').hidden=true
const en=['','WORLD ATLAS','CHARACTERS','STORYBOARDS','ART NOTES']
document.querySelectorAll('.top').forEach((t,i)=>t.innerHTML='<div><small>卷 '+['壹','贰','叁','肆'][i]+'　 /　 '+en[i+1]+'</small><h2>'+esc(D.nav[i+1])+'</h2></div>')
function show(html){
 $('#player video')?.pause()
 $('#content').innerHTML=html
 if(!pop.open)pop.showModal()
 pop.scrollTop=0
}
$('#close').onclick=()=>pop.close()
pop.onclose=()=>{if(!pop.open)$('#content').replaceChildren()}
pop.onclick=e=>{if(e.target===pop)pop.close()}
document.onkeydown=e=>{
 if(pop.open||['VIDEO','AUDIO','INPUT'].includes(e.target.tagName))return
 if(['ArrowDown','ArrowUp','PageUp','PageDown'].includes(e.key)){e.preventDefault();go(current+(/Up/.test(e.key)?-1:1))}
 if(current===2&&['ArrowLeft','ArrowRight'].includes(e.key))person((who+(e.key==='ArrowLeft'?-1:1)+D.people.length)%D.people.length)
}
function figure(f,t){return '<div class="zoom" title="点击缩放" onclick="this.classList.toggle(\'big\')">'+img(f,t)+'</div>'}
function lore(){
 show('<article class="lore"><small>雪 域 灵 墟</small><h2>'+esc(D.worldTitle)+'</h2><p>'+esc(D.desc)+'</p>'+D.world.map((x,i)=>'<details '+(!i?'open':'')+'><summary>'+esc(x.title)+'</summary><p>'+esc(x.desc)+'</p></details>').join('')+'</article>')
}
$('.atlas .top').insertAdjacentHTML('beforeend','<div>'+button('世界设定 ↗','lore()')+button('放大地图 ⤢','show(figure(D.map,D.nav[1]))')+'</div>')
$('#map').innerHTML=img(D.map,D.nav[1])+D.scenes.map((s,i)=>`<button style="left:${+s.x}%;top:${+s.y}%" aria-label="${esc(s.title)}" onclick="place(${i})"><span>${num(i)}</span></button>`).join('')
$('#places').innerHTML=tabs(D.scenes.map((s,i)=>num(i)+' '+s.title),'place')
;[...$('#places').children].forEach((b,i)=>{let pin=$('#map').children[i+1];for(let [x,y] of [[b,pin],[pin,b]]){x.onmouseenter=()=>y.classList.add('lit');x.onmouseleave=()=>y.classList.remove('lit')}})
function place(i,k=0){
 const s=D.scenes[i],files=[s.img,s.sketch,s.study]
 show(figure(files[k],s.title)+`<article><div class="tabs">${files.map((f,j)=>f?button(['场景原画','黑白稿','色彩稿'][j],'place('+i+','+j+')',k===j):'').join('')}${button('下一处 →','place('+((i+1)%D.scenes.length)+')')}</div><h3>${esc(s.title)}</h3><strong>${esc(s.tags)}</strong><p>${esc(s.desc)}</p><details><summary>创作花絮</summary><p>${esc(s.note)}</p></details></article>`)
}
function person(i){
 who=i;let p=D.people[i]
 $('#roles').innerHTML=tabs(D.people.map((v,j)=>j<2?v.role:v.title),'person',i)
 $('.castart').innerHTML='<button aria-label="展开角色图稿" onclick="detail()">'+img(p.images[0].img,p.title)+'</button>'
 $('.caption').innerHTML='<div><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p></div><button class="outline" onclick="detail()">查看图稿 ↗</button>'
}
function detail(k=0){
 const v=D.people[who],s=v.images[k]
 show(figure(s.img,v.title+s.title)+`<article><div class="tabs">${tabs(v.images.map(x=>x.title),'detail',k)}</div><h3>${esc(v.title)}</h3><strong>${esc(v.gear)}</strong><p>${esc(v.desc)} ${esc(v.note)}</p>${(v.colors||'').split(' ').filter(c=>/^#[0-9a-f]{6}$/i.test(c)).map(c=>'<i title="'+c+'" style="background:'+c+'"></i>').join('')}${v.voice?'<audio controls src="'+asset(v.voice)+'"></audio>':''}</article>`)
}
function board(v,k=0){
 return '<div class="board">'+img(v.frames[k],v.title)+'<div class="tabs">'+v.frames.map((f,j)=>button('帧 '+num(j),'still(this,'+D.films.indexOf(v)+','+j+')',j===k)).join('')+'</div></div>'
}
function still(el,i,k){el.closest('.board').outerHTML=board(D.films[i],k)}
function video(v,play){if(!v.video)return board(v)
return `<video onerror="this.outerHTML=board(D.films[+this.dataset.id])" data-id="${D.films.indexOf(v)}" controls playsinline preload="none" ${play?'autoplay':''} src="${esc(v.video)}" poster="${asset(v.img)}" aria-label="${esc(v.title)}"></video>`}
function filmDialog(i){show(video(D.films[i],true)+'<article class="tabs">'+tabs(D.films.map(v=>v.title),'filmDialog',i)+'</article>')}
function film(i,play=true){
 const v=D.films[i];$('#player').innerHTML=video(v,play)+'<h3>'+esc(v.title)+'</h3><p>'+esc(v.desc)+'</p>'
 $('#clips').innerHTML=D.films.map((v,j)=>`<button class="${i===j?'on':''}" onclick="film(${j})">${img(v.img,'')}<span>${num(j)}　${esc(v.title)}</span></button>`).join('')
}
function notes(i){
 group=i
 $('#groups').innerHTML=tabs(['设计随笔','从小稿到终稿','早期探索'],'notes',i)
 const a=[D.notes,D.scenes.filter(s=>s.sketch),D.drafts][i]
 $('#entries').className=i?'pair':''
 $('#entries').innerHTML=a.map((v,j)=>`<button onclick="${i===1?'place('+D.scenes.indexOf(v)+',1)':'note('+j+')'}">${img(i===1?v.sketch:v.img,v.title)}<span>${num(j)}　${esc(v.title)}</span></button>`).join('')
}
function note(j){const arr=group?D.drafts:D.notes,v=arr[j];show(figure(v.img,v.title)+'<article><small>'+(group?'早期探索':'设计随笔')+'</small><h3>'+esc(v.title)+'</h3><p>'+esc(v.desc)+'</p>'+button('下一幅 →','note('+((j+1)%arr.length)+')')+'</article>')}
$('footer').innerHTML='<span>© '+esc(D.author)+'　手绘与 AI 辅助创作</span>'+(D.email?'<a href="mailto:'+esc(D.email)+'">联系作者</a>':'')+(/^https?:\/\//.test(D.link)?'<a href="'+esc(D.link)+'">作品集</a>':'')+button('回到序章 ↑','go(0)')
person(0);film(0,false);notes(0)
