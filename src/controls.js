/* NAMI: MARÉ NEGRA · src/controls.js
 * Joystick virtual e leitura de entrada.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
joy.addEventListener('touchstart',e=>e.preventDefault());
joy.addEventListener('touchmove',e=>{
 e.preventDefault();
 const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 let dx=e.touches[0].clientX-cx,dy=e.touches[0].clientY-cy;
 const l=Math.hypot(dx,dy);if(l>35){dx=dx/l*35;dy=dy/l*35}
 stick.style.left=40+dx+'px';stick.style.top=40+dy+'px';
 joyVec.x=dx/35;joyVec.y=dy/35;
});
joy.addEventListener('touchend',()=>{stick.style.left='40px';stick.style.top='40px';joyVec.x=0;joyVec.y=0});
