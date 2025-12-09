import React from 'react'
import { Link } from "react-router-dom";
import Product from './Product';
function Navbar() {
  return (
    <div style={{  marginTop: "30px",
  display: "flex",
 
  gap: "35px",
  fontFamily: "Poppins, sans-serif",
  padding: "12px 20px",
  backdropFilter: "blur(10px)",
  background: "rgba(255, 255, 255, 0.6)",
  borderRadius: "14px",
  width: "fit-content",
  marginLeft: "850px",
  marginRight: "auto",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"}}>
        <Link style={{ textDecoration: "none",
  fontSize: "18px",
  color: "#333",
  fontWeight: "500",
  transition:" 0.3s ease",
  padding: "6px 10px",
  borderRadius: "8px"}} to='/product'>Product</Link>
        <Link style={{ textDecoration: "none",
  fontSize: "18px",
  color: "#333",
  fontWeight: "500",
  transition:" 0.3s ease",
  padding: "6px 10px",
  borderRadius: "8px"}} to='/profile'>Profile</Link>
        <Link style={{ textDecoration: "none",
  fontSize: "18px",
  color: "#333",
  fontWeight: "500",
  transition:" 0.3s ease",
  padding: "6px 10px",
  borderRadius: "8px"}} to='/about'>About</Link>
        
      
    </div>
  )
}

export default Navbar