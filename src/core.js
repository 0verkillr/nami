/* NAMI: MARÉ NEGRA · src/core.js
 * Canvas, tamanho da tela (resize) e dimensões do mundo.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
const c=document.getElementById('game'),ctx=c.getContext('2d');
const joy=document.getElementById('joy'),stick=document.getElementById('stick');
const toast=document.getElementById('toast'),hint=document.getElementById('hint');
const breathBox=document.getElementById('breath'),breathFill=document.getElementById('breathfill');
let W,H,dpr,camX=0,camY=0,toastTimer;
const world={w:3000,h:1200};      // Alpha 1.7: mapa estendido a leste (porto em x 1830..3000)
function resize(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',resize);resize();
