
const productos=[];
for(let i=1;i<=100;i++){productos.push({id:i,nombre:`Camiseta Retro ${i}`,precio:199000,img:'https://via.placeholder.com/300x400?text=SHIRetro+'+i});}
let carrito=[];
function render(lista=productos){
document.getElementById('productos').innerHTML=lista.map(p=>`<div class='card'><img src='${p.img}'><h3>${p.nombre}</h3><p>Gs. ${p.precio}</p><button onclick='add(${p.id})'>Agregar</button></div>`).join('');
}
function add(id){carrito.push(productos.find(x=>x.id===id));update();}
function update(){
cartCount.textContent=carrito.length;
let txt=carrito.map(x=>x.nombre).join(', ');
wa.href='https://wa.me/595984124927?text='+encodeURIComponent('Hola, quiero comprar: '+txt);
}
buscar.oninput=e=>render(productos.filter(p=>p.nombre.toLowerCase().includes(e.target.value.toLowerCase())));
function toggleDark(){document.body.classList.toggle('dark');}
render();update();
