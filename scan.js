let session=0,stream,frame;
function stopScan(){
 session++;clearTimeout(frame);stream?.getTracks().forEach(t=>t.stop());stream=null;
 const v=document.querySelector('video');if(v)v.srcObject=null
}
function leaveScan(){stopScan();home()}
function decodeTag(raw){
 try{
 const url=new URL(raw),target=new URL('index.html',location.href);
 const folder=new URL('.',target).pathname;
 const current=url.origin===target.origin&&[folder,folder+'index.html',folder.slice(0,-1)].includes(url.pathname);
 const preview=url.origin==='https://dino-mission-hakodate.sakaco.chatgpt.site'&&['/','/index.html'].includes(url.pathname);
 if(!current&&!preview)return -1;
 if(!url.searchParams.has('spot'))return -2;
 return codes.indexOf(url.searchParams.get('spot'))
 }catch{return -1}
}
async function scan(){
 stopScan();
 page('<div class="tag">FIELD SCANNER　 /　足あと調査</div><h2>足あとのQRを読み取ろう</h2><div style="position:relative;background:#123b31;border-radius:18px;overflow:hidden;aspect-ratio:1"><video muted autoplay playsinline style="width:100%;height:100%;object-fit:cover"></video><div style="position:absolute;inset:12%;border:3px solid #ffc66a;border-radius:14px;box-shadow:0 0 0 100vw #10292655"></div></div><p role="status" id="notice">カメラの使用を許可してね。</p><small>立ち止まって番号札にかざしてね。映像は端末内で読み取り、保存・送信しません。</small><div id="retry"></div>'+btn('カメラを閉じる','leaveScan()')+'<details><summary>４桁の調査コードを使う</summary><input id="code" inputmode="numeric" maxlength="4" aria-label="調査コード">'+btn('番号で登録','findCode()','hot')+'</details>');
 const token=session,v=$('video'),notice=$('#notice'),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
 function fail(e){if(session!==token)return;stopScan();notice.textContent=e.name==='NotAllowedError'?'カメラを使用できません。ブラウザでこのサイトのカメラを許可するか、下の４桁を使ってね。':'カメラを起動できませんでした。下の４桁でも遊べます。';$('#retry').innerHTML=btn('もう一度試す','scan()');$('details').open=true}
 try{
 const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:1280}}});
 if(session!==token){s.getTracks().forEach(t=>t.stop());return}
 stream=s;v.muted=true;v.srcObject=s;await v.play();if(session!==token)return;
 notice.textContent='オレンジの枠にQR全体を入れてね。';
 let count=0;
 setTimeout(()=>{
 if(session===token&&notice.textContent.startsWith('オレンジ'))notice.textContent='QRを枠の中央に合わせ、少し離してみてね。下の４桁でも登録できます。'
 },5500);
 function tick(){
 if(session!==token)return;
 try{let size=Math.min(v.videoWidth,v.videoHeight);
 if(size&&v.readyState>=2){
 const zoom=++count%3===0;
 if(zoom)size*=0.58;
 const side=640;
 if(canvas.width!==side||canvas.height!==side)canvas.width=canvas.height=side;
 ctx.drawImage(v,(v.videoWidth-size)/2,(v.videoHeight-size)/2,size,size,0,0,640,640);
 const qr=jsQR(ctx.getImageData(0,0,640,640).data,640,640,{inversionAttempts:count%4===0?'attemptBoth':'dontInvert'});
 if(qr){const i=decodeTag(qr.data);if(i>=0){stopScan();discover(i);return}notice.textContent=i===-2?'これはスタート用です。No.01〜06の足あとQRをかざしてね。':'QRを読み取りましたが、足あと用のコードと一致しません。下の４桁でも登録できます。'}
 }
 frame=setTimeout(tick,170)}catch(e){fail(e)}
 }
 tick()
 }catch(e){fail(e)}
}
addEventListener('pagehide',stopScan);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&document.querySelector('video'))leaveScan()})
