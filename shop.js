const items = [ {
    item: "shirt",
    category: "clothing",
    price: "15"
    },
    {item: "pants",
    category: "clothing",
    price: "20"
    },
    {item: "jacket",
    category: "clothing" ,  
    price: "45" 
    },
    {item: "shorts",
    category: "clothing",
    price: "15"
    },
    {item: "socks",
    category: "clothing",
    price: "10"
    },
    {item: "hoodie",
    category: "clothing",
    price: "30"
    },
    {item: "shoe",
    category: "foot wear",
    price: "100"
    },
    {item: "slides",
    category: "foot wear",
    price: "30"
    },
    {item: "watch",
    category: "accessories",
    price: "500"
    },
    {item: "glasses",
    category: "accessories",
    price: "100"
    },
    {item: "hat",
    category: "accessories",
    price: "50"
    },
    {item: "chain",
    category: "accessories",
    price: "300"
    },
    {item: "earings",
    category: "accessories",
    price: "250"
    },
    {item: "ring",
    category: "accessories",
    price: "50"
    },
    {item: "bag",
    category: "accessories",
    price: "70"
    },
    {item: "belt",
    category: "accessories",
    price: "40"
    },
    {item: "bracelet",
    category: "accessories",
    price: "25"
    },
    {item: "necklace",
    category: "accessories",
    price: "75"
    },
    {item: "phone",
    category: "devices",
    price: "800"
    },
    {item: "laptop",
    category: "devices",
    price: "1000"
    },
]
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






