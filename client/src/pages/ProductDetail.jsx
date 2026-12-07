import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Clock, Leaf, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { api, fmtPKR, assetUrl } from '../api';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { Skeleton } from '../components/Skeleton';
import { useSEO } from '../components/seo';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [portion, setPortion] = useState('');
  const [instructions, setInstructions] = useState('');
  const [loading, setLoading] = useState(true);
  const { add } = useCart();
  useSEO({
    title: product?.name || 'Product',
    description: product?.description ? `${product.name} - ${product.description}` : 'View product details and order online from Coconut Grove.',
    image: product?.image || '/menu-bg.png',
    path: `/menu/${id || ''}`
  });

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get(`/api/products/${id}`).then((p) => { setProduct(p); if (p.portions?.[0]) setPortion(p.portions[0].label); }).catch(()=>setProduct(null)),
      api.get(`/api/products/${id}/related`).then(setRelated).catch(()=>setRelated([])),
    ]).finally(() => setLoading(false));
    window.scrollTo(0,0);
  }, [id]);

  if (loading) {
    return (
      <div className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="h-[360px] w-full rounded-[20px] sm:h-[480px]" />
          <div>
            <Skeleton className="h-6 w-32 rounded-full" />
            <Skeleton className="mt-4 h-10 w-3/4" />
            <Skeleton className="mt-4 h-20 w-full" />
            <Skeleton className="mt-6 h-10 w-40" />
            <Skeleton className="mt-6 h-12 w-48" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="container-page py-16 text-center text-cg-cream/70"><p className="text-xl">Product not found.</p><Link to="/menu" className="btn-gold mt-6 inline-flex">Back to Menu</Link></div>;
  const portionObj = product.portions?.find(p=>p.label===portion);
  const price = portionObj?.price ?? product.price;

  const addToCart = () => {
    add(product, qty, { portion, instructions, priceOverride: price });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="container-page py-10">
      <Link to="/menu" className="mb-5 inline-flex items-center gap-2 text-sm text-cg-gold hover:underline"><ArrowLeft size={16}/> Back to menu</Link>
      <div className="grid gap-8 lg:grid-cols-2">
        <img src={assetUrl(product.image) || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80'} alt={product.name} loading="eager" decoding="async" className="w-full rounded-[20px] border border-[rgba(255,210,74,.25)] object-cover shadow-lg" />
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap gap-2">
            {product.popular && <span className="rounded-full bg-cg-gold/15 px-3 py-1 text-sm font-semibold text-cg-gold">Chef's Signature</span>}
            {product.newArrival && <span className="rounded-full bg-cg-chip px-3 py-1 text-sm font-semibold text-cg-cream/80">New Arrival</span>}
            <span className="rounded-full border border-[rgba(255,210,74,.2)] bg-[#233833] px-3 py-1 text-sm text-cg-cream/80">Freshly Prepared</span>
          </div>
          <h1 className="font-display text-3xl text-[#f2ead8] sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-base leading-7 text-[#e8dfca]/85 sm:text-lg">{product.description}</p>
          <div className="mt-4 text-3xl font-semibold text-cg-gold">{fmtPKR(price)}</div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-[rgba(255,210,74,.2)] bg-[#1E352F] px-3 py-1.5 text-xs text-cg-cream/80"><Clock size={13} className="mr-1 inline text-cg-gold"/>Pickup 20-30 min</span>
            <span className="rounded-full border border-[rgba(255,210,74,.2)] bg-[#1E352F] px-3 py-1.5 text-xs text-cg-cream/80"><Truck size={13} className="mr-1 inline text-cg-gold"/>Delivery 45-60 min</span>
            <span className="rounded-full border border-[rgba(255,210,74,.2)] bg-[#1E352F] px-3 py-1.5 text-xs text-cg-cream/80"><Leaf size={13} className="mr-1 inline text-cg-gold"/>Serves 1-2</span>
          </div>

          {product.dietary?.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{product.dietary.map(d=><span key={d} className="rounded-full border border-[rgba(255,210,74,.25)] bg-[#233833] px-3 py-1 text-sm text-cg-cream/80">{d}</span>)}</div>}
          <p className="mt-3 text-xs text-cg-cream/55"><ShieldCheck size={13} className="mr-1 inline text-cg-gold"/>Ingredients/allergen info available on request. Please mention allergies in special instructions.</p>

          {product.portions?.length > 0 && (
            <div className="mt-6">
              <label className="label">Portion / Serves</label>
              <div className="flex flex-wrap gap-2">
                {product.portions.map(p => <button key={p.label} onClick={()=>setPortion(p.label)} className={`rounded-full border px-4 py-2 text-sm ${portion===p.label?'cg-gold-gradient text-[#142722] border-transparent':'border-[rgba(255,210,74,.35)] bg-[#233833] text-cg-cream'}`}>{p.label} ({fmtPKR(p.price)})</button>)}
              </div>
            </div>
          )}

          <div className="mt-6">
            <label className="label">Quantity</label>
            <div className="flex items-center gap-3">
              <button onClick={()=>setQty(q=>Math.max(1,q-1))} className="btn-outline !px-4 !py-2" aria-label="Decrease quantity"><Minus size={16}/></button>
              <span className="w-8 text-center text-lg font-semibold text-cg-cream">{qty}</span>
              <button onClick={()=>setQty(q=>q+1)} className="btn-outline !px-4 !py-2" aria-label="Increase quantity"><Plus size={16}/></button>
            </div>
          </div>
          <div className="mt-6">
            <label className="label">Special instructions / allergies (optional)</label>
            <textarea value={instructions} onChange={(e)=>setInstructions(e.target.value)} className="input" rows={2} placeholder="e.g., less spicy, no onions, nut allergy" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={addToCart} disabled={!product.available} className="btn btn-gold"><ShoppingBag size={18}/> {product.available ? 'Add to Cart' : 'Unavailable'}</button>
            <Link to="/cart" className="btn-outline">View Cart</Link>
          </div>
          <p className="mt-4 text-sm text-cg-cream/50">Category: <Link to={`/menu?category=${product.category?.slug}`} className="text-cg-gold underline">{product.category?.name}</Link></p>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-3xl text-[#f2ead8]">You May Also Like</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map(p => <ProductCard key={p._id} product={p} />)}</div>
        </div>
      )}
    </div>
  );
}
