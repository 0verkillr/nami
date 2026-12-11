/* NAMI: MARÉ NEGRA · src/clock.js
 * Relógio do jogo e escuridão conforme a hora.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
function fmtTime(m){m=((Math.floor(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function clockText(){return fmtTime(state.time)}
// Escuridão 0..1 conforme a hora: dia 07–17, entardecer 17–21, noite 21–05, amanhecer 05–07
function darkness(){const h=state.time/60;if(h>=6.5&&h<17)return 0;if(h>=17&&h<19.5)return (h-17)/2.5;if(h>=19.5||h<5)return 1;return 1-(h-5)/1.5}
