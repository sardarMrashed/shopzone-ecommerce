import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
export default function Navbar(){
 const {cartItems}=useCart()
 let userInfo=null
 try {userInfo=JSON.parse(localStorage.getItem('userInfo'))} catch { /* Invalid stored session */ }
 const logout=()=>{localStorage.removeItem('userInfo');window.location.assign('/login')}
 const count=cartItems.reduce((sum,item)=>sum+item.quantity,0)
 const navClass=({isActive})=>'rounded-lg px-3 py-2 text-sm font-semibold '+(isActive?'bg-indigo-50 text-indigo-700':'text-slate-600 hover:text-indigo-700')
 return <header className="border-b border-slate-200 bg-white"><div className="bg-slate-900 px-4 py-2 text-center text-xs tracking-widest text-white">TECHNOLOGY · STYLE · LIFESTYLE</div><nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4"><Link to="/" className="text-2xl font-black tracking-tight text-slate-900">Shop<span className="text-indigo-600">Zone.</span></Link><div className="flex flex-wrap items-center gap-1"><NavLink to="/" className={navClass}>Discover</NavLink><NavLink to="/products" className={navClass}>Products</NavLink>{userInfo?<><NavLink to="/profile" className={navClass}>Account</NavLink><button onClick={logout} className="px-3 py-2 text-sm font-semibold">Logout</button></>:<><NavLink to="/login" className={navClass}>Login</NavLink><NavLink to="/register" className={navClass}>Register</NavLink></>}<Link to="/cart" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">Bag ({count})</Link></div></nav></header>
}