import React, { useContext, useState } from 'react'
import './App.css'
import { useParams } from 'react-router-dom'
import { products } from "./Product.jsx";
import { ProductContext } from './ProductContext.jsx';
function Profile() {
  const {id}=useParams()
  const{cart,deletefromcart,deletecart}=useContext(ProductContext)
  const[follow,setFollow]=useState(false)
 
 
  return (
    <div style={{fontFamily:"sans-serif"}}>
     
      <h1 style={{ textAlign: "center",
  fontSize: "32px",
  color: "#333",
  marginBottom: "5px"}}>Modern Minimalist</h1>
      <h3 style={{ textAlign: "center",
  fontSize: "18px",
  color: "#666",
  marginBottom: "20px"}}>Sustainable products for the modern minimalist</h3>
       
      {
        cart.map((item)=>(
          <div style={{display: "flex",
  alignItems: "center",
  justifyContent: "flexStart",
  gap: "40px",
  margin: "15px auto",
  padding: "15px 25px",
  width: "70%",
  background: "#fafafa",
  borderRadius: "16px",
  boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
  transition: "transform .2s"}}>
            <div style={{ fontSize: "20px",
  fontWeight: "600",
  color: "#333",
  flex: "2" }}>{item.name}</div>
            
            <h2 style={{ width: "90px",
  padding: "5px",
  border: "2px solid #008cff",
  borderRadius: "12px",
  textAlign: "center",
  fontWeight: "bold",
  color: "#008cff",
  background: "#e8f3ff"}}>{item.qty}</h2>
   
              <button style={{ padding: "6px 14px",
  background: "#ff4d4d",
  border: "none",
  color: "white",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  transition: "0.3s"}} onClick={()=>deletefromcart(item)}>Delete</button>
          </div>
        ))
      }

     
<div className={follow ? "card-follow":"card"} style={{textAlign:"center", padding: "15px"}}>
        <h2 style={{fontFamily:"sans-serif"}}>Modern Minimalist</h2>
      <button style={{padding: "10px 20px",
  fontSize: "16px",
  background: "#008cff",
  border: "none",
  color: "white",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "10px",
  transition: "0.3s"}} onClick={()=>setFollow(!follow)}> {
        follow ? "following" : "follow"
      }</button>
      </div>
    </div>
  )
}

export default Profile