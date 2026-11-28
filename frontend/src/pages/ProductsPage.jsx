import { useSearchParams, Link} from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react'
import API from '../api'
import { useCart } from '../context/CartContext'
const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value)
export default function ProductsPage(){
 const [products,setProducts]=useState([])
 const [loading,setLoading]=useState(true)
 const [error,setError]=useState('')
 const [search,setSearch]=useState('')
 const [params,setParams]=useSearchParams()
 const category=params.get('category')||''
 const [sort,setSort]=useState('default')
 const [retry,setRetry]=useState(0)
 const {addToCart,cartItems}=useCart()
 useEffect(()=>{
  const controller=new AbortController()
  setLoading(true);setError('')
  API.get('/api/products',{signal:controller.signal}).then(({data})=>{
   if(!Array.isArray(data)) throw new Error('Invalid catalog')
   if(!controller.signal.aborted)setProducts(data)
  }).catch(()=>{if(!controller.signal.aborted)setError('The catalog is temporarily unavailable. Please try again.')})
  .finally(()=>{if(!controller.signal.aborted)setLoading(false)})
  return ()=>controller.abort()
 },[retry])
 const filtered=useMemo(()=>{
  const query=search.trim().toLowerCase()
  const items=products.filter(p=>(!category||p.category===category)&&String(p.name).toLowerCase().includes(query))
  if(sort==='low')items.sort((a,b)=>a.price-b.price)
  if(sort==='high')items.sort((a,b)=>b.price-a.price)
  return items
 },[products,category,search,sort])
 const categories=[...new Set(['Electronics','Shoes','Clothing',...products.map(p=>p.category).filter(Boolean)])]
 return <main className="mx-auto max-w-7xl px-5 py-12">
 <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">The collection</p><h1 className="mb-3 mt-2 text-4xl font-black tracking-tight">Discover products</h1><p className="mb-8 text-slate-500">Find your next everyday essential.</p>
 <div className="mb-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-3"><label className="text-sm font-semibold">Search<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..." className="mt-2 w-full rounded-lg border border-slate-300 p-3"/></label><label className="text-sm font-semibold">Category<select value={category} onChange={e=>setParams(e.target.value?{category:e.target.value}:{})} className="mt-2 w-full rounded-lg border border-slate-300 p-3"><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label className="text-sm font-semibold">Sort by<select value={sort} onChange={e=>setSort(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 p-3"><option value="default">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
 {loading?<p role="status" className="py-16 text-center">Loading collection…</p>:error?<div role="alert" className="rounded-2xl border bg-white p-10 text-center"><p>{error}</p><button onClick={()=>setRetry(v=>v+1)} className="mt-4 rounded-lg bg-indigo-600 px-5 py-3 text-white">Try again</button></div>:<><p aria-live="polite" className="mb-5 text-sm text-slate-500">{filtered.length} products</p>{!filtered.length&&<p className="py-16 text-center">No products match your filters.</p>}<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(p=>{
 const quantity=cartItems.find(i=>i._id===p._id)?.quantity||0
 const unavailable=p.stock<=quantity
 return <article key={p._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-lg"><div className="aspect-[4/3] bg-slate-100"><img loading="lazy" src={p.image} alt={p.name} className="h-full w-full object-contain" onError={e=>{e.currentTarget.style.visibility='hidden'}}/></div><div className="p-5"><p className="text-xs font-bold uppercase tracking-widest text-indigo-700">{p.category}</p><Link to={`/products/${p._id}`}>
   <h2 className="mt-2 text-xl font-bold hover:text-indigo-600">
     {p.name}
   </h2>
 </Link><p className="my-3 text-sm text-slate-500">{p.description}</p><div className="flex flex-wrap items-center justify-between gap-3"><strong className="text-2xl">{money(p.price)}</strong><button disabled={unavailable} onClick={()=>addToCart(p)} className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">{p.stock<=0?'Out of stock':unavailable?'Stock limit':'Add to bag'}</button></div></div></article>
 })}</div></>}
 </main>
}
