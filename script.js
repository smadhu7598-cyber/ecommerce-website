const products = [

{
id:1,
name:"Smartphone",
price:500,
category:"Electronics",
image:"images/phone.jpg"
},

{
id:2,
name:"Laptop",
price:900,
category:"Electronics",
image:"images/laptop.jpg"
},

{
id:3,
name:"Running Shoes",
price:120,
category:"Shoes",
image:"images/shoes.jpg"
},

{
id:4,
name:"T-Shirt",
price:40,
category:"Clothes",
image:"images/tshirt.jpg"
},

{
id:5,
name:"Watch",
price:150,
category:"Electronics",
image:"images/watch.jpg"
},

{
id:6,
name:"Headphones",
price:80,
category:"Electronics",
image:"images/headphones.jpg"
}

]

let cart = JSON.parse(localStorage.getItem("cart")) || []

function displayProducts(list){

const container = document.getElementById("productContainer")

if(!container) return

container.innerHTML=""

list.forEach(p=>{

container.innerHTML+=`

<div class="card">

<img src="${p.image}">
<h3>${p.name}</h3>
<p>$${p.price}</p>

<button onclick="addToCart(${p.id})">
Add to Cart
</button>

</div>

`

})

}

displayProducts(products)

function addToCart(id){

let product = products.find(p=>p.id===id)

cart.push(product)

localStorage.setItem("cart",JSON.stringify(cart))

updateCartCount()

}

function updateCartCount(){

let count=document.getElementById("cartCount")

if(count)
count.innerText=cart.length

}

updateCartCount()


const search=document.getElementById("search")

if(search){

search.addEventListener("input",function(){

let value=search.value.toLowerCase()

let filtered=products.filter(p=>
p.name.toLowerCase().includes(value)
)

displayProducts(filtered)

})

}


const category=document.getElementById("category")

if(category){

category.addEventListener("change",function(){

let value=category.value

if(value==="all"){

displayProducts(products)

}

else{

let filtered=products.filter(p=>p.category===value)

displayProducts(filtered)

}

})

}


function displayCart(){

let cartBox=document.getElementById("cartItems")

if(!cartBox) return

let total=0

cartBox.innerHTML=""

cart.forEach((item,index)=>{

total+=item.price

cartBox.innerHTML+=`

<div>

${item.name} - $${item.price}

<button onclick="removeItem(${index})">Remove</button>

</div>

`

})

document.getElementById("totalPrice").innerText=total

}

displayCart()


function removeItem(i){

cart.splice(i,1)

localStorage.setItem("cart",JSON.stringify(cart))

location.reload()

}


function login(){

let user=document.getElementById("username").value

let pass=document.getElementById("password").value

let msg=document.getElementById("loginMsg")

if(user==="admin" && pass==="1234"){

msg.innerText="Login Successful"

}
else{

msg.innerText="Invalid Login"

}

}