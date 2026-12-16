const $ = (s) => document.querySelector(s);
const gate = $('#gate'), gateForm = $('#gateForm'), gateInput = $('#gateInput'), gateError = $('#gateError');
const slides = [...document.querySelectorAll('.slide')], controls = $('#controls');
let active = 0;
for (let i=0;i<48;i++){const p=document.createElement('span');p.className='particle';p.textContent=i%3?'✧':'·';p.style.left=Math.random()*100+'%';p.style.top=Math.random()*100+'%';p.style.fontSize=(8+Math.random()*13)+'px';p.style.animationDelay=Math.random()*4+'s';$('#particles').append(p);}
const symbols=['♥','♡','ღ','✧'];
for(let i=0;i<42;i++){const h=document.createElement('span');h.className='heart';h.textContent=symbols[i%symbols.length];h.style.left=Math.random()*100+'%';h.style.setProperty('--size',(10+Math.random()*22)+'px');h.style.setProperty('--dur',(10+Math.random()*14)+'s');h.style.setProperty('--delay',(-Math.random()*22)+'s');h.style.setProperty('--drift',(Math.random()*100-50)+'px');h.style.setProperty('--op',(.18+Math.random()*.36).toFixed(2));$('#hearts').append(h);}
function showSlide(index){
 active=Math.max(0,Math.min(index,slides.length-1));
 slides.forEach((slide,i)=>{const on=i===active;slide.classList.toggle('active',on);slide.hidden=!on;slide.setAttribute('aria-hidden',on?'false':'true');});
 $('#stepCount').textContent=String(active+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 $('#stepProgress').style.width=((active+1)/slides.length*100)+'%';
 $('#prevStep').disabled=active===0;$('#nextStep').textContent=active===slides.length-1?'Finish ✦':'Next →';
}
gateForm.addEventListener('submit',e=>{e.preventDefault();if(gateInput.value.trim()==='0718'){gate.classList.add('hide');setTimeout(()=>gate.style.display='none',850);showSlide(0);controls.classList.remove('visible');}else{gateError.textContent='Hint yaad karo: Our Birthday ♥';gateInput.value='';gateInput.focus();$('.gate-card').animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(0)'}],{duration:300});}});
$('#startJourney').addEventListener('click',()=>{showSlide(1);controls.classList.add('visible');});
$('#prevStep').addEventListener('click',()=>showSlide(active-1));
$('#nextStep').addEventListener('click',()=>{if(active<slides.length-1)showSlide(active+1);else $('#celebrateBtn').click();});
const audio=new Audio('music.mp3');audio.preload='auto';let musicStarted=false;
audio.addEventListener('timeupdate',()=>{if(audio.currentTime>=65)audio.currentTime=30;});
audio.addEventListener('ended',()=>{audio.currentTime=30;audio.play().catch(()=>{});});
$('#soundToggle').addEventListener('click',async()=>{const label=$('#soundToggle b');if(!audio.paused){audio.pause();label.textContent='Play music';return;}try{if(!musicStarted||audio.currentTime<30||audio.currentTime>=65)audio.currentTime=30;await audio.play();musicStarted=true;label.textContent='Music on';}catch(_){label.textContent='Tap to play';}});
function confetti(amount){const colors=['#e5b67d','#f18ca7','#fff0e9','#c66a86'];for(let i=0;i<amount;i++){const el=document.createElement('i');el.style.cssText=`position:fixed;z-index:25;top:-12px;left:${Math.random()*100}vw;width:${5+Math.random()*6}px;height:${8+Math.random()*9}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'2px'};pointer-events:none;`;el.animate([{transform:'translate3d(0,0,0) rotate(0)',opacity:1},{transform:`translate3d(${Math.random()*180-90}px,110vh,0) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:3000+Math.random()*2500,delay:Math.random()*500,easing:'cubic-bezier(.2,.7,.4,1)'});document.body.append(el);setTimeout(()=>el.remove(),6500);}}
$('#cutCake').addEventListener('click',()=>{$('#cakeStage').classList.add('cut');$('#cakeMessage').classList.add('show');$('#cutCake').textContent='Cake cut! Happy birthday ♥';$('#cutCake').disabled=true;confetti(100);});
$('#celebrateBtn').addEventListener('click',()=>{$('#finalMessage').classList.add('show');$('#celebrateBtn').textContent='A little more magic ♥';confetti(150);});
showSlide(0);
