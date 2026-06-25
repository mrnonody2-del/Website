// Yes clicked → show surprise
function yesClicked(){
  document.getElementById("questionSection").classList.add("hidden");
  document.getElementById("surpriseSection").classList.remove("hidden");

  const music = document.getElementById("romanticMusic");
  music.volume = 0;
  music.play();
  let vol=0;
  const fade = setInterval(()=>{ if(vol<0.5){vol+=0.01; music.volume=vol;} else{clearInterval(fade);} },100);

  createHearts();
  startConfetti();

  // allow scroll to see all texts
  const texts = document.querySelector('.texts');
  texts.style.opacity=1;
}

// No clicked → show angry reaction
function noClicked(){
  const angry = document.getElementById("angryReaction");
  angry.classList.remove("hidden");
  setTimeout(()=>{angry.classList.add("hidden");},1000);
}

// Hearts effect
function createHearts(){
  const container = document.querySelector('.hearts-container');
  setInterval(()=>{
    const heart=document.createElement('div');
    heart.innerText='💖';
    heart.style.position='absolute';
    heart.style.fontSize=Math.random()*30+20+'px';
    heart.style.left=Math.random()*window.innerWidth+'px';
    heart.style.animation='riseHeart 4s linear forwards';
    container.appendChild(heart);
    setTimeout(()=>{heart.remove();},4000);
  },300);
}
const styleSheet=document.styleSheets[0];
styleSheet.insertRule(`@keyframes riseHeart {0%{transform:translateY(0);}100%{transform:translateY(-100vh);opacity:0;}}`, styleSheet.cssRules.length);

// Confetti effect
function startConfetti(){
  const canvas=document.getElementById('confettiCanvas');
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
  const ctx=canvas.getContext('2d');
  const confettis=[];
  for(let i=0;i<150;i++){
    confettis.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*6+2,dx:(Math.random()-0.5)*2,dy:Math.random()*3+2,color:`hsl(${Math.random()*360},100%,50%)`});
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confettis.forEach(c=>{
      ctx.fillStyle=c.color;
      ctx.beginPath();
      ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
      ctx.fill();
      c.x+=c.dx; c.y+=c.dy;
      if(c.y>canvas.height){c.y=0;c.x=Math.random()*canvas.width;}
    });
    requestAnimationFrame(draw);
  }
  draw();
}
