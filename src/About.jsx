import React, { useState } from 'react'

function About() {

 
  return (
    <div>
      <div style={{  fontSize: "32px",
  textAlign: "center",
  fontWeight: "600",
  marginBottom: "15px",
  marginTop:"10px"}}>
        <b>Our Mission</b>
      </div>
      <p style={{fontFamily:"sans-serif",letterSpacing:"1px",lineHeight:"26px",textAlign:"center" ,
  fontSize: "16px",
  color: "#555"}}>
        We are dedicated to creating innovative solution <br />
         that simplify everydayy task. Our goal is to empower <br /> 
         users with tools that are both powerful and <br />
          inituitive,enhancing productivity and creativity</p>

          <h1 style={{ fontSize: "24px",
  marginTop: "40px",
  marginBottom: "20px",
  fontWeight: "600"}}>Contact us</h1>


  <div style={{ background: "#f7f9fc",
  padding: "18px 22px",
  borderRadius: "16px",
  marginBottom: "15px",
  boxShadow: "0px 4px 10px rgba(0,0,0,0.08)",
  transition: "0.2s"}}>

        <h2 style={{ margin: "0 0 6px 0",
  fontSize: "18px",
  fontWeight: "600"}}>Email : </h2>
        <p style={{fontSize: "15px",
  color: "#444",
  margin: "0"}}>abc@gamil.com</p>
  </div>
  <div style={{ background: "#f7f9fc",
  padding: "18px 22px",
  borderRadius: "16px",
  marginBottom: "15px",
  boxShadow: "0px 4px 10px rgba(0,0,0,0.08)",
  transition: "0.2s"}}>
        <h2 style={{ margin: "0 0 6px 0",
  fontSize: "18px",
  fontWeight: "600"}}>ph no : </h2>
        <p style={{fontSize: "15px",
  color: "#444",
  margin: "0"}}>3456-7428</p>
       </div>
         
    </div>
  )
}

export default About