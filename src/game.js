/* NAMI: MARÉ NEGRA · src/game.js
 * Loop principal, câmera e atualização do mundo.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
function update(){
 // Câmera
 camX=player.x-W/2;camY=player.y-H/2;
 // Limites do mundo
 if(player.x<player.r)player.x=player.r;if(player.x>world.w-player.r)player.x=world.w-player.r;
 if(player.y<player.r)player.y=player.r;if(player.y>world.h-player.r)player.y=world.h-player.r;
}
function loop(){update();render();requestAnimationFrame(loop)}
loop();
