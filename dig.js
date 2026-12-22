function excavate(practice=false,replay=false){
 page(`<div class="tag">MISSION 05　 /　${practice&&!replay?'練習モード':'化石発掘'}</div>
 <h2>化石をほり出そう！</h2>
 <p id="tip">指で砂をなぞってみよう。<br>トントンとタップしてもほれるよ。</p>
 <div id="rock" style="position:relative;background:#704633;border:5px solid #533527;border-radius:20px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none">
 <svg viewBox="0 0 320 260" style="display:block;width:100%" aria-hidden="true">
 <path fill="#895639" d="M0 60L80 20 168 42 320 0V183L234 221 60 196 0 245Z"/>
 <g fill="none" stroke="#533526" stroke-width="2" opacity=".7"><path d="M58 0L75 27 62 55 90 71M75 27L121 17M251 260L242 234 267 208 318 205M267 208L262 185M0 192L35 168 42 145"/></g>
 <g stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="#ffe6b2">
<g stroke="#d4ac77" stroke-width="5">
<path d="M117 129L105 162 M106 167L86 189 M87 194L99 211 M101 214l20 1m-20 0 15 6 M185 141l-7 21m2 4 19 12m4 1 5 8"/>
</g>
<g stroke="#ffc765" stroke-width="4.6">
<path d="M100 120L88 92 M106 118L92 74 M112 116L100 54 M118 114L109 39 M124 113L119 31 M130 112L129 28 M136 111L139 29 M142 111L148 35 M148 112L157 38 M154 113L167 36 M160 114L176 41 M166 116L184 56 M172 118L189 76 M178 120L191 96 M184 122L195 108"/>
</g>
<path stroke-width="2.6" d="M19 123l-5-7m11 13-9-16m15 19-11-22m17 25-11-28m17 29-10-29m16 29-10-29m16 29-10-30m16 28-9-27m15 25-8-27m14 25-9-27m15 25-8-26m14 23-6-24m12 22-6-22M28 135l-1 6m7-3-1 10m7-8v12m6-12 1 15m5-15 2 14m4-15 2 13m4-14 3 12m3-14 4 10m2-12 5 10m1-12 6 8m1-11 6 7"/>
<path stroke-width="3.6" d="M133 121q-14 15 8 33M142 119q-16 20 10 40M151 120q-17 24 11 42M159 121q-14 21 12 40M167 123q-12 20 12 33M175 126q-8 14 8 24M183 129q-6 9 3 16"/>
<path stroke-width="7" stroke-dasharray="3 5.5" d="M12 118Q32 149 85 129Q140 105 184 126Q203 133 219 109L235 92"/>
<path stroke-width="2" fill="#ffe5ad" fill-rule="evenodd" d="M98 125Q114 111 135 122L128 128 118 129 109 147 105 145 109 130Z M115 124a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/>
<path stroke-width="7" d="M120 133L143 165M143 172L126 200M127 207L144 226M185 132L199 155M202 160L222 149"/>
<path stroke-width="3.5" d="M145 230l26-1m-24 1 19 6m-21-6 18-7M225 149q10-2 10 8m-12-5 7 9m-10-6 4 8"/>
<path fill="#ffe5ad" fill-rule="evenodd" stroke-width="1.4" d="M229 94L229 80 238 71 250 71 256 76 264 73 270 81 286 89Q305 87 306 102L293 102 281 97 258 94 239 99Z M236 80l-3 8 7 2 1-11Z M244 79a5 5 0 1 0 10 0a5 5 0 1 0-10 0M261 84l-4 6 17 2Z M293 94l6 1-2 2-5-1Z"/>
<path fill="#ffe5ad" d="M235 101L259 102 292 112 303 112Q301 119 289 117L254 109 239 108Z M260 94l1 5 3-4m4 0 1 6 3-5m4 0 1 6 3-5m4 2 1 6 3-5m4 2 2 7 2-7m4 0 1 5 2-5M271 106l3-4 1 5m5 2 3-4 1 5"/>
</g>
</svg>
 <canvas width="640" height="520" aria-label="砂をはらう場所" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas></div>
 <div class="row" style="margin-top:14px"><b id="result">発掘のすすみぐあい</b><b id="pct">0%</b></div>
 <div style="background:#dbd1b2;border-radius:9px;overflow:hidden"><div id="meter" style="background:#e87d23;width:0;height:12px"></div></div>
 <div id="reward" role="status"></div>`);
 const board=$('#rock'),c=$('canvas'),g=c.getContext('2d');
 g.scale(2,2);g.fillStyle='#e7b36d';g.fillRect(0,0,320,260);
 for(let n=0;n<2400;n++){
 g.fillStyle=['#fbd393','#c48b51','#dba25f','#ffd696'][n%4];
 let r=n%43?Math.random()*1.6:3+Math.random()*4;
 g.beginPath();g.ellipse(Math.random()*320,Math.random()*260,r,r*.67,Math.random()*3,0,7);g.fill()}
 g.globalCompositeOperation='destination-out';g.lineWidth=56;g.lineCap='round';
 let active=null,prev,done=false;
 const samples=[];
 for(let y=8;y<260;y+=8)for(let x=4;x<320;x+=8)samples.push([x,y]);
 function brush(e){
 if(done||active!==e.pointerId)return;
 const b=c.getBoundingClientRect(),x=(e.clientX-b.left)*320/b.width,y=(e.clientY-b.top)*260/b.height;
 let [a,h]=prev||[x,y],dx=x-a,dy=y-h;
 g.beginPath();g.moveTo(a,h);g.lineTo(x+.01,y);g.stroke();prev=[x,y];
 let count=0;
 for(let p of samples){
 if(!p[2]){let t=Math.max(0,Math.min(1,((p[0]-a)*dx+(p[1]-h)*dy)/(dx*dx+dy*dy||1)));
 p[2]=(p[0]-a-t*dx)**2+(p[1]-h-t*dy)**2<784}
 if(p[2])count++}
 const percent=Math.min(100,Math.floor(100*count/(samples.length*.64)));
 $('#pct').textContent=$('#meter').style.width=percent+'%';
 if(percent<100)return;
 done=true;c.style.transition='opacity .45s';c.style.opacity=0;
 $('#tip').innerHTML='スピノサウルスを発掘！<br>背中に帆（ほ）のように並ぶ長い骨を見てみよう。';
 $('#result').textContent='発掘成功！';
 if(!practice){read();if(!state.d.includes(4))state.d.push(4);save()}
 const next=btn(practice?'もう一度ほる':'調査ファイルへ',replay?'excavate(true,true)':practice?'excavate(true)':'home()','hot');
 setTimeout(()=>{
  if(!board.isConnected)return;
  const bones='<div style="max-width:300px;margin:14px auto;background:#704633;border-radius:16px;overflow:hidden">'+$('#rock svg').outerHTML+'</div>';
  quizWin(4,practice,replay,'スピノサウルスを発掘！<br>背中に帆（ほ）のように並ぶ長い骨を見てみよう。',bones+next)
 },1400)
 }
 board.onpointerdown=e=>{if(active!==null||done)return;active=e.pointerId;prev=null;board.setPointerCapture(active);brush(e)};
 board.onpointermove=brush;
 board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{if(active===e.pointerId)active=null}
}
