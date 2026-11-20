function hideInfo(info){if(info){info.hidden=true;info.dataset.w=''}}
/* kelimeye dokununca alttan kelime kartı açılır (17-akis.js: openCard); eski satır içi kutu (.winfo) artık gösterilmez */
function showInfo(info,w,btn){return openCard(w,btn)}
/* metni dokunulabilir kelimelere böl */
function fillWords(host,text,info){
  let last=null;
  String(text).split(/(\p{L}+)/u).forEach((part,j)=>{
    if(j%2===1){
      const b=document.createElement('button');b.type='button';b.className='wd';b.textContent=part;
      b.addEventListener('click',()=>{if(showInfo(info,part,b))speakWord(part,b)});
      const g=document.createElement('span');g.className='wg';g.appendChild(b);host.appendChild(g);last=g;
    }else if(part){
      const lead=last?(part.match(/^[^\s\u2013\u2014]*/)||[''])[0]:'';
      if(lead)last.appendChild(document.createTextNode(lead));
      const rest=part.slice(lead.length);if(rest)host.appendChild(document.createTextNode(rest));
    }
  });
}
function setToggleLabel(){const b=document.getElementById('toggleTr');b.setAttribute('aria-label',state.showTr?T('Okunuş ve çevirileri gizle'):T('Okunuş ve çevirileri göster'));b.setAttribute('aria-pressed',String(state.showTr))}
function renderSpeed(){
  const box=document.getElementById('speed');if(!box)return;
  if(!synth){box.hidden=true;return}
  box.querySelectorAll('.sp').forEach(b=>b.remove());
  SPEEDS.forEach(([r,t])=>{
    const b=document.createElement('button');b.type='button';b.className='sp';b.textContent=t;
    b.setAttribute('aria-pressed',String(Math.abs(RATE-r)<.01));
    /* hızı seçince söyleme kartındaki cümle o hızda okunur (yalnızca söyleme ekranında) */
    b.addEventListener('click',()=>{RATE=r;try{localStorage.setItem(RKEY,String(r))}catch(e){};renderSpeed();if(VIEW!=='telaffuz')return;const c=sp.deck[sp.pos];if(c)speakParts([c.cz.replace(/…/g,'')],0)});
    box.appendChild(b);
  });
  renderVoiceNote();renderSpd();
}

