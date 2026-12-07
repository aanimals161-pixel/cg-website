import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Minus, Plus, ShieldCheck, Truck, Clock } from 'lucide-react';
import { api, fmtPKR, assetUrl } from '../api';
import { useCart, DELIVERY_FEE } from '../context/CartContext';
import { useSEO } from '../components/seo';

export default function Checkout() {
  useSEO({ title: 'Checkout', description: 'Secure checkout for your Coconut Grove order. Delivery or pickup available.', path: '/checkout' });
  const { items, subtotal, clear, orderType, setOrderType, updateQty } = useCart();
  const nav = useNavigate();
  const loc = useLocation();
  const initialType = loc.state?.orderType || orderType || 'delivery';
  const [form, setForm] = useState({ name:'', phone:'', email:'', address:'', area:'', instructions:'', orderType: initialType, paymentMethod:'cod' });
  const [submitting, setSubmitting] = useState(false);
  const [taxes, setTaxes] = useState([]);
  const couponCode = loc.state?.coupon || '';
  const discountPreview = loc.state?.discount || 0;
  const delivery = form.orderType === 'delivery' ? DELIVERY_FEE : 0;
  const taxableBase = Math.max(0, subtotal + delivery - discountPreview);
  const taxLines = taxes.map(t => ({ ...t, amount: t.type === 'percent' ? Math.round(taxableBase * (Number(t.value) / 100)) : Math.round(Number(t.value) || 0) }));
  const taxAmount = taxLines.reduce((s, t) => s + t.amount, 0);
  const total = Math.max(0, taxableBase + taxAmount);

  useEffect(() => {
    api.get(`/api/taxes/active?orderType=${encodeURIComponent(form.orderType)}`).then(setTaxes).catch(()=>setTaxes([]));
  }, [form.orderType]);

  useEffect(() => { setOrderType(form.orderType); }, [form.orderType, setOrderType]);

  const set = (k,v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!items.length) return toast.error('Your cart is empty');
    if (!form.name || !form.phone) return toast.error('Name and phone are required');
    if (form.orderType === 'delivery' && (!form.address || !form.area)) return toast.error('Address and area are required for delivery');
    setSubmitting(true);
    try {
      const order = await api.post('/api/orders', {
        customer: { name: form.name, phone: form.phone, email: form.email, address: form.address, area: form.area, instructions: form.instructions },
        orderType: form.orderType,
        paymentMethod: form.paymentMethod,
        couponCode,
        items: items.map(i => ({ product: i.product, name: i.name, price: i.price, quantity: i.quantity, image: i.image, portion: i.portion, customizations: i.customizations, instructions: i.instructions }))
      });
      clear();
      nav('/order-success', { state: { order } });
    } catch (err) { toast.error(err.message); } finally { setSubmitting(false); }
  };

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-4xl text-[#f2ead8]">Checkout</h1>
      <p className="mt-2 text-sm text-cg-cream/60"><ShieldCheck size={14} className="mr-1 inline text-cg-gold"/>Secure order placement. Your order confirmation will be shown instantly after placing the order.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
        <form onSubmit={submit} className="card space-y-4 p-6">
          <h2 className="font-display text-2xl">Your Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label">Full Name *</label><input className="input" value={form.name} onChange={e=>set('name',e.target.value)} required /></div>
            <div><label className="label">Phone Number *</label><input className="input" value={form.phone} onChange={e=>set('phone',e.target.value)} required placeholder="03xx-xxxxxxx" /></div>
          </div>
          <div><label className="label">Email (optional)</label><input type="email" className="input" value={form.email} onChange={e=>set('email',e.target.value)} /></div>

          <h2 className="pt-2 font-display text-2xl">Order Type</h2>
          <div className="flex flex-wrap gap-3">
            {['delivery','pickup'].map(t => (
              <button type="button" key={t} onClick={()=>set('orderType', t)} className={`rounded-full border px-5 py-2.5 text-sm font-semibold capitalize ${form.orderType===t?'cg-gold-gradient text-[#142722] border-transparent':'border-[rgba(255,210,74,.35)] bg-[#233833] text-cg-cream'}`}>{t}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-cg-cream/65">
            <span className="inline-flex items-center gap-1"><Truck size={13} className="text-cg-gold"/> Delivery: 45-60 min</span>
            <span className="inline-flex items-center gap-1"><Clock size={13} className="text-cg-gold"/> Pickup: 20-30 min</span>
          </div>

          {form.orderType === 'delivery' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="label">Delivery Address *</label><input className="input" value={form.address} onChange={e=>set('address',e.target.value)} placeholder="House, street, landmark" /></div>
              <div><label className="label">Area / City *</label><input className="input" value={form.area} onChange={e=>set('area',e.target.value)} placeholder="e.g., DHA Lahore" /></div>
            </div>
          )}

          <div><label className="label">Order Instructions (optional)</label><textarea className="input" rows={2} value={form.instructions} onChange={e=>set('instructions',e.target.value)} placeholder="Gate code, call on arrival, etc." /></div>

          <h2 className="pt-2 font-display text-2xl">Payment</h2>
          <div className="space-y-2">
            {[['cod','Cash on Delivery / Pickup'],['bank','Bank Transfer (details shared after order)'],['online','Online Payment (coming soon)']].map(([v,l]) => (
              <label key={v} className={`flex items-center gap-3 rounded-[10px] border p-3 ${form.paymentMethod===v?'border-cg-gold bg-cg-gold/10':'border-[rgba(255,210,74,.25)] bg-[#233833]'}`}>
                <input type="radio" name="pm" checked={form.paymentMethod===v} onChange={()=>set('paymentMethod',v)} /> <span>{l}</span>
              </label>
            ))}
          </div>

          <button disabled={submitting} className="btn-gold w-full !py-4">{submitting ? 'Placing order...' : 'Place Order'}</button>
        </form>

        <div className="card h-fit p-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl text-[#f2ead8]">Order Summary</h2>
            <Link to="/cart" className="text-sm text-cg-gold underline">Edit cart</Link>
          </div>
          <div className="mt-4 space-y-4">
            {items.map(i => (
              <div key={i.key} className="flex gap-3 border-b border-[rgba(255,210,74,.12)] pb-3 text-sm">
                <img src={assetUrl(i.image) || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=120&q=80'} alt={i.name} loading="lazy" className="h-14 w-14 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[#f2ead8]">{i.name} {i.portion ? `(${i.portion})` : ''}</div>
                  {i.instructions && <div className="mt-0.5 text-xs text-cg-cream/55">Note: {i.instructions}</div>}
                  <div className="mt-2 flex items-center gap-2">
                    <button type="button" onClick={()=>updateQty(i.key, i.quantity-1)} className="rounded-full border border-[rgba(255,210,74,.35)] p-1 text-cg-cream" aria-label="Decrease quantity"><Minus size={12}/></button>
                    <span className="w-5 text-center text-cg-cream">{i.quantity}</span>
                    <button type="button" onClick={()=>updateQty(i.key, i.quantity+1)} className="rounded-full border border-[rgba(255,210,74,.35)] p-1 text-cg-cream" aria-label="Increase quantity"><Plus size={12}/></button>
                  </div>
                </div>
                <span className="font-medium text-cg-cream">{fmtPKR(i.price * i.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t pt-3 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{fmtPKR(subtotal)}</span></div>
            <div className="flex justify-between"><span>{form.orderType === 'delivery' ? 'Delivery' : 'Pickup'}</span><span>{form.orderType === 'delivery' ? fmtPKR(delivery) : 'Free'}</span></div>
            {couponCode && <div className="flex justify-between text-green-700"><span>Coupon ({couponCode})</span><span>-{fmtPKR(discountPreview)} (applied at confirm)</span></div>}
            {taxLines.map((t, i) => <div key={i} className="flex justify-between text-cg-cream/80"><span>{t.name} ({t.type==='percent'?`${t.value}%`:fmtPKR(t.value)})</span><span>{fmtPKR(t.amount)}</span></div>)}
            <div className="flex justify-between text-base font-semibold"><span>Total (est.)</span><span>{fmtPKR(total)}</span></div>
          </div>
          <p className="mt-3 text-xs text-cg-cream/50">Final total is calculated by the server for accuracy (coupon/tax validation).</p>
        </div>
      </div>
    </div>
  );
}
