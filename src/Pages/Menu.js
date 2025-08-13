import React from "react";

export default function Menu({addToCart,getAdded}){

    
    const menuData =[{
        name : "Juicy Cheeseburger",
        price:120,
        image:"/images/juicy-cheeseburger.jpg"

    },
    {
      name: "Fries",
      price: 100,
      image: "/images/fries.jpg"
    },
    {
      name: "Pizza",
      price: 149,
      image: "/images/pizza.jpeg"
    },
    {
      name: "Frankie",
      price: 90,
      image: "/images/frankie.jpg"
    },
    {
      name: "Sandwich",
      price: 129,
      image: "/images/sandwich.jpeg"
    },
    {
      name: "Chocolate cookie frappe",
      price: 120,
      image: "/images/chocalte_shake.avif"
    },
    {
      name: "Toast bread with Blueberry",
      price: 79,
      image: "/images/toast1.avif"
    },
    {
      name: "Raspberry Cake",
      price: 99,
      image: "/images/rasberry cake.avif"
    },
    {
      name: "Pancakes with Blueberries",
      price: 149,
      image: "/images/pancakes.avif"
    },
    {
      name: "Pasta",
      price: 89,
      image: "/images/pasta.avif"
    }
];

    return(
        <>
        <div className="MenuSection pt-4">
        <h1 className="text-center text-light">Menu</h1>
        
            <div className="menuList d-flex ">
                {menuData.map((item,index)=>(
                <div key={index} className="card menuCard shadow bg-white rounded flex-shrink-1">
                    <img className="card-img-top menuImages" src={item.image} alt={item.name}/>
                    <div className="card-body">
                        <h5 className="card-title">{item.name}</h5>
                        <p className="card-text">Rs. {item.price}/-</p>
                    </div>
                    <button className="btn btn-primary" onClick={()=>addToCart(item)}>Add to Cart</button>
                </div>  
                ))}        
            </div>
        </div>
        </>
    )
}