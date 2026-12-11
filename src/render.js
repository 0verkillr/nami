/* NAMI: MARÉ NEGRA · src/render.js
 * Desenho do chão, prédios, água, jogador, NPCs, carros e escuridão.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
function render(){
 ctx.fillStyle='#2c3e22';ctx.fillRect(0,0,W,H);
 // Água
 ctx.fillStyle='#154560';ctx.fillRect(water.x-camX,water.y-camY,water.w,water.h);
 // Prédios
 for(const b of buildings){ctx.fillStyle='#222';ctx.fillRect(b.x-camX,b.y-camY,b.w,b.h);ctx.fillStyle='#111';ctx.fillRect(b.door.x-camX,b.door.y-camY,24,36)}
 // Decorações japonesas
 drawJP();
 // Carros
 for(const c of cars){if(c.sunk)continue;ctx.fillStyle=c.color;ctx.fillRect(c.x-22-camX,c.y-12-camY,44,24)}
 // NPCs
 for(const n of npcs){const l=npcLook(n);ctx.fillStyle=l.skin;ctx.beginPath();ctx.arc(n.x-camX,n.y-14-camY,7,0,Math.PI*2);ctx.fill();ctx.fillStyle=l.torso;ctx.fillRect(n.x-6-camX,n.y-7-camY,12,14)}
 // Jogador
 ctx.fillStyle='#e67e22';ctx.beginPath();ctx.arc(player.x-camX,player.y-14-camY,9,0,Math.PI*2);ctx.fill();ctx.fillStyle='#3498db';ctx.fillRect(player.x-7-camX,player.y-5-camY,14,16);
 // Escuridão
 const d=darkness();if(d>0){ctx.fillStyle='rgba(0,0,15,'+d*0.65+')';ctx.fillRect(0,0,W,H)}
}
