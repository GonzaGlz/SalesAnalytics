const storeName = prompt ("ingresa el nombre de tu negocio");

console.log(storeName);

const totalOrders = parseInt(prompt ("ingresa la contidad de unidades"));

console.log(totalOrders);

const totalRevenue = parseFloat(prompt("Ingresos totales"));

console.log(totalRevenue);

const averageOrderValue = totalRevenue / totalOrders;
//KPI (Key Performance Indicator) Average Order Value (AOV)

console.log(averageOrderValue);

alert("Su negocio " + (storeName) + " tiene un AOV de " + (averageOrderValue))


