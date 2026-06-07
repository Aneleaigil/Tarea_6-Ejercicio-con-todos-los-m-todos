const productos = [
    { nombre: "Laptop",  precio: 1200, stock: 5 },
    { nombre: "Mouse",   precio: 25,   stock: 0 },
    { nombre: "Monitor", precio: 350,  stock: 3 },
    { nombre: "Teclado", precio: 80,   stock: 8 }
  ]
  
  // filtrar productos con stock disponible >0//

  let ProductStock = productos.filter(function(productos) {
    return productos.stock>0; });// se filtran los productos que tienen stock mayor a 0, es decir, los que están disponibles para la venta});
console.log(ProductStock); // Se muestra el nuevo array con los objetos que cumplen la condición de ser tipo 'n>0'

// agregar descuento del 15% a cada producto//
let descuento = productos.map(function(productos) {
    return {
        nombre:productos.nombre,
        precioConDescuento: productos.precio * 0.85 
    };  
});
console.log(descuento);

// Caulcular el valor total del inventario //
let totalPorproducto = productos.map(function(productos) {
    return {
        nombre: productos.nombre,
        valorTotal: productos.precio * productos.stock
    };
});
let totalInventario = productos.reduce(function(ProductStock, producto) {

    return ProductStock + producto.precio * producto.stock;
}, 0);
console.log('Total Inventario' + ' ' + totalInventario);

// funcion para encontrar el primer producto con mas alto valor se usa find, en este caso solo hay uno//

let productoMasCaro = productos.find(function(productos) {
    return productos.precio > 1000; // se busca el primer producto que tenga un precio mayor a 1000
});
console.log(productoMasCaro);

// async para guardar el inventario en una promesa


    async function guardarInventario(totalInventario) { 
    try{

        await new Promise(function(resolve, reject) {
            setTimeout(resolve, 5000); 

        });

    console.log("Inventario Guardado" + ' ' + totalInventario); // se muestra el mensaje "guardado" seguido del valor total del inventario después de un retraso de 2 segundos
                    
    } 
    catch (error) {
        console.error(error);      
    }
}
guardarInventario(totalInventario);
       
