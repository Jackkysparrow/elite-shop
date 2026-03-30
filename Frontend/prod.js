<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Elite Shop – Products</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f4f4f4;
}

header {
  background: #111;
  color: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.products {
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 15px;
}

.product {
  background: white;
  padding: 12px;
  border-radius: 6px;
  box-shadow: 0 0 5px rgba(0,0,0,0.1);
  transition: 0.3s;
}

.product:hover {
  transform: translateY(-5px);
}

.product img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 5px;
}

.product h4 {
  margin: 8px 0 4px;
}

.product p {
  font-size: 14px;
  margin: 4px 0;
}

.product button {
  width: 100%;
  background: #2196f3;
  color: white;
  border: none;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
</head>

<body>

<header>
  <h2 id="title">Products</h2>
  <button onclick="history.back()">⬅ Back</button>
</header>

<div class="products" id="products"></div>

<script>

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* PRODUCTS DATA */

const items = {

/* MEN */
men: [
{n:"Cotton Shirt",d:"Premium cotton shirt",p:1299,i:"https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg"},
{n:"Denim Jeans",d:"Blue denim jeans",p:1799,i:"https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg"},
{n:"Formal Blazer",d:"Black stylish blazer",p:3499,i:"https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg"}
],

/* WOMEN */
women: [
{n:"Kurti",d:"Floral printed kurti",p:1199,i:"https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"},
{n:"Saree",d:"Traditional saree",p:2499,i:"https://images.pexels.com/photos/1133957/pexels-photo-1133957.jpeg"},
{n:"Party Gown",d:"Elegant gown",p:3999,i:"https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg"}
],

/* ACCESSORIES */
accessories: [
{n:"Sunglasses",d:"UV protected",p:1199,i:"https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg"},
{n:"Leather Wallet",d:"Premium leather wallet",p:699,i:"https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg"},
{n:"Handbag",d:"Stylish handbag",p:1799,i:"https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg"}
],

/* MOBILES */
mobiles: [
{n:"Samsung Galaxy",d:"128GB 5G phone",p:14999,i:"https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg"},
{n:"iPhone",d:"Latest Apple phone",p:49999,i:"https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg"},
{n:"OnePlus",d:"Fast charging smartphone",p:24999,i:"https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg"}
],

/* LAPTOPS */
laptops: [
{n:"HP Laptop",d:"Intel i5 laptop",p:62999,i:"https://images.pexels.com/photos/18105/pexels-photo.jpg"},
{n:"Dell Laptop",d:"Business laptop",p:58499,i:"https://images.pexels.com/photos/7974/pexels-photo.jpg"},
{n:"MacBook Air",d:"Apple M1 laptop",p:79999,i:"https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg"}
],

/* EDUCATIONAL BOOKS */
edu: [
{n:"Engineering Mathematics",d:"Engineering students book",p:699,i:"https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg"},
{n:"Data Structures",d:"DSA concepts",p:899,i:"https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg"},
{n:"DBMS",d:"Database systems",p:749,i:"https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg"}
]

};

/* GET CATEGORY */

const cat = new URLSearchParams(window.location.search).get("cat");
document.getElementById("title").innerText = cat.toUpperCase();

const container = document.getElementById("products");

/* SHOW PRODUCTS */

items[cat].forEach(x => {

container.innerHTML += `
<div class="product">
<img src="${x.i}">
<h4>${x.n}</h4>
<p>${x.d}</p>
<p><b>₹${x.p}</b></p>
<button onclick="add('${x.n}',${x.p})">Add to Cart</button>
</div>
`;

});

/* ADD TO CART */

function add(n,p){

if(!localStorage.getItem("loggedIn")){
alert("Please login first");
return;
}

cart.push({name:n,price:p});
localStorage.setItem("cart",JSON.stringify(cart));

alert("Added to cart");

}

</script>

</body>
</html>
