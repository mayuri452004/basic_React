import React from 'react'
import { useParams } from 'react-router-dom'
import  { products } from './Product.jsx'

function ProfileDetails() {
    const{id}=useParams()
    console.log(id);
    
    const item = products.find((p)=>p.id===Number(id));
    console.log(item);
     if (!item) return <h2>Product not found!</h2>;
  return (
    <div>
        <h1>{item.name}</h1>
       <h2>{item.category}</h2>
       <h2 style={{ fontSize: "20px",fontWeight: "600", color: "#444",marginBottom: "10px"}}>{item.brand}</h2>
        <div style={{ fontSize: "30px",
  fontWeight: "bold",
  color: "#008000",
  marginBottom: "20px"}}>Rs.{item.price}</div>
        <p  style={{ fontSize: "18px",
  marginBottom: "20px",
  color: "#333"}}>{item.description}</p>
       
        <h2>{item.size}</h2>
        <h2 style={{  background: "#f3f9f3",padding: "12px",
  borderLeft: "5px solid #2ecc71",
  borderRadius: "6px",
  fontSize: "16px",
  marginBottom: "20px"}}>{item.warranty}</h2>
      {
        item.reviews.map((rev)=>(
            <div style={{background: "#f9f9f9",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "15px",
  borderLeft: "4px solid #4b7bec"}}>
              <div style={{ fontWeight: "600",
  fontSize: "17px"}}>{rev.user}</div>
              <div style={{fontSize: "15px",
  color: "#f39c12",
  fontWeight: "bold"}}>{rev.rating}</div>
              <div style={{ marginTop: "8px",
  fontSize: "16px",
  color: "#555"}}>{rev.comment}</div>
            </div>
        ))
      }
     
    </div>
  )
}

export default ProfileDetails