'use strict';
const $=s=>document.querySelector(s);
const shapes={
play:'<circle cx="12" cy="12" r="9.5"/><path fill="currentColor" stroke-width="1.2" d="m10 8 6 4-6 4Z"/>',
save:'<path d="M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z"/>',
zap:'<path d="M14 2 3 14h8l-1 8 11-13h-8Z"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H4q-1 0-1 1v11h1"/>',
sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
Cinematography:'<rect x="2" y="7" width="13" height="11" rx="2"/><path d="m15 11 7-4v11l-7-4zM6 4h5"/>',
Art:'<path d="M9 15 19 3q3-2 2 2l-9 13ZM9 15c-7-1-3 5-7 6 6 1 10-1 10-3"/>' ,
Animation:'<path d="M2 7h6M4 12h3m-5 5h6"/><circle cx="15" cy="12" r="7"/><path d="m14 9 4 3-4 3z" fill="currentColor" stroke-width="1"/>',
Modeling:'<path d="M12 2 2 16l10 6 10-6zM12 2v20M2 16l10-5 10 5"/>',
Worlds:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20"/>',
Music:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.6"/><ellipse cx="18" cy="16" rx="3" ry="2.6"/>',
VC:'<path d="M3 3v18h18M6 15l5-6 4 3 6-8m-6 0h6v6"/>',
Graphics:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
Games:'<path d="M8 6h8q4 0 5 6l1 4q0 6-5 1l-2-2H9l-2 2q-5 5-5-1l1-5q1-5 5-5ZM6 11h4m-2-2v4m7-1h.1m2-2h.1"/>',
Software:'<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18"/>',
SaaS:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M8 9v11M5 6.5h.1"/>',
Enterprise:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V4q0-1 1-1h6q1 0 1 1v3M2 12q10 4 20 0M12 13v3"/>',
Audio:'<path d="M3 10v4m4-8v12m5-16v20m5-15v10m4-7v4"/>',
Design:'<path d="M12 3a9 9 0 1 0 0 18q4 0 2-4-1-3 3-3 5 0 4-5-2-6-9-6ZM7 11h.2M10 7h.2M15 8h.2M8 15h.2"/>',
Writing:'<path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
};
const ic=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">'+shapes[name]+'</svg>';
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=ic(el.dataset.i));
let cat='Graphics',topic='',savedOnly=false,big=false,explain=false,saved=new Set(),matches=[],current=null,playlist=null,toastTimer;
try{saved=new Set(JSON.parse(localStorage.lmwSaved||'[]').filter(k=>words.some(w=>w.key===k)))}catch{}
const categories=['Graphics','Games','Design','Animation','Modeling','Art','Cinematography','Worlds','Audio','Music','Writing','VC','Software','SaaS','Enterprise'];
const labels={Games:'Game Mechanics',Modeling:'3D Modeling',Art:'Art Direction',Worlds:'World Building',Music:'Music Production',VC:'VC Pitch',Software:'Software Eng.'};
const label=c=>labels[c]||c;
const slug=c=>c==='Software'?'software-engineering':c==='Games'?'games':label(c).toLowerCase().replaceAll(' ','-');
const endings={
 Graphics:'The office is now 3% more reflective.',
 Cinematography:'Cut! The actor was out of focus. The catering was stunning.',
 Art:'Sold. The gallery takes 60%.',
 Animation:'Your logo bounced. The client wants it to feel more expensive.',
 Modeling:'That croissant now has more polygons than the airport.',
 Worlds:'You built a continent. Everyone is jumping on the same barrel.',
 Music:'The album is finished. The file is called final_final_v38.wav.',
 VC:'Congratulations. You just raised $47 million. You still don’t have a product.',
 Software:'It worked on your machine. We’re shipping your machine.',
 Enterprise:'Congratulations. Your pricing page now says “Contact sales.”'
};
const tabs=$('#tabs'),results=$('#results'),mode=$('#mode'),modal=$('#modal'),swarm=$('#swarm');
for(const group of [categories.slice(0,7),categories.slice(7)]){
 const row=document.createElement('div');
 row.className='tabrow';
 row.innerHTML=group.map(c=>'<button data-cat="'+c+'">'+ic(c)+label(c)+'</button>').join('');
 tabs.append(row);
}
function msg(s,duration=2400){
 clearTimeout(toastTimer);$('#toast').textContent=s;
 toastTimer=setTimeout(()=>$('#toast').textContent='',duration);
}
const topicLabel=t=>t==='Git'?'The Git Thing':t;
const topicSlug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function topicsFor(c){
 const topics=new Set();
 for(const w of words){
  if(w.cat===c && w.topic)topics.add(w.topic);
  if(w.related?.[c])topics.add(w.related[c]);
 }
 // Keep the software topics in workflow order, from Git through release.
 return c==='Software'?[...topics]:[...topics].sort((a,b)=>a.localeCompare(b));
}
function inTopic(w,c,t){
 return t ? (w.cat===c && w.topic===t) || w.related?.[c]===t : w.cat===c || !!w.related?.[c];
}
function updatePicker(){
 const picker=$('#topic');
 picker.hidden=savedOnly;
 if(savedOnly)return;
 picker.replaceChildren(new Option('Topics · '+words.filter(w=>inTopic(w,cat,'')).length,''));
 for(const t of topicsFor(cat)){
  const count=words.filter(w=>inTopic(w,cat,t)).length;
  picker.add(new Option(topicLabel(t)+' ('+count+')',t));
 }
 picker.value=topic;
 picker.title=topicLabel(topic) || 'Filter '+label(cat)+' by topic';
}
function refresh(){
 matches=words.filter(w=>savedOnly?saved.has(w.key):inTopic(w,cat,topic));
 if(!savedOnly&&!topic)matches.sort((a,b)=>Number(b.cat===cat)-Number(a.cat===cat));
 $('#count').textContent=saved.size;
 $('#saved').setAttribute('aria-pressed',savedOnly);
 mode.setAttribute('aria-pressed',big);
 for(const b of tabs.querySelectorAll('button'))b.setAttribute('aria-pressed',!savedOnly&&b.dataset.cat===cat);
 $('#summary').textContent=matches.length+' terms';
 $('#tools').innerHTML='<select id="topic" aria-label="Filter by topic"></select>'+(savedOnly?'<strong>Saved · '+matches.length+'</strong>':'')+'<button id="dino" aria-pressed="'+explain+'" title="Explain these words"><span>🦖</span> Dinosaur mode</button><button id="allcopy" '+(!matches.length?'disabled':'')+'>'+ic('copy')+'Copy list</button>';
 updatePicker();
 $('#scope').hidden=!topic||savedOnly;
 $('#scopeTitle').textContent=topicLabel(topic)+' · '+matches.length+' words';
 results.classList.toggle('big',big);
 results.innerHTML=matches.map(w=>'<article class="card" data-key="'+w.key+'"><div class="wordrow"><button class="say" data-a="say" aria-label="Hear '+w.word+'"><span>'+ic('sound')+'</span></button><div class="term"><h2><button data-a="copy" title="Copy '+w.word+'">'+w.word+'</button></h2><div class="how">'+w.how+'</div>'+(w.aka?'<div class="aka">'+w.aka+'</div>':'')+'</div><button class="star" data-a="save" aria-label="Save '+w.word+'" aria-pressed="'+saved.has(w.key)+'">'+ic('save')+'</button></div>'+(explain?'<div class="note"><p>'+w.meaning+'</p><p class="quip">“'+w.joke+'”</p></div>':'')+'</article>').join('')||'<div class="empty"><h2>No spells equipped.</h2><p>Bookmark a word to put it in your next monologue.</p><button class="small dark" id="reset">Back to '+label(cat)+'</button></div>';
 syncAudio();
 if(!current)prime(matches.slice(0,4));
}
function stop(){
 if(playlist)cancelAnimationFrame(playlist.frame);
 if(current){
  current.audio.onended=null;current.audio.onerror=null;current.audio.pause();
  if(current.url)URL.revokeObjectURL(current.url);
 }
 current=null;playlist=null;syncAudio();
}
function syncAudio(){
 swarm.disabled=!matches.length;
 swarm.innerHTML=playlist?ic('stop')+'Stop <span> '+(playlist.at+1)+'/'+matches.length+'</span>':ic('sound')+'Say them all';
 swarm.setAttribute('aria-label',playlist?'Stop reading':'Say them all');
 const old=$('.now');
 if(old){old.classList.remove('now');const b=old.querySelector('.say');b.innerHTML='<span>'+ic('sound')+'</span>';b.setAttribute('aria-label','Hear '+old.querySelector('h2').textContent)}
 if(!current)return;
 const row=$('[data-key="'+current.w.key+'"]');
 if(!row)return;
 row.classList.add('now');const b=row.querySelector('.say');b.innerHTML='<span>'+ic('stop')+'</span>';b.setAttribute('aria-label','Stop '+current.w.word);
 if(playlist){const box=row.getBoundingClientRect();if(box.bottom>innerHeight-20||box.top<$('.controls').getBoundingClientRect().bottom+8)row.scrollIntoView({block:'center'})}
}
let rate=1;
const rates=[0.75,1,1.5,2,3];
$('#speed').onclick=()=>{
 rate=rates[(rates.indexOf(rate)+1)%rates.length];
 if(current)current.audio.defaultPlaybackRate=current.audio.playbackRate=rate;
 $('#speed').textContent=rate===3?'xQc':rate+'×';
 $('#speed').setAttribute('aria-label','Playback speed, '+rate+' times');
 msg(({0.75:'Dictionary pace.',1:'Normal human.',1.5:'Late for standup.',2:'The GPU is sweating.',3:'xQc speed. Vowels are optional.'})[rate]);
};
function audioSource(w){
 if(typeof sounds!=='undefined')return sounds[w.key];
 return 'audio/'+w.key+'.mp3?v=2';
}
// The recordings are headerless 24 kHz mono, 80 kbps CBR MP3 frames.
// Join buffered clips so the mobile player doesn't restart after each word.
const bytesPerSecond=80000/8;
const buffered=new Map();
function prime(upcoming){
 for(const key of buffered.keys()){
  if(!upcoming.some(w=>w.key===key))buffered.delete(key);
 }
 for(const w of upcoming){
  if(buffered.has(w.key))continue;
  const entry={};
  buffered.set(w.key,entry);
  if(typeof sounds!=='undefined'){
   const data=audioSource(w).split(',')[1];
   entry.bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
  }else if(location.protocol!=='file:'){
   fetch(audioSource(w)).then(async r=>{
    if(!r.ok)return;
    const bytes=new Uint8Array(await r.arrayBuffer());
    if(bytes.length && bytes.length%240===0 && bytes[0]===255 && bytes[1]===243 && bytes[2]===148)entry.bytes=bytes;
   }).catch(()=>{}); // Slow or failed fetches fall back to direct playback.
  }
 }
}
function play(w,audio=new Audio()){
 const q=playlist,parts=[],ends=[];
 let next=q?.at||0,seconds=0;
 if(q){
  while(next<matches.length){
   const part=buffered.get(matches[next].key)?.bytes;
   if(!part)break;
   parts.push(part);
   seconds+=part.length/bytesPerSecond;
   ends.push(seconds);
   next++;
  }
  if(!parts.length)next++;
 }
 const url=parts.length?URL.createObjectURL(new Blob(parts,{type:'audio/mpeg'})):null;
 const item=current={audio,w,url};
 audio.defaultPlaybackRate=rate;
 audio.src=url||audioSource(w);
 audio.playbackRate=rate;
 syncAudio();
 // Follow the media clock so speed changes never desync the highlighted card.
 let index=0;
 function follow(){
  if(current!==item)return;
  while(index<ends.length-1 && audio.currentTime>=ends[index]){
   index++;
   item.w=matches[++q.at];
   syncAudio();
  }
  if(index<ends.length-1)q.frame=requestAnimationFrame(follow);
 }
 audio.onended=()=>{
  if(current!==item)return;
  if(q&&next<matches.length){
   cancelAnimationFrame(q.frame);
   if(url)URL.revokeObjectURL(url);
   q.at=next;
   play(matches[next],audio);
  }else{
   if(q)msg(savedOnly?'Your monologue is ready.':topic==='Git'?'Congratulations. You did the Git thing.':endings[cat]||'Congratulations. You know all the words.',4200);
   stop();
   if(q)prime(matches.slice(0,4));
  }
 };
 const fail=()=>{if(current===item){stop();msg('Audio unavailable. Try the pronunciation below the word.')}};
 audio.onerror=fail;
 audio.play().catch(fail);
 if(q){
  follow();
  prime(matches.slice(next,next+12));
 }
}
async function copy(t,notice){
 try{await navigator.clipboard.writeText(t)}
 catch{
  const el=document.createElement('textarea');el.value=t;el.style='position:fixed;top:0;opacity:0';document.body.append(el);el.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();
  if(!ok){window.prompt('Copy these words',t);return}
 }
 msg(notice)
}
function go(){ $('#library').scrollIntoView({block:'start'}) }
function select(c,only=false,t=''){stop();savedOnly=only;cat=c;topic=t;refresh()}
function filterTopic(t){
 select(cat,false,t);
 const route=cat==='Software'&&t==='Git'?'git':slug(cat)+(t?'/'+topicSlug(t):'');
 history.replaceState(null,'','#'+route);
 go();
 $('#topic').focus({preventScroll:true});
}
$('#tools').onchange=e=>{if(e.target.id==='topic')filterTopic(e.target.value)};
$('#clearTopic').onclick=()=>filterTopic('');
tabs.onclick=e=>{const b=e.target.closest('button');if(b){
 const next=b.dataset.cat;
 select(next);
 history.replaceState(null,'','#'+slug(next));
}};
$('#saved').onclick=()=>{select(cat,!savedOnly,topic);go()};
mode.onclick=()=>{big=!big;document.body.classList.toggle('reading',big);refresh();go();msg(big?'CAPS LOCK IS A LEARNING STYLE.':'Indoor voice restored.')};
$('#tools').onclick=e=>{
 const b=e.target.closest('button');
 if(b?.id==='dino'){explain=!explain;refresh();$('#dino').focus({preventScroll:true})}
 if(b?.id==='allcopy')copy(matches.map(w=>w.word).join(', '),!savedOnly&&cat==='Enterprise'?'Copied. Procurement has 347 follow-up questions.':!savedOnly&&cat==='VC'?'Copied. Please attach a hockey stick chart.':'Copied '+matches.length+' words. Good luck, GPU.');
};
swarm.onclick=()=>{if(playlist){stop();prime(matches.slice(0,4));return}stop();playlist={at:0,frame:0};play(matches[0])};
results.onclick=e=>{
 const button=e.target.closest('button');if(!button)return;
 if(button.id==='reset'){select(cat,false,topic);return}
 const w=matches.find(w=>w.key===button.closest('article').dataset.key);
 if(button.dataset.a==='copy')copy(w.word,'Copied “'+w.word+'”');
 if(button.dataset.a==='say'){const again=current?.w===w;stop();if(!again)play(w)}
 if(button.dataset.a==='save'){
  if(saved.has(w.key))saved.delete(w.key);else saved.add(w.key);
  try{localStorage.lmwSaved=JSON.stringify([...saved])}catch{msg('Saved for this session only.')}
  if(savedOnly){stop();refresh()}else{button.setAttribute('aria-pressed',saved.has(w.key));$('#count').textContent=saved.size}
 }
};
$('#top').onclick=()=>scrollTo(0,0);
$('#lore').onclick=()=>{
 stop();
 $('#inside').innerHTML=`
  <div class="bar"><img src="${$('.credit img').src}" width="74" class="portrait" alt="@poteto"><button class="close" aria-label="Close">${ic('close')}</button></div>
  <h2 id="title">The dictionary incident</h2>
  <p>@poteto told xQc to “learn more words.” The idea was to name the thing you want your AI to build.</p>
  <p>Then xQc opened a graphics glossary and read it to the computer like a priest performing an exorcism. He got a very nice office.</p>
  <div class="lore-links">
   <a href="https://x.com/poteto/status/2132279637657235527" target="_blank" rel="noopener noreferrer"><strong aria-hidden="true">𝕏</strong> @poteto’s original tweet</a>
   <a href="https://x.com/drahirt/status/2133098505447305675" target="_blank" rel="noopener noreferrer">${ic('play')} Watch the xQc clip</a>
  </div>
  <p>Then <a href="https://x.com/erazeclips/status/2133277421931725261" target="_blank" rel="noopener noreferrer">Asmongold got to HBAO+</a> in <a href="https://x.com/ziwenxu_/status/2132028116604178724" target="_blank" rel="noopener noreferrer">Ziwen’s game dev list</a>. We made flashcards. The final boss is a dropdown.</p>
  <p>Tap a word to copy it, the speaker to hear it, or the bookmark to build your own list.</p>
  <p><b>Dinosaur mode</b> explains things. The voices are synthetic. The other jokes are ours.</p>`;
 modal.showModal();$('.close').onclick=()=>modal.close()
};
modal.onclick=e=>{if(e.target===modal)modal.close()};
document.onkeydown=e=>{
 if(modal.open||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Escape')stop();
};
function openCategory(){
 const route=location.hash.slice(1).toLowerCase();
 const [hash,part]=(route==='git'?'software-engineering/git':route).split('/');
 const target=categories.find(c=>slug(c)===hash||c.toLowerCase()===hash);
 select(target||'Graphics',false,target&&part?topicsFor(target).find(t=>topicSlug(t)===part)||'':'');
 if(target)requestAnimationFrame(go);
}
window.addEventListener('hashchange',openCategory);
openCategory();
