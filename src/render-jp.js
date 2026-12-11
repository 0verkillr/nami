/* NAMI: MARÉ NEGRA · src/render-jp.js
 * Decorações visuais: postes, máquinas de venda, placas, quebra-mar e árvores.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
function drawJP(){
 // Postes
 for(let i=280;i<2800;i+=420){ctx.fillStyle='#111';ctx.fillRect(i-camX,460-camY,6,50);ctx.fillStyle='#222';ctx.fillRect(i-12-camX,448-camY,30,4)}
 // Máquinas de venda
 for(let i=620;i<2400;i+=530){ctx.fillStyle='#d83a6f';ctx.fillRect(i-camX,410-camY,26,42);ctx.fillStyle='#fff';ctx.fillRect(i+4-camX,416-camY,18,12)}
 // Quebra‑mar no porto
 ctx.fillStyle='#555';for(let i=1900;i<2900;i+=50){ctx.fillRect(i-camX,960-camY,44,24)}
 // Árvores temperadas
 for(let i=340;i<2700;i+=370){ctx.fillStyle='#4a7c34';ctx.beginPath();ctx.arc(i-camX,400-camY,22,0,Math.PI*2);ctx.fill();ctx.fillStyle='#5c3d2e';ctx.fillRect(i-3-camX,410-camY,6,16)}
}
