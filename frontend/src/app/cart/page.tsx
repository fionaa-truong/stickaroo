"use client";

import { useEffect, useState } from "react";

export default function Cart() {
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState([
    {
        product_id: 1234,
        product_name: "Freddy",
        seller_name: "FrogPrints",
        stock: 12,
        price: 12.30,
        quantity: 1,
        image: "fred_stk.png"
      },
      {
        product_id: 1245,
        product_name: "Cappybara",
        seller_name: "CappyPrints",
        stock: 9,
        price: 12.30,
        quantity: 1,
        image: "capybara_stk.png"
      }
  ])
    
  //const cart = cartItems[0];
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  useEffect(() => {
    const saved = localStorage.getItem("stickarooUser");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const updateQuantity = (index: number, newQuantity: number) => {
    const update = [...items];
    update[index].quantity = newQuantity;
    setItems(update);
  }

  const deleteItem = (index: number) => {
    const update = items.filter((_, i) => i !== index);
    setItems(update)
  }


  return (
    //<div className="relative w-full max-w-md mx-auto bg-center p-8">
      <div className= "relative w-full max-w-2xl mx-auto bg-center pt-10">
      
        {/* Cart Box */}
        <div className="relative w-full max-auto" style={{ height: "35rem"}}> 
          <img src="/stickers/cart.png" className="w-full h-full object-contain"/>
        
          {/* Header */}
          <h1 className="animate-gradient bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-3xl font-extrabold text-transparent absolute w-full" style={{ top: "1rem" }}>
            Your Shopping Cart
          </h1>

          {/* Cart Items */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[80%]" style={{ top: "8.5rem" }}> 
          {items.map((item, i) => ( 
            <div key={item.product_id} className="flex items-start justify-between py-4 " style={{ top: "2rem" }}> 

            {/* Image, Name, Seller, Stock */}
            <div className="flex gap-4"> 
              <div className="w-28 h-28 object-contain -ml-6">
                <img src={`/stickers/${item.image}`}/> 
              </div>

              <div> 
                <p className="text-[#CA8787] text-lg font-semibold">{item.product_name}</p>
                <p className="text-[#E8A0BF] text-lg">{item.seller_name}</p>
                <p className="text-[#E8A0BF] text-lg">Stock: {item.stock}</p>

              </div>
            </div>
            
            {/* Price */}
            <div className="flex flex-col items-center w-20">
              <p className="text-xl font-bold text-[#AC87C5]">
                ${item.price.toFixed(2)}
              </p>
              {/* Quantity */}
            <select value ={item.quantity} onChange={(e) => updateQuantity(i, Number(e.target.value))} className="mt-2 p-1 rounded-xl w-14 text-center" style={{backgroundColor: "#E5D9F2", color: "#756AB6", border: "2px solid #756AB6"}}>
              {Array.from({ length: item.stock }, (_, n) => n + 1).map(
                (num) => (
                <option key={num} value={num} className="text-[#AC87C5]">
                  {num}
                </option>
                )
              )}
            </select>
            {/* Delete Button */}
            <div className="w-10 flex text-sm text-[#AC87C5] items-center justify-center">
              <button onClick={() => deleteItem(i)} className="text-[#AC87C5 text-sm hover:underline]">
                Delete
              </button>
              </div>
            </div>

            
            </div>
          ))}
          </div>

          {/* Total */}
          <div className="animate-gradient absolute text-xl font-bold text-[#AC87C5] bg-clip-text text-transparent" style={{ bottom: "3.5rem", left: "70%"}}>
            Total: ${total.toFixed(2)}
          </div>
          <button className="absolute left-1/2 -translate-x-1/2 mt-4 w-40 py-2 font-semibold text-sm rounded-xl" style={{ backgroundColor: "#E5D9F2", color: "#756AB6", border: "2px solid #756AB6", bottom: "1rem", left: "79%", width: "120px", padding: "6px 0" }}>
            Checkout  →
          </button>
        </div>
      </div>
    
  );
}
