const secret='ミラサウルス';
function last(replay=false){
 const cards=[0,1,2,3,4,5],letter=i=>secret[order.indexOf(i)];
 let selected=-1,drag,won=false;
 page(`<div class="tag">FINAL MISSION　 /　最後のナゾ</div><h2>挑戦状を送ったのはだれ？</h2>
 <p>足あとを指で動かして、<b>たてが短い順</b>に並べよう。同じなら、よこが短い方が先だよ。</p>
 <div class="slots namebox" aria-live="polite"></div>
 <div id="guide" role="status">①から③、次は下の段の④から⑥へ。</div>
 <div id="puzzle" class="grid compare"></div>
 <small>動かしたい２枚を順番にタップしても、入れ替えられるよ。</small>`);
 const board=$('#puzzle'),title=$('.namebox'),guide=$('#guide');
 function draw(){
 title.innerHTML=cards.map((i,j)=>`<b style="--j:${j}">${letter(i)}</b>`).join('');
 board.innerHTML=cards.map((i,j)=>`<button class="tile" data-j="${j}" aria-pressed="${selected===j}"><span class="seq">${'①②③④⑤⑥'[j]}</span><strong>${letter(i)}</strong>${icon(i,'foot',true)}たて ${cm[i]}<br>よこ ${widths[i]}</button>`).join('')
 }
 function swap(a,b){
 if(won)return;
 [cards[a],cards[b]]=[cards[b],cards[a]];selected=-1;draw();
 for(const j of [a,b])board.children[j]?.classList.add("swapped");
 if(cards.every((i,j)=>i===order[j])){
 won=true;title.classList.add('shine');board.inert=true;
 guide.textContent='正解！　名前がわかったよ！';
 if(!replay&&!u.searchParams.has('compare')){state.final=true;save()}
 setTimeout(()=>{if(board.isConnected)reveal(replay)},1450)
 }else guide.textContent='「'+letter(cards[b])+'」と「'+letter(cards[a])+'」を入れ替えたよ！'
 }
 function tap(j){
 if(selected>=0&&selected!==j)return swap(selected,j);
 selected=selected===j?-1:j;
 guide.textContent=selected<0?'①から順に並べよう。':'入れ替えたいもう１枚を選んでね。';
 [...board.children].forEach((el,n)=>el.setAttribute('aria-pressed',n===selected))
 }
 // Hit-test the original slots even as their tiles move out of the way.
 function target(e){
  return drag.slots.findIndex(r=>e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)
 }
 board.onpointerdown=e=>{
  const el=e.target.closest('button');if(!el||won||drag||e.button!==0)return;
  const tiles=Array.from(board.children);
  board.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,el,x:e.clientX,y:e.clientY,from:+el.dataset.j,tiles,
   slots:tiles.map(t=>t.getBoundingClientRect()),bounds:board.getBoundingClientRect()}
 };
 function preview(d,to){
  if(d.to===to)return;
  if(d.to>=0&&d.to!==d.from){
   const old=d.tiles[d.to];old.style.transform='';old.classList.remove('moving')
  }
  d.to=to;
  const src=d.slots[d.from],r=d.slots[to]||src;
  if(r!==src){
   const other=d.tiles[to];other.classList.add('moving');
   other.style.transform='translate('+(src.left-r.left)+'px,'+(src.top-r.top)+'px)'
  }
  Object.assign(d.hole.style,{left:(r.left-d.bounds.left)+'px',top:(r.top-d.bounds.top)+'px',width:r.width+'px',height:r.height+'px'});
  d.hole.textContent=r===src?'':'ここ！'
 }
 board.onpointermove=e=>{
  const d=drag;if(!d||d.id!==e.pointerId)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.hole){
   if(Math.hypot(dx,dy)<6)return;
   d.hole=document.createElement('div');d.hole.className='vacant';d.hole.setAttribute('aria-hidden','true');
   board.appendChild(d.hole);
   for(const t of d.tiles)if(t!==d.el)t.classList.add('preview');
   d.el.classList.add('lift')
  }
  d.el.style.transform='translate('+dx+'px,'+(dy-24)+'px) scale(.82)';
  preview(d,target(e))
 };
 function release(e){
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag,to=e.type==='pointerup'?target(e):-1;drag=null;
  if(!d.hole){if(to===d.from)tap(d.from);return}
  d.hole.remove();
  for(const t of d.tiles){
   t.classList.remove('lift','moving','preview');t.style.transform=''
  }
  if(to>=0&&to!==d.from)swap(d.from,to)
 }
 board.onpointerup=board.onpointercancel=board.onlostpointercapture=release;
 board.onclick=e=>{if(!won&&e.detail===0&&e.target.closest('button'))tap(+e.target.closest('button').dataset.j)};
 draw()
}
function reveal(replay=false){
 page(`<div class="tag" style="text-align:center">✦　MISSION CLEAR！　✦</div>
 <h2 style="text-align:center">ミラサウルスを発見！</h2>
 <img class="arrival" src="visitor.jpg?v=2" alt="函館の景色を背に、青く光る足あとを残して走るミラサウルス" style="width:100%;display:block;border-radius:16px">
 <div class="paper">「やあ、ぼくはミラサウルス！ 未来から遊びにきたんだ。６つの足あとにぼくの名前をかくしたのは、きみに見つけてほしかったからだよ！」</div>
 <small>新しい発見をすると、体のもようが青く光るよ。みらい館オリジナルの架空の恐竜です。</small>
 ${replay?btn('もう一度並べ替える','last(true)','hot'):btn(DEMO?'景品交換の練習へ →':'最後の任務　調査報告へ →','report()','hot')}
 ${DEMO&&!replay?btn('もう一度並べ替える','last()'):''}`)
}
