/* NAMI: MARÉ NEGRA · src/player.js
 * Ren: estado do jogador, controles virtuais (estado) e velocidades.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
const player={x:180,y:170,speed:2.4,r:9,running:false,breath:100,face:1,anim:0,moving:false};
let keys={},joyVec={x:0,y:0},insideCar=-1;
let scene='house';                       // 'house' (residência, andar de cima) | 'world' (mapa + oficina)
// ===== LÓGICA (separada do desenho) =====
// Velocidades em px/segundo (antes eram px/frame; 2.4*60 = 144)
const WALK=144, DRIVE=274;
