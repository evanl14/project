const items = [ {
    item: "shirt",
    category: "clothing"
    },
    {item: "pants",
    category: "clothing"
    },
    {item: "jacket",
    category: "clothing"    
    },
    {item: "shorts",
    category: "clothing"
    },
    {item: "socks",
    category: "clothing"
    },
    {item: "hoodie",
    category: "clothing"
    },
    {item: "shoe",
    category: "foot wear"
    },
    {item: "slides",
    category: "foot wear"
    },
    {item: "watch",
    category: "accessories"
    },
    {item: "glasses",
    category: "accessories"
    },
    {item: "hat",
    category: "accessories"
    },
    {item: "chain",
    category: "accessories"
    },
    {item: "earings",
    category: "accessories"
    },
    {item: "ring",
    category: "accessories"
    },
    {item: "bag",
    category: "accessories"
    },
    {item: "belt",
    category: "accessories"
    },
    {item: "bracelet",
    category: "accessories"
    },
    {item: "necklace",
    category: "accessories"
    },
    {item: "phone",
    category: "devices"
    },
    {item: "laptop",
    category: "devices"
    },
]
const cart = []
function addtocart(item){
cart.push(item.item)
}

function removefromcart(item){
cart.pop (item.item)
}



addtocart(items[2])
console.log(cart)

removefromcart(items[2])
console.log(cart)



























    /* clothing :'shirt', 'pants', 'jacket', 'shorts','socks','hoodie', 'socks','shoes'
    accessories : 'watch', 'glasses','slides','hat','chain','earings','ring','bag','belt','bracelet', 'necklace' 
    devices: 'phone', 'laptop'
    footwear : 'shoes' , 'slides'] */
console.log(items[0])






