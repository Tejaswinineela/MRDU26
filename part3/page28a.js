const products=[
    {id:1,name:"Product1",price:25},
    {id:2,name:"Product2",price:35},
    {id:3,name:"Product3",price:45},

];
let cart=[]
function displayProducts(){
    products.forEach((product)=>console.log(product))
}

function addToCart(id){

}
displayProducts()
addToCart(2)
displayCart()
addToCart(1)
