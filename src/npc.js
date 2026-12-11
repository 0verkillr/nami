/* NAMI: MARÉ NEGRA · src/npc.js
 * NPCs aleatórios e nomeados (Yuna, Kenji, Riku) e aparência deles.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
const npcs=[];
for(let i=0;i<12;i++)npcs.push({x:500+(i*113)%1050,y:300+(i*97)%700,phase:i});
// NPC que cairia dentro da oficina vai para a rua em frente
for(const n of npcs)if(n.x>920&&n.x<1360&&n.y>860&&n.y<1100)n.y=1130;
// NPCs aleatórios que caíram dentro dos novos prédios saem para a rua
for(const n of npcs){for(let k=0;k<40&&buildings.some(b=>circleHitsRect(n.x,n.y+4,16,b));k++)n.y+=14}
// NPCs nomeados (ficam sempre no local fixo; dados em data-characters.js)
const NAMED=CHARACTERS.map(c=>({id:c.id,name:c.name,x:c.x,y:c.y,color:c.color}));   // personagens vêm de data-characters.js
for(const n of npcs)for(const m of NAMED)if(Math.hypot(n.x-m.x,n.y-m.y)<45)n.y+=60;
const NPC_LOOK={};CHARACTERS.forEach(c=>{NPC_LOOK[c.id]=c.look});
const RSKIN=['#f2a36c','#c98f68','#8d5a3b','#e0b08a'],RHAIR=['#1a1410','#4a2f22','#2b2b36','#8a6a3a'],RSHIRT=['#d64c9d','#36c8c7','#d5b54a','#7a5cff','#e5574a'],RPANTS=['#222b48','#3a3f52','#4a3b30'];
function npcLook(n){const p=n.phase;return {skin:RSKIN[p%4],hair:RHAIR[(p*3)%4],torso:RSHIRT[p%5],sleeve:RSHIRT[p%5],pants:RPANTS[p%3],shoes:'#e9e9f0',ext:[]}}
