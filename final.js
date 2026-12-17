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
 if(cards.every((i,j)=>i===order[j])){
 won=true;title.classList.add('shine');board.inert=true;
 guide.textContent='正解！　名前がわかったよ！';
 if(!replay&&!u.searchParams.has('compare')){state.final=true;save()}
 setTimeout(()=>{if(board.isConnected)reveal(replay)},1450)
 }else guide.textContent='入れ替えたよ！ たての数字を見くらべよう。'
 }
 function tap(j){
 if(selected>=0&&selected!==j)return swap(selected,j);
 selected=selected===j?-1:j;
 guide.textContent=selected<0?'①から順に並べよう。':'入れ替えたいもう１枚を選んでね。';
 [...board.children].forEach((el,n)=>el.setAttribute('aria-pressed',n===selected))
 }
 function target(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('#puzzle button')}
 board.onpointerdown=e=>{
 const el=e.target.closest('button');if(!el||won||drag||e.button!==0)return;
 board.setPointerCapture(e.pointerId);drag={id:e.pointerId,el,x:e.clientX,y:e.clientY};
 };
 board.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<6)return;
 drag.moved=true;drag.el.classList.add('lift');drag.el.style.transform='translate('+dx+'px,'+dy+'px) scale(1.04)';
 board.querySelector('.aim')?.classList.remove('aim');target(e)?.classList.add('aim')
 };
 function release(e){
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag,to=target(e);drag=null;d.el.style.transform='';d.el.classList.remove('lift');board.querySelector('.aim')?.classList.remove('aim');
 if(e.type!=='pointerup')return;
 if(!d.moved)tap(+d.el.dataset.j);
 else if(to&&to!==d.el)swap(+d.el.dataset.j,+to.dataset.j)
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
