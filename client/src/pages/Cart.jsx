import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { api, fmtPKR, assetUrl } from '../api';
import { useSEO } from '../components/seo';

export default function Cart() {
  useSEO({ title: 'Your Cart', description: 'Review your Coconut Grove order and proceed to secure checkout.', path: '/cart' });
  const { items, updateQty, remove, subtotal, deliveryCharge, total, orderType, setOrderType } = useCart();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [applied, setApplied] = useState('');
  const nav = useNavigate();
  const finalTotal = Math.max(0, subtotal + deliveryCharge - discount);

  const applyCoupon = async () => {
    if (!coupon.trim()) return;
    try {
      const r = await api.post('/api/coupons/validate', { code: coupon, subtotal });
      const d = Math.min(r.discount || 0, subtotal);
      setDiscount(d); setApplied(r.code);
      toast.success(`Coupon ${r.code} applied`);
    } catch (e) { setDiscount(0); setApplied(''); toast.error(e.message); }
  };

  if (!items.length) return (
    <div className="container-page py-20 text-center">
      <ShoppingBag size={48} className="mx-auto text-cg-gold/60" />
      <h1 className="mt-4 font-display text-3xl text-[#f2ead8]">Your cart is empty</h1>
      <p className="mt-2 text-cg-cream/65">Add something delicious from our menu.</p>
      <Link to="/menu" className="btn-gold mt-6">Browse Menu</Link>
    </div>
  );

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-4xl text-[#f2ead8]">Your Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {items.map((i) => (
            <div key={i.key} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <img src={assetUrl(i.image) || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=70'} alt={i.name} loading="lazy" className="h-24 w-full rounded-[10px] object-cover sm:w-24" />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-[#f2ead8]">{i.name}</h3>
                {i.portion && <p className="text-sm text-cg-cream/60">{i.portion}</p>}
                {i.instructions && <p className="text-sm text-cg-cream/55">Note: {i.instructions}</p>}
                <p className="mt-1 text-cg-gold">{fmtPKR(i.price)}</p>
              </div>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <div className="flex items-center gap-2">
                  <button onClick={()=>updateQty(i.key, i.quantity-1)} className="rounded-full border border-[rgba(255,210,74,.35)] bg-[#233833] p-1.5 text-cg-cream" aria-label="Decrease quantity"><Minus size={14}/></button>
                  <span className="w-6 text-center text-cg-cream">{i.quantity}</span>
                  <button onClick={()=>updateQty(i.key, i.quantity+1)} className="rounded-full border border-[rgba(255,210,74,.35)] bg-[#233833] p-1.5 text-cg-cream" aria-label="Increase quantity"><Plus size={14}/></button>
                </div>
                <div className="w-24 text-right font-semibold text-[#f2ead8]">{fmtPKR(i.price * i.quantity)}</div>
                <button onClick={()=>remove(i.key)} className="text-red-400 hover:text-red-300" aria-label="Remove item"><Trash2 size={18}/></button>
              </div>
            </div>
          ))}
        </div>
        <div className="card h-fit p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl text-[#f2ead8]">Order Summary</h2>
          <div className="mt-4 flex gap-2">
            <button onClick={()=>setOrderType('delivery')} className={`flex-1 rounded-full border px-3 py-2 text-sm font-semibold ${orderType==='delivery'?'cg-gold-gradient text-[#142722] border-transparent':'border-[rgba(255,210,74,.35)] bg-[#233833] text-cg-cream'}`}>Delivery</button>
            <button onClick={()=>setOrderType('pickup')} className={`flex-1 rounded-full border px-3 py-2 text-sm font-semibold ${orderType==='pickup'?'cg-gold-gradient text-[#142722] border-transparent':'border-[rgba(255,210,74,.35)] bg-[#233833] text-cg-cream'}`}>Pickup</button>
          </div>
          <div className="mt-5 space-y-2 text-sm text-cg-cream/85">
            <div className="flex justify-between"><span>Subtotal</span><span>{fmtPKR(subtotal)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{orderType==='delivery'?fmtPKR(deliveryCharge):'Free'}</span></div>
            {discount > 0 && <div className="flex justify-between text-green-400"><span>Discount ({applied})</span><span>-{fmtPKR(discount)}</span></div>}
            <div className="flex justify-between border-t border-[rgba(255,210,74,.2)] pt-2 text-base font-semibold text-[#f2ead8]"><span>Total</span><span className="text-cg-gold">{fmtPKR(finalTotal)}</span></div>
          </div>
          <p className="mt-3 text-xs text-cg-cream/50">Taxes (if configured) are calculated at checkout.</p>
          <div className="mt-5 flex gap-2">
            <input value={coupon} onChange={(e)=>setCoupon(e.target.value.toUpperCase())} className="input !py-2" placeholder="Coupon code" />
            <button onClick={applyCoupon} className="btn-outline !px-4 !py-2">Apply</button>
          </div>
          <button onClick={()=>nav('/checkout', { state: { coupon: applied, discount, orderType } })} className="btn-gold mt-5 w-full">Proceed to Checkout <ArrowRight size={16}/></button>
        </div>
      </div>
    </div>
  );
}
