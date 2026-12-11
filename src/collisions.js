/* NAMI: MARÉ NEGRA · src/collisions.js
 * Colisões círculo-retângulo e círculo-círculo.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
function circleHitsRect(cx,cy,cr,rx,ry,rw,rh){
 const closestX=Math.max(rx,Math.min(cx,rx+rw));
 const closestY=Math.max(ry,Math.min(cy,ry+rh));
 const dx=cx-closestX,dy=cy-closestY;
 return (dx*dx+dy*dy)<(cr*cr);
}
function circleHitsCircle(x1,y1,r1,x2,y2,r2){
 const dx=x1-x2,dy=y1-y2;
 return Math.sqrt(dx*dx+dy*dy)<(r1+r2);
}
