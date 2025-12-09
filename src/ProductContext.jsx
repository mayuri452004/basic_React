import { createContext, useState } from "react";

export const ProductContext = createContext();


export function ProductProvider({children}) {
    const[cart,setcart]=useState([])
    const[deletecart,setdeletecart]=useState([])

    function addtocart(product){
            const exist=cart.find((item)=>item.id===product.id)

            if (exist) {
                console.log("exist");
                
      const updatedCart = cart.map((item) =>
        
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
      setcart(updatedCart);
    } else {
        console.log("not exist");
        
      setcart([...cart, { ...product, qty: 1 }]);
    }
  
    }



    function deletefromcart(product){
            const exist=cart.find((item)=>item.id===product.id)

            if (exist) {
              if(exist.qty===0){
                console.log("cannot decrese below 1");
                
                return
              }
                console.log("delete");
                
      const updatedCart = cart.map((item) =>
        
        item.id === product.id
          ? { ...item, qty: item.qty - 1  }
          : item
      );
      setcart(updatedCart);
    } else {
        console.log("not exist");
        
      setcart([...cart, { ...product, qty: 1 }]);
    }
  
    }


  return (
    <ProductContext.Provider value={{cart,addtocart,deletefromcart,deletecart}}>
            {children}
    </ProductContext.Provider>
  )
}

