import React, { useState } from 'react'
import ProfileDetails from './ProfileDetails';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { ProductContext } from './ProductContext';
export const products = [
  {
    id: 1,
    name: "Laptop",
    price: 45000,
    category: "Electronics",
    image: "https://images.jdmagicbox.com/quickquotes/images_main/asus-zenbook-14-ultra-thin-and-light-laptop-4-way-nanoedge-14-full-hd-intel-core-i7-8565u-8gb-lpddr3-ram-512gb-nvme-pcie-ssd-wi-fi-5-windows-10-silver-blue-ux431fa-es74-179008469-q9czu.jpg",
    brand: "Asus",
    size: [],
    description: "Ultra-thin 14” laptop with Intel i7, 8GB RAM and 512GB SSD.",
    reviews: [
      {user: "Mayuri", comment: "Excellent performance!", rating: 5},
      {user: "Rahul", comment: "Battery life is good.", rating: 4}
    ],
    warranty: "1 year manufacturer warranty"
  },
  {
    id: 2,
    name: "Mobile",
    price: 15000,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9iaWxlJTIwcGhvbmV8ZW58MHx8MHx8fDA%3D",
    brand: "Samsung",
    size: [],
    description: "Affordable mobile with 4GB RAM and 64GB storage.",
    reviews: [
      {user: "Sneha", comment: "Value for money!", rating: 4},
      {user: "Amit", comment: "Camera quality is nice.", rating: 4}
    ],
    warranty: "6 months manufacturer warranty"
  },
  {
    id: 3,
    name: "Shoes",
    price: 1200,
    category: "Fashion",
    image: "https://t4.ftcdn.net/jpg/04/79/11/23/360_F_479112366_dku6Ufwd9OVnRB3AZxonMgRzuZYeTTYY.jpg",
    brand: "Nike",
    size: [7,8,9,10],
    description: "Comfortable running shoes for daily wear.",
    reviews: [
      {user: "Rohit", comment: "Very comfortable.", rating: 5},
      {user: "Anita", comment: "Good for jogging.", rating: 4}
    ],
    warranty: "3 months manufacturer warranty"
  },
  {
    id: 4,
    name: "Watch",
    price: 2500,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0Y2h8ZW58MHx8MHx8fDA%3D",
    brand: "Fossil",
    size: [],
    description: "Classic analog watch with leather strap.",
    reviews: [
      {user: "Neha", comment: "Looks premium.", rating: 5},
      {user: "Kiran", comment: "Good build quality.", rating: 4}
    ],
    warranty: "1 year warranty"
  },
  {
    id: 5,
    name: "Tablet",
    price: 20000,
    category: "Electronics",
    image: "https://p1-ofp.static.pub/fes/cms/2022/09/26/tnik4tin85kmp8pb4fddrlrqumwtwc399319.png",
    brand: "Lenovo",
    size: [],
    description: "10-inch tablet with 128GB storage and Android OS.",
    reviews: [
      {user: "Shivani", comment: "Perfect for reading and streaming.", rating: 5},
      {user: "Manoj", comment: "Lightweight and fast.", rating: 4}
    ],
    warranty: "1 year manufacturer warranty"
  },
  {
    id: 6,
    name: "Bluetooth",
    price: 1800,
    category: "Electronics",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkzm330_QXVLpQJnT6jKW3ixSYYI9Vka9t6Q&s",
    brand: "JBL",
    size: [],
    description: "Portable Bluetooth speaker with clear sound.",
    reviews: [
      {user: "Sonal", comment: "Loud and clear.", rating: 5},
      {user: "Vikram", comment: "Battery lasts long.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 7,
    name: "Backpack",
    price: 900,
    category: "Fashion",
    image: "https://png.pngtree.com/png-clipart/20230927/original/pngtree-bag-school-png-png-image_13141451.png",
    brand: "Wildcraft",
    size: [],
    description: "Durable backpack for school and travel.",
    reviews: [
      {user: "Riya", comment: "Spacious and sturdy.", rating: 5},
      {user: "Arjun", comment: "Good quality.", rating: 4}
    ],
    warranty: "1 year warranty"
  },
  {
    id: 8,
    name: "Sunglasses",
    price: 600,
    category: "Accessories",
    image: "https://img.freepik.com/free-psd/elegant-black-gold-sunglasses-stylish-accessory_191095-79382.jpg?semt=ais_se_enriched&w=740&q=80",
    brand: "Ray-Ban",
    size: [],
    description: "Stylish UV-protected sunglasses.",
    reviews: [
      {user: "Tina", comment: "Looks classy.", rating: 5},
      {user: "Nikhil", comment: "Good protection.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 9,
    name: "Earbuds",
    price: 1200,
    category: "Electronics",
    image: "https://www.edyell.in/wp-content/uploads/2024/09/1.jpg",
    brand: "Boat",
    size: [],
    description: "Wireless earbuds with noise cancellation.",
    reviews: [
      {user: "Megha", comment: "Sound is clear.", rating: 4},
      {user: "Kunal", comment: "Fits well.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 10,
    name: "Keyboard",
    price: 700,
    category: "Electronics",
    image: "https://t3.ftcdn.net/jpg/02/37/70/96/360_F_237709628_GbyhqnU6MGLT2JdgvFEzZ8sD61fkXNNe.jpg",
    brand: "Logitech",
    size: [],
    description: "Mechanical keyboard with RGB lighting.",
    reviews: [
      {user: "Aditya", comment: "Nice tactile feedback.", rating: 5},
      {user: "Pooja", comment: "Looks good.", rating: 4}
    ],
    warranty: "1 year warranty"
  },
  {
    id: 11,
    name: "Mouse",
    price: 400,
    category: "Electronics",
    image: "https://i.pinimg.com/736x/b1/ad/e7/b1ade7d0e476181b8c08d164522d7ac8.jpg",
    brand: "HP",
    size: [],
    description: "Wireless mouse with ergonomic design.",
    reviews: [
      {user: "Ramesh", comment: "Works smoothly.", rating: 4},
      {user: "Sonia", comment: "Battery lasts long.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 12,
    name: "T-Shirt",
    price: 450,
    category: "Fashion",
    image: "https://png.pngtree.com/thumb_back/fh260/background/20230629/pngtree-d-render-of-a-black-t-shirt-closeup-with-space-for-image_3701003.jpg",
    brand: "Puma",
    size: ["S","M","L","XL"],
    description: "Cotton T-shirt, comfortable for daily wear.",
    reviews: [
      {user: "Maya", comment: "Soft and comfy.", rating: 5},
      {user: "Kiran", comment: "Good fit.", rating: 4}
    ],
    warranty: "3 months warranty"
  },
  {
    id: 13,
    name: "Jeans",
    price: 900,
    category: "Fashion",
    image: "https://t3.ftcdn.net/jpg/04/83/25/50/360_F_483255019_m1r1ujM8EOkr8PamCHF85tQ0rHG3Fiqz.jpg",
    brand: "Levi's",
    size: [28,30,32,34],
    description: "Denim jeans, perfect for casual wear.",
    reviews: [
      {user: "Sonal", comment: "Fits perfectly.", rating: 5},
      {user: "Rohit", comment: "Nice quality.", rating: 4}
    ],
    warranty: "3 months warranty"
  },
  {
    id: 14,
    name: "Formal Shoes",
    price: 1500,
    category: "Fashion",
    image: "https://5.imimg.com/data5/SELLER/Default/2021/3/JI/GI/BK/72978021/hd-mens-formal-leather-shoes.jpg",
    brand: "Bata",
    size: [7,8,9,10,11],
    description: "Leather formal shoes for office and events.",
    reviews: [
      {user: "Amit", comment: "Very comfortable.", rating: 5},
      {user: "Sneha", comment: "Looks classy.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 15,
    name: "Charger",
    price: 350,
    category: "Electronics",
    image: "https://rukminim2.flixcart.com/image/480/480/jn97frk0/battery-charger/q/n/e/hd-buy-2-1a-wall-charger-original-and-all-android-mobile-charger-original-imaf79fyzehh8szb.jpeg?q=90",
    brand: "Mi",
    size: [],
    description: "Fast charger compatible with multiple devices.",
    reviews: [
      {user: "Ramesh", comment: "Charges fast.", rating: 5},
      {user: "Anita", comment: "Compact design.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 16,
    name: "Power Bank",
    price: 1100,
    category: "Electronics",
    image: "https://t4.ftcdn.net/jpg/02/13/32/91/360_F_213329116_ZmDVbuM75dldZbeyVCiLurdhM9OHdZm2.jpg",
    brand: "Ambrane",
    size: [],
    description: "10000mAh power bank with fast charging.",
    reviews: [
      {user: "Sonal", comment: "Compact and powerful.", rating: 5},
      {user: "Vikram", comment: "Charges multiple devices.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 17,
    name: "Water Bottle",
    price: 250,
    category: "Accessories",
    image: "https://www.jiomart.com/images/product/original/rvckfvmchc/ideal-prime-durable-stainless-steel-single-wall-insulated-water-bottle-1100-ml-silver-leak-proof-office-bottle-sports-bottle-tracking-bottle-travel-bottle-pack-of-1-product-images-orvckfvmchc-p606554922-0-202312060042.jpg?im=Resize=(420,420)",
    brand: "Milton",
    size: [],
    description: "Stainless steel water bottle, 1100ml capacity.",
    reviews: [
      {user: "Tina", comment: "Leak-proof and durable.", rating: 5},
      {user: "Nikhil", comment: "Good for office use.", rating: 4}
    ],
    warranty: "1 year warranty"
  },
  {
    id: 18,
    name: "Wallet",
    price: 300,
    category: "Accessories",
    image: "https://5.imimg.com/data5/HM/XG/MY-3701638/mens-wallet-500x500.jpg",
    brand: "Wildhorn",
    size: [],
    description: "Leather wallet with multiple compartments.",
    reviews: [
      {user: "Rohit", comment: "Very stylish.", rating: 5},
      {user: "Anita", comment: "Good quality leather.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 19,
    name: "Cap",
    price: 200,
    category: "Fashion",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcjx6Kx0flFpvrjKvyOWjUkfr3JB2dmrDeqQ&s",
    brand: "Puma",
    size: ["S","M","L"],
    description: "Cotton cap, lightweight and comfortable.",
    reviews: [
      {user: "Mayuri", comment: "Perfect fit.", rating: 5},
      {user: "Kunal", comment: "Good quality.", rating: 4}
    ],
    warranty: "3 months warranty"
  },
  {
    id: 20,
    name: "Headphones",
    price: 900,
    category: "Electronics",
    image: "https://i.pinimg.com/736x/91/98/5c/91985c57708cbe532e984bbd0a54d118.jpg",
    brand: "Sony",
    size: [],
    description: "Over-ear headphones with clear sound and bass.",
    reviews: [
      {user: "Shiv", comment: "Good sound quality.", rating: 5},
      {user: "Riya", comment: "Comfortable for long use.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 21,
    name: "Smartwatch",
    price: 3000,
    category: "Electronics",
    image: "https://5.imimg.com/data5/SELLER/Default/2020/11/CS/FW/VL/15119067/41crkwnji4l.jpg",
    brand: "Apple",
    size: [],
    description: "Smartwatch with health tracking features.",
    reviews: [
      {user: "Neha", comment: "Very useful features.", rating: 5},
      {user: "Vikram", comment: "Looks stylish.", rating: 4}
    ],
    warranty: "1 year warranty"
  },
  {
    id: 22,
    name: "Jacket",
    price: 1600,
    category: "Fashion",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTvLNqOh64E_smyqXS-fMFDvGedVmap0KymQ&s",
    brand: "Puma",
    size: ["M","L","XL"],
    description: "Warm jacket for winters, comfortable and stylish.",
    reviews: [
      {user: "Rohit", comment: "Keeps me warm.", rating: 5},
      {user: "Anita", comment: "Good quality material.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 23,
    name: "Handbag",
    price: 1200,
    category: "Fashion",
    image: "https://5.imimg.com/data5/VN/XI/OU/SELLER-44417390/ladies-hand-bag-500x500.jpg",
    brand: "Lavie",
    size: [],
    description: "Stylish handbag, perfect for daily use.",
    reviews: [
      {user: "Sonal", comment: "Very spacious.", rating: 5},
      {user: "Riya", comment: "Good quality.", rating: 4}
    ],
    warranty: "6 months warranty"
  },
  {
    id: 24,
    name: "Necklace",
    price: 500,
    category: "Accessories",
    image: "https://png.pngtree.com/png-vector/20240930/ourmid/pngtree-gold-necklaces-isolated-on-white-transparent-background-png-image_13991266.png",
    brand: "Fossil",
    size: [],
    description: "Elegant gold-plated necklace for women.",
    reviews: [
      {user: "Maya", comment: "Looks beautiful.", rating: 5},
      {user: "Kiran", comment: "Good design.", rating: 4}
    ],
    warranty: "6 months warranty"
  }
];


function Product() {
 const {addtocart}=useContext(ProductContext)
  return (
    <div>
        <div style={{ display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: "25px",
  padding: "30px"}}>
        {
            products.map((val)=>(
               
                <div style={{background: "#fff",
  borderRadius: "18px",
  padding: "18px",
  boxShadow:" 0 4px 15px rgba(0,0,0,0.1)",
  transition:" 0.3s ease",
  display: "flex",
  flexDirection: "column",
  textAlign: "center"
                }}>
                    <h1 style={{ fontSize: "22px",
  marginBottom: "8px",
  color: "#333"}}>{val.name}</h1>
                   <img style={{ width: "100%",
  height: "200px",
  objectFit: "contain",
  borderRadius: "10px",
  marginBottom: "10px"}} src={val.image} alt="" />

                   <div style={{display:"flex"}}>

                    <h3 style={{ fontSize: "18px",
                    marginLeft:"30px",
  fontWeight: "bold",
  color: "#0a66c2",
  marginTop: "8px"}}>Rs.{val.price}</h3>
                    
                    <Link to={`/product/${val.id}`}>
                    <button  
                    style={{  padding: "10px 16px",
                      marginLeft:"20px",
  background: "#333",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  transition: "0.3s ease"}}>View details</button>
                    </Link>
                      </div> 
                   
                      <button style={{background: "#ff6b00",
                      marginTop:"5px",
                      marginLeft:"90px",
  color: "white",
  padding: "10px 16px",
  border: "none",
  borderRadius: "10px",
  fontSize: "15px",
  cursor: "pointer",
  transition: "0.3s ease"}}  onClick={()=>addtocart(val)} >Add to cart</button>
                  
                   
                </div>
            ))    
        }
        </div>
    </div>
  )
}

export default Product