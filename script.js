const loader=document.getElementById("loader");
const loaderBar=document.getElementById("loaderBar");
const loaderPercent=document.getElementById("loaderPercent");
let lv=0;
const loadTimer=setInterval(()=>{
  lv+=Math.random()*5+2;
  if(lv>=100){lv=100;clearInterval(loadTimer);setTimeout(()=>loader.classList.add("hide"),350)}
  loaderBar.style.width=lv+"%";
  loaderPercent.textContent=Math.floor(lv)+"%";
},45);

const presentation=document.querySelector(".presentation");
const slides=[...document.querySelectorAll(".slide")];
const currentSlide=document.getElementById("currentSlide");
const dotsBox=document.getElementById("dots");
let current=0;
let progressStarted=false;

slides.forEach((_,i)=>{
  const d=document.createElement("div");
  d.className="dot"+(i===0?" active":"");
  d.addEventListener("click",()=>goToSlide(i));
  dotsBox.appendChild(d);
});
const dots=[...document.querySelectorAll(".dot")];

function updateNav(i){
  current=i;
  currentSlide.textContent=String(i+1).padStart(2,"0");
  dots.forEach((d,n)=>d.classList.toggle("active",n===i));
}
function goToSlide(i){
  i=(i+slides.length)%slides.length;
  slides[i].scrollIntoView({behavior:"smooth",block:"start"});
  updateNav(i);
  if(i===slides.length-1) startFutureJudge();
}
document.getElementById("nextBtn").onclick=()=>goToSlide(current+1);
document.getElementById("prevBtn").onclick=()=>goToSlide(current-1);

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const i=slides.indexOf(e.target);
      if(i>=0){updateNav(i);if(i===slides.length-1)startFutureJudge();}
    }
  });
},{root:presentation,threshold:.65});
slides.forEach(s=>observer.observe(s));

document.addEventListener("keydown",e=>{
  if(["ArrowRight","ArrowDown"," "].includes(e.key)){e.preventDefault();goToSlide(current+1)}
  if(["ArrowLeft","ArrowUp"].includes(e.key)){e.preventDefault();goToSlide(current-1)}
});

let tx=0,ty=0;
document.addEventListener("touchstart",e=>{
  tx=e.changedTouches[0].screenX;ty=e.changedTouches[0].screenY;
},{passive:true});
document.addEventListener("touchend",e=>{
  const dx=e.changedTouches[0].screenX-tx;
  const dy=e.changedTouches[0].screenY-ty;
  if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>50) goToSlide(current+(dx<0?1:-1));
},{passive:true});

function startFutureJudge(){
  if(progressStarted)return;
  progressStarted=true;
  const bar=document.getElementById("progressBar");
  const pct=document.getElementById("percent");
  const msg=document.getElementById("progressMessage");
  const start=performance.now(),duration=12000;
  function frame(t){
    const r=Math.min((t-start)/duration,1);
    const eased=1-Math.pow(1-r,2);
    const v=Math.floor(eased*100);
    bar.style.width=v+"%";pct.textContent=v+"%";
    msg.textContent=v<25?"LANGKAH AWAL":v<50?"MEMBANGUN DASAR":v<75?"MEMPERKUAT KEMAMPUAN":v<100?"MENDEKATI CITA-CITA":"100% — SIAP MELANGKAH";
    if(r<1)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const canvas=document.getElementById("particles"),ctx=canvas.getContext("2d");
let ps=[];
function resize(){canvas.width=innerWidth;canvas.height=innerHeight}
resize();addEventListener("resize",resize);
const count=innerWidth<760?28:65;
for(let i=0;i<count;i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.3+Math.random()*1.2,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2});
function particles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ps.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>canvas.width)p.vx*=-1;
    if(p.y<0||p.y>canvas.height)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(148,163,184,.45)";ctx.fill();
  });
  for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
    const dx=ps[i].x-ps[j].x,dy=ps[i].y-ps[j].y,d=Math.hypot(dx,dy);
    if(d<115){ctx.beginPath();ctx.moveTo(ps[i].x,ps[i].y);ctx.lineTo(ps[j].x,ps[j].y);ctx.strokeStyle="rgba(96,165,250,.05)";ctx.stroke()}
  }
  requestAnimationFrame(particles);
}
particles();
