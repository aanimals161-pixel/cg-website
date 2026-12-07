import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Leaf, ShieldCheck, ChevronLeft, ChevronRight, MapPin, Truck, Award, Quote } from 'lucide-react';
import { api } from '../api';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeleton';
import { Reveal } from '../components/Reveal';
import { useSEO } from '../components/seo';

const fade = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Home() {
  useSEO({ title: 'Premium Pakistani & Continental Restaurant', description: 'Order from Coconut Grove - signature BBQ, mandi, steaks, burgers and desserts. Fast delivery and pickup in Pakistan with premium quality.', path: '/' });
  const [featured, setFeatured] = useState([]);
  const [newItems, setNewItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const catRef = useRef(null);
  useEffect(() => {
    Promise.all([
      api.get('/api/products?popular=true&limit=4').then((d)=>setFeatured(Array.isArray(d)?d:[])).catch(()=>setFeatured([])),
      api.get('/api/products?newArrival=true&limit=4').then((d)=>setNewItems(Array.isArray(d)?d:[])).catch(()=>setNewItems([])),
      api.get('/api/categories').then((d)=>setCategories(Array.isArray(d)?d:[])).catch(()=>setCategories([])),
    ]).finally(() => setLoading(false));
  }, []);
  const scrollCats = (dir) => { if (catRef.current) catRef.current.scrollBy({ left: dir * 260, behavior: 'smooth' }); };

  return (
    <div className="page-luxe-bg">
            <section className="relative overflow-hidden" style={{ minHeight: 'calc(100vh - var(--header-height))', padding: 'clamp(48px,6vw,80px) 0', backgroundImage: `linear-gradient(90deg, rgba(20,39,34,.92) 0%, rgba(20,39,34,.72) 45%, rgba(20,39,34,.40) 100%), url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=75')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(180deg, transparent 0%, #1D322D 100%)' }} />
        <div className="hero-inner relative mx-auto grid items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" style={{ maxWidth: 1240 }}>
          <motion.div initial="hidden" animate="show" variants={fade} className="min-w-0">
            <p className="uppercase text-cg-gold" style={{ fontSize: 16, letterSpacing: '.3em', marginBottom: 12 }}>Premium Dining &amp; Delivery</p>
            <h1 className="font-display text-[#f2ead8]" style={{ fontSize: 'clamp(38px,5.6vw,84px)', lineHeight: 1.08, margin: 0 }}>Where Crafted Flavors Meet Timeless Elegance</h1>
            <p style={{ fontSize: 'clamp(16px,2.2vw,20px)', lineHeight: 1.7, maxWidth: 560, color: '#e8dfca', marginTop: 20 }}>Welcome to Coconut Grove - an elevated restaurant experience offering signature grills, continental classics, and handcrafted desserts. Dine in, pick up, or order to your door.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/menu" className="btn btn-gold">Order Now <ArrowRight size={18}/></Link>
              <Link to="/menu" className="btn btn-outline">Explore Menu</Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4 text-[#e8dfca]" style={{ fontSize: 15 }}>
              <span className="flex items-center gap-2"><Star className="text-cg-gold" size={18} fill="currentColor"/> 4.8 rating - loved for quality &amp; service</span>
              <span className="flex items-center gap-2"><Truck size={16} className="text-cg-gold"/> Delivery 45-60 min</span>
              <span className="flex items-center gap-2"><Clock size={16} className="text-cg-gold"/> Pickup 20-30 min</span>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, scale:.96}} animate={{opacity:1, scale:1}} transition={{duration:.6}} className="min-w-0">
            <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80" alt="Signature grilled dish at Coconut Grove" loading="eager" decoding="async" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 20, border: '1px solid rgba(255,210,74,.55)', boxShadow: '0 24px 60px rgba(0,0,0,.6), 0 0 0 6px rgba(255,210,74,.08)' }} />
          </motion.div>
        </div>
      </section>

      <section id="popular-categories" className="cg-container" style={{ paddingTop: 96, scrollMarginTop: 'var(--header-height)' }}>
        <div className="flex items-end justify-between gap-4">
          <div><p className="uppercase text-cg-gold" style={{ fontSize: 15, letterSpacing: '.25em', marginBottom: 10 }}>Browse</p><h2 className="font-display text-[#f2ead8]" style={{ fontSize: 'clamp(34px,3.4vw,48px)', margin: 0 }}>Popular Categories</h2></div>
          <Link to="/menu" className="shrink-0 font-semibold text-cg-gold hover:underline" style={{ fontSize: 17 }}>View full menu →</Link>
        </div>
        <div className="relative mt-6">
          <button type="button" onClick={() => scrollCats(-1)} aria-label="Scroll left" className="absolute -left-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cg-gold/60 bg-[#233833] text-cg-gold shadow md:flex"><ChevronLeft size={18}/></button>
          <div ref={catRef} className="flex overflow-x-auto" style={{ gap: 12, paddingBottom: 4, scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {categories.slice(0,12).map((c) => (<Link key={c._id} to={`/menu?category=${c.slug}`} className="shrink-0 rounded-full border border-[rgba(255,210,74,.5)] bg-[#233833] text-[#f2ead8] transition hover:bg-[linear-gradient(to_bottom,#FFE58A,#D4A017)] hover:text-[#142722]" style={{ fontSize: 16, padding: '12px 24px' }}>{c.name}</Link>))}
          </div>
          <button type="button" onClick={() => scrollCats(1)} aria-label="Scroll right" className="absolute -right-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cg-gold/60 bg-[#233833] text-cg-gold shadow md:flex"><ChevronRight size={18}/></button>
        </div>
      </section>

      <section className="cg-container" style={{ paddingTop: 72, paddingBottom: 56, scrollMarginTop: 'var(--header-height)' }}>
        <h2 className="font-display text-[#f2ead8]" style={{ fontSize: 'clamp(34px,3.4vw,48px)', margin: 0 }}>Bestselling Items</h2>
        <div className="mt-6 grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {loading && Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          {!loading && featured.map((p) => <Reveal key={p._id}><ProductCard product={p} /></Reveal>)}
          {!loading && !featured.length && <p className="text-[#e8dfca]/70" style={{ fontSize: 17 }}>Menu items will appear here once the server is connected and seeded.</p>}
        </div>
      </section>

      {!!newItems.length && (
        <section style={{ padding: '56px 0', scrollMarginTop: 'var(--header-height)', background: 'rgba(22,52,45,0.12)' }}>
          <div className="cg-container">
            <h2 className="font-display text-[#f2ead8]" style={{ fontSize: 'clamp(34px,3.4vw,48px)', margin: 0 }}>New Arrivals</h2>
            <div className="mt-6 grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
              {loading && Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}
              {!loading && newItems.map((p) => <Reveal key={p._id}><ProductCard product={p} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="cg-container" style={{ padding: '72px 0', scrollMarginTop: 'var(--header-height)' }}>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="uppercase text-cg-gold" style={{ fontSize: 15, letterSpacing: '.25em', marginBottom: 10 }}>Why Coconut Grove</p>
            <h2 className="font-display text-[#f2ead8]" style={{ fontSize: 'clamp(34px,3.4vw,48px)', margin: 0 }}>Crafted with Care, Served with Warmth</h2>
            <p style={{ fontSize: 20, lineHeight: 1.7, color: '#e8dfca', marginTop: 16 }}>From premium ingredients to meticulous preparation, every dish reflects our commitment to quality. Whether you're celebrating or craving comfort, we make it memorable.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[{i:Leaf,t:'Premium Ingredients',d:'Fresh, carefully sourced produce and proteins.'},{i:ShieldCheck,t:'Hygiene & Quality',d:'Prepared in a clean, professional kitchen.'},{i:Clock,t:'Fast, Reliable Service',d:'Timely pickup and delivery you can trust.'},{i:Star,t:'Signature Taste',d:'Recipes crafted by experienced chefs.'}].map((f)=> (<div key={f.t} className="rounded-[10px] border border-[rgba(255,210,74,.25)] bg-[#1E352F] p-4"><f.i className="text-cg-gold" size={22}/><h3 className="mt-2 font-semibold text-[#f2ead8]" style={{ fontSize: 18 }}>{f.t}</h3><p style={{ fontSize: 16, color: '#e8dfca' }}>{f.d}</p></div>))}
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80" alt="Restaurant ambiance" className="w-full rounded-[20px] border border-[rgba(255,210,74,.35)] object-cover shadow-lg" style={{ aspectRatio: '4/3' }} loading="lazy" />
        </div>
      </section>

      <section style={{ padding: '72px 0', background: 'rgba(29,50,45,0.6)' }}>
        <div className="cg-container">
          <h2 className="text-center font-display text-[#f2ead8]" style={{ fontSize: 'clamp(34px,3.4vw,48px)', margin: 0 }}>What Our Guests Say</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[{n:'Ayesha K.',t:'The smash burger and biryani are outstanding. Delivery was fast and packaging was premium.'},{n:'Hamza R.',t:'Beautiful ambiance and consistently great food. The BBQ platter is a must-try.'},{n:'Sara M.',t:'Ordering online was seamless and the food arrived hot. Coconut Grove never disappoints.'}].map((r)=>(
              <div key={r.n} className="rounded-[10px] border border-[rgba(255,210,74,.2)] bg-[#1E352F] p-6">
                <div className="flex gap-1 text-cg-gold">{[...Array(5)].map((_,i)=><Star key={i} size={16} fill="currentColor"/>)}</div>
                <p style={{ marginTop: 12, fontSize: 17, color: '#e8dfca', lineHeight: 1.6 }}>"{r.t}"</p>
                <p className="mt-4 font-semibold text-cg-gold" style={{ fontSize: 17 }}>{r.n}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cg-container" style={{ padding: '56px 0' }}>
        <Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[{icon:Award,title:"Chef's Signature",text:'Handcrafted recipes, premium ingredients, and consistent fine-dining taste in every order.'},{icon:ShieldCheck,title:'Quality & Hygiene',text:'Clean kitchen standards, careful packaging, and fresh preparation for every delivery/pickup.'},{icon:MapPin,title:'Delivery & Pickup',text:'Serving Lahore with reliable delivery (45-60 min) and quick pickup (20-30 min).'}].map((b)=> (
              <div key={b.title} className="rounded-[10px] border border-[rgba(255,210,74,.25)] bg-[#1E352F] p-6">
                <b.icon className="text-cg-gold" size={24}/>
                <h3 className="mt-3 font-semibold text-[#f2ead8]" style={{fontSize:20}}>{b.title}</h3>
                <p style={{fontSize:16,color:'#e8dfca',marginTop:8,lineHeight:1.7}}>{b.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="cg-container" style={{ padding: '0 0 72px' }}>
        <div className="grid items-center gap-8 rounded-[10px] border border-[rgba(255,210,74,.25)] bg-[#1E352F] p-8 md:grid-cols-2">
          <div>
            <p className="uppercase text-cg-gold" style={{ fontSize: 14, letterSpacing: '.2em', marginBottom: 8 }}>Visit / Order</p>
            <h2 className="font-display text-[#f2ead8]" style={{ fontSize: 'clamp(34px,3.4vw,48px)', margin: 0 }}>Visit or Order from Coconut Grove</h2>
            <p style={{ marginTop: 12, fontSize: 18, color: '#e8dfca', lineHeight: 1.8 }}>
              <a href="https://maps.app.goo.gl/nkV6HbgyCusZRTfZ6" target="_blank" rel="noreferrer" className="hover:text-cg-gold underline decoration-cg-gold/40 underline-offset-4">12 Garden Avenue, Lahore, Pakistan</a><br/>
              Open daily - Delivery &amp; Pickup available
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-[#e8dfca]">
              <span className="rounded-full border border-[rgba(255,210,74,.25)] bg-[#233833] px-3 py-2"><Truck size={14} className="mr-1 inline text-cg-gold"/> Delivery: 45-60 min</span>
              <span className="rounded-full border border-[rgba(255,210,74,.25)] bg-[#233833] px-3 py-2"><Clock size={14} className="mr-1 inline text-cg-gold"/> Pickup: 20-30 min</span>
              <span className="rounded-full border border-[rgba(255,210,74,.25)] bg-[#233833] px-3 py-2"><Award size={14} className="mr-1 inline text-cg-gold"/> Chef's Signature Menu</span>
            </div>
            <div style={{ marginTop: 24, display: 'flex', gap: 16, flexWrap: 'wrap' }}><Link to="/menu" className="btn btn-gold">Order Online</Link><a href="https://maps.app.goo.gl/nkV6HbgyCusZRTfZ6" target="_blank" rel="noreferrer" className="btn btn-outline">Get Directions</a></div>
          </div>
          <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80" alt="Coconut Grove restaurant ambiance" className="h-56 w-full rounded-[10px] object-cover md:h-72" loading="lazy" />
        </div>
      </section>    </div>
  );
}
