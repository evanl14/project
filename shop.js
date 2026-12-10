

    const products = [ {
    item: "Shirt",
    category: "clothing",
    price: 15,
    img: "Shirt.jpg"
    },
    {item: "Pants",
    category: "clothing",
    price: 20,
    img: "Pants.jpg"
    },
    {item: "Jacket",
    category: "clothing" ,  
    price: 45 ,
    img: " Jacket.jpg"
    },
    {item: "Vest",
    category: "clothing",
    price: 60,
    img: "vest.jpg"
    },
    {item: "Shorts",
    category: "clothing",
    price: 15,
    img: "Shorts.webp"
    },
    {item: "Socks",
    category: "clothing",
    price: 10,
    img: "Socks.jpg"
    },
    {item: "Hoodie",
    category: "clothing",
    price: 30,
    img: "Hoodie.webp"
    },
    {item: "Shoe",
    category: "foot wear",
    price: 100,
    img: "Shoes.jpg"

    },
    {item: "Slides",
    category: "foot wear",
    price: 30,
    img: "Slides.jpg"
    },
    {item: "Watch",
    category: "accessories",
    price: 15000,
    img: "Watch.jpg"
    },
    {item: "Glasses",
    category: "accessories",
    price: 100,
    img: "glasses.jpg"

    },
    {item: "Hat",
    category: "accessories",
    price: 50,
    img: "hat.jpg"

    },
    {item: "Chain",
    category: "accessories",
    price: 300,
    img: "chain.jpg"
    },
    {item: "Earings",
    category: "accessories",
    price: 250,
    img: "earings.jpg"
    },
    {item: "Ring",
    category: "accessories",
    price: 50,
    img: "ring.jpg"
    },
    {item: "Bag",
    category: "accessories",
    price: 70,
    img: "bag.jpg "
    },
    {item: "Belt",
    category: "accessories",
    price: 40,
    img: "belt.jpg"
    },
    {item: "Bracelet",
    category: "accessories",
    price: 25,
    img: "bracelet.jpg"
    },
    {item: "Phone",
    category: "devices",
    price: 800,
    img: "phone.jpg"
    },
    {item: "Laptop",
    category: "devices",
    price: 1000,
    img: "laptop.jpg"
    },
]



function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item = "${item.item}">
        <h2 class="card-header">${item.item}</h2>
        <img class ="img"src="${item.img}" alt="" />
        <p>${item.price}</p>
        <button class="btn">Add to Cart</button>
     <button class="cart">
  <img src="Cart.png" alt="" /> Cart (<span class="cart-count">0</span>)
</button>
<button class = "removebtn" data-item = "${item.item}" >Remove</button> 

      </div> `,
  );
}

function injectbuttons() {
    const container = document.querySelector(".container");

    container.insertAdjacentHTML(
        "beforebegin",
        `
        <button class="filterbtn" data-category="all">All</button>
        <button class="filterbtn" data-category="clothing">Clothing</button>
        <button class="filterbtn" data-category="foot wear">Footwear</button>
        <button class="filterbtn" data-category="accessories">Accessories</button>
        <button class="filterbtn" data-category="devices">Devices</button>
        `
    );
}




function filter(category) {
    const container = document.querySelector(".container");
    container.innerHTML = "";
    for (let i = 0; i < products.length; i++) {
    if (category === "all" || products[i].category === category) {
    inject(products[i]);

        }

    }

}

const cart = [];

function addtocart(items) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].item === items) {
      cart.push(products[i]);
      break;
    }
  }
}

function updatecartcount() {
    const counts = document.querySelectorAll(".cart-count");

    for (let i = 0; i < counts.length; i++) {
        counts[i].textContent = cart.length;
    }

    displaycart();
}

products.forEach(inject);

const container = document.querySelector(".container");

container.insertAdjacentHTML(
    "afterend",
    `<div id="shoppingcart">
        <h2>Shopping Cart</h2>
        <div id="cartitems"></div>
        <h3>Total Price: $<span id="total">0</span></h3>
    </div>`
);




container.addEventListener("click", function(event) {
    if (event.target.classList.contains("btn")) {
    const itemname = event.target.closest(".card").getAttribute("data-item");
    addtocart(itemname);
    updatecartcount();

    }

if (event.target.classList.contains("removebtn")) {
 const itemname = event.target.getAttribute("data-item");
 removefromcart(itemname);
 updatecartcount();
    }

});

injectbuttons();

const filterbutton = document.querySelectorAll(".filterbtn");

filterbutton.forEach((button) => {
    button.addEventListener("click", function(event) {

        const category = event.target.getAttribute("data-category");

        console.log(category);

        filter(category);

    });
});




function removefromcart(itemName) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].item === itemName) {
      cart.splice(i, 1);
      break;
    }
  }
}




function totalcost(){
let cost = 0

for (let i = 0; i < cart.length; i++ ) {
    cost = cost + cart[i].price
}

return cost;



}
function displaycart() {
    const cartitems = document.querySelector("#cartitems");

    cartitems.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {
        cartitems.innerHTML += `
            <p>${cart[i].item} - $${cart[i].price}</p>
        `;
    }

    document.querySelector("#total").textContent = totalcost();
}

console.log(cart)





























    /* clothing :'shirt', 'pants', 'jacket', 'shorts','socks','hoodie', 'socks','shoes'
    accessories : 'watch', 'glasses','slides','hat','chain','earings','ring','bag','belt','bracelet', 'necklace' 
    devices: 'phone', 'laptop'
    footwear : 'shoes' , 'slides'] */
console.log(items[0])






