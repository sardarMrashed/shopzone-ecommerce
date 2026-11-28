import { createContext, useState, useContext, useEffect } from 'react'
const CartContext=createContext()
const key='shopzone-cart-v2'
export const CartProvider=({children})=>{
 const [cartItems,setCartItems]=useState(()=>{
  try {const saved=JSON.parse(localStorage.getItem(key));return Array.isArray(saved)?saved.filter(i=>i&&typeof i._id==='string'&&Number.isFinite(i.price)&&Number.isInteger(i.quantity)&&i.quantity>0):[]} catch {return []}
 })
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(cartItems))}catch{/* Storage unavailable */}},[cartItems])
 const addToCart=product=>setCartItems(items=>{
  const existing=items.find(i=>i._id===product._id)
  if(!Number.isFinite(product.stock)||product.stock<=(existing?.quantity||0))return items
  return existing?items.map(i=>i._id===product._id?{...product,quantity:i.quantity+1}:i):[...items,{...product,quantity:1}]
 })
 const removeFromCart=id=>setCartItems(items=>items.filter(i=>i._id!==id))
 const clearCart=()=>setCartItems([])
 const totalPrice=cartItems.reduce((sum,i)=>sum+i.price*i.quantity,0)
 return <CartContext.Provider value={{cartItems,addToCart,removeFromCart,clearCart,totalPrice}}>{children}</CartContext.Provider>
}
export const useCart=()=>useContext(CartContext)
