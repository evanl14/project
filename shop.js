

    const animalListings = [ {
    item: "Shirt",
    category: "clothing",
    price: "$15",
    img: "Shirt.jpg"
    },
    {item: "Pants",
    category: "clothing",
    price: "$20",
    img: "Pants.jpg"
    },
    {item: "Jacket",
    category: "clothing" ,  
    price: "$45" ,
    img: " Jacket.jpg"
    },
    {item: "Vest",
    category: "clothing",
    price: "$60",
    img: "vest.jpg"
    },
    {item: "Shorts",
    category: "clothing",
    price: "$15",
    img: "Shorts.webp"
    },
    {item: "Socks",
    category: "clothing",
    price: "$10",
    img: "Socks.jpg"
    },
    {item: "Hoodie",
    category: "clothing",
    price: "$30",
    img: "Hoodie.webp"
    },
    {item: "Shoe",
    category: "foot wear",
    price: "$100",
    img: "Shoes.jpg"

    },
    {item: "Slides",
    category: "foot wear",
    price: "$30",
    img: "Slides.jpg"
    },
    {item: "Watch",
    category: "accessories",
    price: "$15000",
    img: "Watch.jpg"
    },
    {item: "Glasses",
    category: "accessories",
    price: "$100",
    img: "glasses.jpg"

    },
    {item: "Hat",
    category: "accessories",
    price: "$50",
    img: "hat.jpg"

    },
    {item: "Chain",
    category: "accessories",
    price: "$300",
    img: "chain.jpg"
    },
    {item: "Earings",
    category: "accessories",
    price: "$250",
    img: "earings.jpg"
    },
    {item: "Ring",
    category: "accessories",
    price: "$50",
    img: "ring.jpg"
    },
    {item: "Bag",
    category: "accessories",
    price: "$70",
    img: "bag.jpg "
    },
    {item: "Belt",
    category: "accessories",
    price: "$40",
    img: "belt.jpg"
    },
    {item: "Bracelet",
    category: "accessories",
    price: "$25",
    img: "bracelet.jpg"
    },
    {item: "Phone",
    category: "devices",
    price: "$800",
    img: "phone.jpg"
    },
    {item: "Laptop",
    category: "devices",
    price: "$1000",
    img: "laptop.jpg"
    },
]



function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card">
        <h2 class="card-header">${item.item}</h2>
        <img class ="img"src="${item.img}" alt="" />
        <p>${item.price}</p>
        <button class="btn">Add to Cart</button>
        <button class="cart">Cart</button>
      </div> `,
  );
}

animalListings.forEach(inject);

//make 1 html card, comment it out
//select the container
//forEach on items to inject to screen
//select add cart buttons
const buttons = document.querySelectorAll("button");
buttons.forEach((button) => 
    button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
    
    }),
);
const cart = []
function addtocart(items){
cart.push(items.items)


/* function removefromcart(items){
cart.pop (items.items)
} */

return addtocart;
}

addtocart(items[2])
console.log(cart)

/* 

removefromcart(items[2])
console.log(cart)
 */

let cost = 0
function totalcost(){


for (let i = 0; i < cart.length; i++ ) {
    cost = cost + cart[i].price
}

return totalcost;



}


console.log(cart)
console.log(cost)
console.log(items[2,3])




























    /* clothing :'shirt', 'pants', 'jacket', 'shorts','socks','hoodie', 'socks','shoes'
    accessories : 'watch', 'glasses','slides','hat','chain','earings','ring','bag','belt','bracelet', 'necklace' 
    devices: 'phone', 'laptop'
    footwear : 'shoes' , 'slides'] */
console.log(items[0])






