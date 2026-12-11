/* NAMI: MARÉ NEGRA · src/ui.js
 * Interface, notificações, toast e banner.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
function notify(text){
 toast.textContent=text;toast.classList.add('show');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);
}
