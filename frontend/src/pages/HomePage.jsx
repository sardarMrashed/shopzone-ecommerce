import { Link } from 'react-router-dom'
const categories = [['Electronics','01','Upgrade your setup'],['Shoes','02','Move your way'],['Clothing','03','Make it yours']]
export default function HomePage() {
 return <main className="mx-auto max-w-7xl px-5 py-8">
 <section className="relative overflow-hidden rounded-3xl bg-slate-900 px-7 py-16 text-white md:px-16 md:py-24">
 <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl"/>
 <div className="relative grid items-center gap-10 md:grid-cols-2"><div>
 <p className="mb-5 text-xs font-bold uppercase tracking-widest text-indigo-300">The everyday collection / ShopZone</p>
 <h1 className="text-5xl font-black tracking-tight md:text-7xl">Upgrade your everyday.</h1>
 <p className="my-7 max-w-md text-lg text-slate-300">Discover technology, footwear and lifestyle essentials in one place.</p>
 <Link to="/products" className="inline-block rounded-xl bg-indigo-600 px-7 py-4 font-bold hover:bg-indigo-500">Explore collection →</Link>
 </div><div aria-hidden="true" className="flex aspect-square max-h-80 items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/30 to-slate-800"><svg viewBox="0 0 240 240" className="w-3/4" fill="none"><circle cx="120" cy="120" r="105" stroke="#818cf8" strokeOpacity=".4"/><path d="M55 130V100a65 65 0 0 1 130 0v30" stroke="#e0e7ff" strokeWidth="16" strokeLinecap="round"/><rect x="36" y="112" width="43" height="76" rx="19" fill="#a5b4fc"/><rect x="161" y="112" width="43" height="76" rx="19" fill="#a5b4fc"/></svg></div></div>
 </section>
 <section className="py-14"><p className="text-xs font-bold uppercase tracking-widest text-indigo-700">Find your next favorite</p><h2 className="mb-7 mt-2 text-3xl font-bold tracking-tight">Shop by category</h2><div className="grid gap-4 md:grid-cols-3">{categories.map(([name,number,description])=><Link key={name} to={'/products?category='+encodeURIComponent(name)} className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-indigo-500 hover:shadow-lg"><span className="text-sm font-bold text-indigo-600">{number} / COLLECTION</span><h3 className="mt-12 text-2xl font-bold">{name} →</h3><p className="mt-2 text-slate-500">{description}</p></Link>)}</div></section>
 <footer className="border-t border-slate-200 py-8 text-sm text-slate-500">ShopZone · Full-stack e-commerce portfolio project</footer>
 </main>
}