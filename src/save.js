/* NAMI: MARÉ NEGRA · src/save.js
 * Salvamento e carregamento do progresso no localStorage.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
function saveGame(force){
 const s={x:player.x,y:player.y,money:state.money,time:state.time};
 localStorage.setItem('nami_save',JSON.stringify(s));
}
function loadGame(){
 const raw=localStorage.getItem('nami_save');
 if(!raw)return;
 const s=JSON.parse(raw);
 player.x=s.x;player.y=s.y;state.money=s.money;state.time=s.time;
}
