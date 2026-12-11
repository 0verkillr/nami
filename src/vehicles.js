/* NAMI: MARÉ NEGRA · src/vehicles.js
 * Veículos: lista de carros e a pickup do Ren.
 * Carregado como script comum (escopo global compartilhado); a ordem em index.html importa. */
const cars=[
 {x:1010,y:650,color:'#a52bff',name:'Carro roxo'},
 {x:760,y:420,color:'#00c9d8',name:'Carro azul'},
 {x:1370,y:850,color:'#ff4b9b',name:'Carro rosa'},
 {x:900,y:850,color:'#e8b63e',name:'Carro amarelo'},
 {x:1060,y:1000,color:'#e6ebf2',name:'Pickup do Ren',pickup:true}
];
cars.forEach(c=>{c.brand=BRANDS.cars[c.name];c.hx=c.x;c.hy=c.y;c.sunk=false;c.sinkT=0});
