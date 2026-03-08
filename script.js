let carrito = [];

function agregarCarrito(nombre,precio){

carrito.push({nombre,precio});

alert("Producto agregado");

}

function mostrarCarrito(){

let lista = document.getElementById("listaCarrito");
lista.innerHTML="";

let total=0;

carrito.forEach(p=>{

let li=document.createElement("li");
li.textContent=p.nombre+" - $"+p.precio;

lista.appendChild(li);

total+=p.precio;

});

document.getElementById("total").textContent="Total: $"+total;

document.getElementById("carrito").style.display="block";

}

function cerrarCarrito(){

document.getElementById("carrito").style.display="none";

}

function pagar(){

let total=0;

let ticket="----- TICKET DE COMPRA -----<br>";

carrito.forEach(p=>{

ticket+=p.nombre+" - $"+p.precio+"<br>";
total+=p.precio;

});

ticket+="---------------------------<br>";
ticket+="TOTAL: $"+total+"<br>";
ticket+="Gracias por su compra<br>";
ticket+="Fashion Style Store";

document.getElementById("ticket").innerHTML=ticket;

carrito=[];

}