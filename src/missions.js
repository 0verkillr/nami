/* NAMI: MARÉ NEGRA · src/missions.js
 * Etapas da história (introdução), dinheiro de recompensa e faixa de missão concluída.
 * Os dados vêm de data-story.js; as missões em si ficam em data-missions.js + quest.js.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
const story={stage:'casa'};
function setStage(n){if(STAGES.indexOf(n)>STAGES.indexOf(story.stage)){story.stage=n;onStage(n)}}
function onStage(n){/* GANCHO: a cutscene/missões futuras podem reagir às etapas aqui */ OUTFITS.forEach(o=>{if(o.unlock===n)unlockOutfit(o.id)});if(n==='livre')notify(STORY_TEXT.livre)}
function playIntro(){/* GANCHO: cutscene de abertura entra aqui numa atualização futura */ notify(STORY_TEXT.intro);return false}
function addMoney(n,why){state.money+=n;notify((why||'Recompensa')+' · +¥ '+n);saveGame(true)}   // progresso da missão é salvo sozinho
function showBanner(title,reward){
 bannerEl.innerHTML='<b>MISSÃO CONCLUÍDA</b><span>'+title+'</span><i>'+reward+'</i>';bannerEl.style.display='block';
 setTimeout(()=>{bannerEl.style.display='none'},4500);
}
