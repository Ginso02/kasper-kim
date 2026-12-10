(() => {
  const canvas = document.getElementById('art-canvas'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const controls = ['density','motion','weight'].map(id => document.getElementById(id));
  const seedInput = document.getElementById('seed-input');
  const pointer = {x:.5,y:.5}; let seed = 1; let frame = 0;
  const rand = n => { const x = Math.sin(n * 127.1 + seed * 78.233) * 43758.5453; return x - Math.floor(x); };
  function draw() {
    const w=canvas.width,h=canvas.height,density=+controls[0].value,distortion=+controls[1].value/100,weight=+controls[2].value;
    ctx.fillStyle='#e8e7e2';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#141414';ctx.lineCap='square';
    const cx=w*pointer.x,cy=h*pointer.y;
    for(let i=0;i<density;i++){
      const y=(i+.5)*h/density;ctx.beginPath();ctx.lineWidth=weight*(.45+rand(i+3)*1.1);
      for(let x=0;x<=w;x+=12){
        const distance=Math.hypot((x-cx)/w,(y-cy)/h);
        const bend=Math.exp(-distance*distance*14)*distortion*230*Math.sin((x/w)*Math.PI*3+i*.17+seed);
        const wave=Math.sin(x*.012+i*.37+seed*.6)*distortion*28;
        const py=y+bend+wave;
        if(x===0)ctx.moveTo(x,py);else ctx.lineTo(x,py);
      }ctx.stroke();
    }
    ctx.fillStyle='#141414';ctx.font='14px monospace';ctx.fillText('KASPER KIM / ART LAB',36,h-35);ctx.textAlign='right';ctx.fillText(String(seed).padStart(3,'0'),w-36,h-35);ctx.textAlign='left';
  }
  function request(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})}
  controls.forEach(input=>input.addEventListener('input',()=>{document.getElementById(input.id+'-value').value=input.value;request()}));
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer.x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));pointer.y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));request()});
  seedInput.addEventListener('change',()=>{seed=Math.max(1,Math.min(9999,Math.round(Number(seedInput.value)||1)));seedInput.value=seed;request()});
  document.getElementById('regenerate').addEventListener('click',()=>{seed=seed===9999?1:seed+1;seedInput.value=seed;request()});
  document.getElementById('reset').addEventListener('click',()=>{seed=1;seedInput.value=seed;pointer.x=pointer.y=.5;['42','36','2'].forEach((v,i)=>{controls[i].value=v;document.getElementById(controls[i].id+'-value').value=v});request()});
  document.getElementById('download').addEventListener('click',()=>{draw();const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='kasper-kim-art-lab-'+String(seed).padStart(3,'0')+'.png';a.click()});
  draw();
})();
