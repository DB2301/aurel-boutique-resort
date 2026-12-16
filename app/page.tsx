'use client';

import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Leaf, Menu, Minus, Plus, Sparkles, Utensils, Waves, X } from 'lucide-react';

type BookingStatus = 'idle' | 'sending' | 'success' | 'error';
const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .75, ease: 'easeOut' } } };
const photos = [
  { title: 'Forest View Suite', detail: 'A quiet perspective on the canopy', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85', tag: '01 / STAY' },
  { title: 'Private Pool Villa', detail: 'Space to slow down, entirely your own', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85', tag: '02 / STAY' },
  { title: 'The Aurel Residence', detail: 'A considered retreat for longer escapes', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85', tag: '03 / STAY' }
];

function dateOffset(days: number) { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().slice(0, 10); }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [status, setStatus] = useState<BookingStatus>('idle');
  const [notice, setNotice] = useState('');
  const [slide, setSlide] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', checkIn: dateOffset(14), checkOut: dateOffset(16), room: 'Any available suite', message: '', website: '' });

  const openBooking = () => { setBookingOpen(true); setMenuOpen(false); setStatus('idle'); setNotice(''); };
  const closeBooking = () => setBookingOpen(false);
  const update = (key: string, value: string) => setForm((old) => ({ ...old, [key]: value }));

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus('sending'); setNotice('');
    try {
      const response = await fetch('/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, adults, children }) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || 'Unable to send your enquiry.');
      setStatus('success'); setNotice(result.message);
    } catch (error) { setStatus('error'); setNotice(error instanceof Error ? error.message : 'Something went wrong.'); }
  }

  const nav = ['The resort', 'Stay', 'Experiences', 'Dining', 'Gallery'];
  const goTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };

  return <main>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Aurel home"><span className="brand-mark">⌁</span><span><b>AUREL</b><small>BOUTIQUE RESORTS</small></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map((item) => <button key={item} onClick={() => goTo(item === 'The resort' ? 'story' : item.toLowerCase())}>{item}</button>)}</nav>
      <button className="header-book" onClick={openBooking}>Book your stay <ArrowUpRight size={15}/></button>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
      {nav.map((item) => <button key={item} onClick={() => goTo(item === 'The resort' ? 'story' : item.toLowerCase())}>{item}<ArrowUpRight size={17}/></button>)}<button className="mobile-book" onClick={openBooking}>Book your stay <ArrowUpRight size={17}/></button>
    </motion.div>}</AnimatePresence>

    <section className="hero" id="top">
      <div className="hero-image"/><div className="hero-shade"/>
      <motion.div className="hero-copy" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .13, delayChildren: .18 } } }}>
        <motion.p className="eyebrow light" variants={fadeUp}>BOUTIQUE RESORTS <i/> NATURE <i/> SERENITY</motion.p>
        <motion.h1 variants={fadeUp}>A refined escape<br/>into <em>nature.</em></motion.h1>
        <motion.p className="hero-description" variants={fadeUp}>A place to pause, breathe, and find your own rhythm. Thoughtful spaces, quiet landscapes, and moments that stay with you.</motion.p>
        <motion.div className="hero-actions" variants={fadeUp}><button className="button button-gold" onClick={openBooking}>Discover your stay <ArrowUpRight size={17}/></button><button className="button button-outline" onClick={() => goTo('experiences')}>Explore experiences</button></motion.div>
      </motion.div>
      <div className="hero-index"><span>01</span><i/><span>03</span></div>
      <div className="hero-bottom"><span>WESTERN GHATS · INDIA</span><span className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>11° 24′ N&nbsp; 76° 42′ E</span></div>
      <button className="hero-booking" onClick={openBooking}><span><CalendarDays size={19}/><small>PLAN YOUR ESCAPE</small><b>Check availability</b></span><ArrowUpRight/></button>
    </section>

    <section className="intro section-pad" id="story">
      <motion.div className="intro-image image-frame" initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} variants={fadeUp}><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Warm, quiet resort suite opening onto nature"/><span className="image-caption">A PLACE TO FEEL PRESENT <i/></span></motion.div>
      <motion.div className="intro-copy" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}><p className="eyebrow">THE AUREL EXPERIENCE <i/></p><h2>Stay a little<br/>closer to <em>yourself.</em></h2><p className="body-copy">At Aurel, the art of hospitality is found in the details. In the first light through the trees, a table set with local flavours, and the luxury of having nowhere else to be.</p><button className="text-link" onClick={() => goTo('experiences')}>Discover the Aurel way <ArrowUpRight size={16}/></button></motion.div>
      <div className="intro-values"><div><Leaf/><b>Rooted in nature</b><span>Quiet landscapes, thoughtfully preserved.</span></div><div><Waves/><b>Space to unwind</b><span>Considered comfort in every detail.</span></div><div><Utensils/><b>Local by nature</b><span>Seasonal ingredients and honest flavours.</span></div></div>
    </section>

    <section className="stay-section section-pad" id="stay"><div className="section-heading"><div><p className="eyebrow">A PLACE FOR EVERY PACE <i/></p><h2>Find your <em>sanctuary.</em></h2></div><p className="section-note">Each stay is a considered invitation to slow down. Find the space that feels like yours.</p></div>
      <div className="stay-grid">{[
        { title: 'Forest View Suite', detail: 'A quiet perspective on the canopy', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85', number: '01' },
        { title: 'Private Pool Villa', detail: 'Your own world, framed by green', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85', number: '02' },
        { title: 'The Aurel Residence', detail: 'Room to settle into the moment', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', number: '03' }
      ].map((room, i) => <motion.article className="stay-card" key={room.title} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={{ ...fadeUp, show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay: i * .12 } } }}><div className="stay-photo"><img src={room.image} alt={room.title}/><span>{room.number} / STAY</span><button aria-label={`Enquire about ${room.title}`} onClick={() => { update('room', room.title); openBooking(); }}><ArrowUpRight/></button></div><div className="stay-card-copy"><div><h3>{room.title}</h3><p>{room.detail}</p></div><ArrowUpRight size={18}/></div></motion.article>)}</div>
      <div className="center-link"><button className="text-link" onClick={openBooking}>Enquire about your stay <ArrowUpRight size={16}/></button></div>
    </section>

    <section className="experience" id="experiences"><div className="experience-image"/><div className="experience-content"><p className="eyebrow light">MAKE ROOM FOR WONDER <i/></p><h2>More than a stay.<br/><em>A feeling.</em></h2><p>Follow the forest paths, discover flavours shaped by the season, or let the afternoon unfold by the water. The best moments are often the ones you didn't plan.</p><button className="button button-outline" onClick={openBooking}>Plan your experience <ArrowUpRight size={16}/></button><div className="experience-count"><b>01</b><span/> 03 &nbsp; — &nbsp; MOMENTS AT AUREL</div></div></section>

    <section className="dining section-pad" id="dining"><div className="dining-copy"><p className="eyebrow">GATHER AROUND THE TABLE <i/></p><h2>Good things<br/>take <em>time.</em></h2><p className="body-copy">A celebration of the land and its seasons. Thoughtful menus, ingredients sourced close to home, and meals best enjoyed without watching the clock.</p><button className="text-link" onClick={openBooking}>Ask about dining <ArrowUpRight size={16}/></button></div><div className="dining-image image-frame"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85" alt="An intimate fine dining table set for an evening meal"/><span className="image-caption">THE ART OF SLOW DINING <i/></span></div></section>

    <section className="gallery section-pad" id="gallery"><div className="section-heading"><div><p className="eyebrow">NOT JUST A PLACE, A FEELING <i/></p><h2>Postcards from <em>Aurel.</em></h2></div><div className="gallery-controls"><button aria-label="Previous image" onClick={() => setSlide((slide + 3) % 4)}><ChevronLeft/></button><button aria-label="Next image" onClick={() => setSlide((slide + 1) % 4)}><ChevronRight/></button></div></div><div className="gallery-track">{[
      ['https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85','A slower kind of morning'],['https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85','A little closer to nature'],['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85','Take the scenic route'],['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85','Room to breathe']
    ].slice(slide).concat([
      ['https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85','A slower kind of morning'],['https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85','A little closer to nature'],['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85','Take the scenic route'],['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85','Room to breathe']
    ].slice(0, slide)).slice(0, 3).map(([src, label]) => <div className="gallery-item" key={label}><img src={src} alt={label}/><span>{label}</span></div>)}</div></section>

    <section className="closing-cta"><div className="closing-image"/><div className="closing-overlay"/><motion.div className="closing-content" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}><p className="eyebrow light">YOUR TIME, BEAUTIFULLY SPENT</p><h2>Somewhere between<br/>here and <em>elsewhere.</em></h2><button className="button button-gold" onClick={openBooking}>Begin your Aurel story <ArrowUpRight size={17}/></button></motion.div></section>

    <footer className="footer"><div className="footer-main"><div><a className="brand footer-brand" href="#top"><span className="brand-mark">⌁</span><span><b>AUREL</b><small>BOUTIQUE RESORTS</small></span></a><p>A considered retreat for those<br/>who find beauty in slowing down.</p></div><div className="footer-column"><b>EXPLORE</b><button onClick={() => goTo('story')}>Our story</button><button onClick={() => goTo('stay')}>The stays</button><button onClick={() => goTo('experiences')}>Experiences</button><button onClick={() => goTo('dining')}>Dining</button></div><div className="footer-column"><b>GET IN TOUCH</b><span>Western Ghats, India</span><span>hello@aurel.example</span><span>+91 00000 00000</span></div><div className="footer-note"><span>AN INVITATION TO SLOW DOWN</span><h3>Leave a little<br/><em>space for wonder.</em></h3><button onClick={openBooking}>Make an enquiry <ArrowUpRight size={16}/></button></div></div><div className="footer-bottom"><span>© 2026 AUREL BOUTIQUE RESORTS</span><span>DESIGNED WITH INTENTION</span><a href="#top">BACK TO TOP ↑</a></div></footer>

    <AnimatePresence>{bookingOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) closeBooking(); }}><motion.section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} transition={{ duration: .3 }}><button className="modal-close" onClick={closeBooking} aria-label="Close booking form"><X/></button>
      {status === 'success' ? <div className="booking-success"><span><Check size={26}/></span><p className="eyebrow">THANK YOU FOR THINKING OF AUREL</p><h2>Your escape<br/><em>starts here.</em></h2><p>{notice}</p><button className="button button-dark" onClick={closeBooking}>Return to Aurel <ArrowRight size={16}/></button></div> : <><p className="eyebrow">A LITTLE SOMETHING TO LOOK FORWARD TO <i/></p><h2 id="booking-title">Plan your <em>stay.</em></h2><p className="modal-intro">Share a few details and our reservations team will help you plan a considered escape.</p><form onSubmit={submitBooking} className="booking-form">
        <div className="form-row"><label>Full name<input required minLength={2} maxLength={80} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name"/></label><label>Email address<input required type="email" maxLength={160} value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com"/></label></div>
        <div className="form-row"><label>Check-in<input required type="date" min={dateOffset(0)} value={form.checkIn} onChange={(e) => update('checkIn', e.target.value)}/></label><label>Check-out<input required type="date" min={form.checkIn || dateOffset(0)} value={form.checkOut} onChange={(e) => update('checkOut', e.target.value)}/></label></div>
        <div className="form-row guest-row"><div className="guest-counter"><span>Adults</span><div><button type="button" aria-label="Remove adult" onClick={() => setAdults(Math.max(1, adults - 1))}><Minus size={14}/></button><b>{adults}</b><button type="button" aria-label="Add adult" onClick={() => setAdults(Math.min(8, adults + 1))}><Plus size={14}/></button></div></div><div className="guest-counter"><span>Children</span><div><button type="button" aria-label="Remove child" onClick={() => setChildren(Math.max(0, children - 1))}><Minus size={14}/></button><b>{children}</b><button type="button" aria-label="Add child" onClick={() => setChildren(Math.min(6, children + 1))}><Plus size={14}/></button></div></div></div>
        <label>Stay preference<select value={form.room} onChange={(e) => update('room', e.target.value)}><option>Any available suite</option><option>Forest View Suite</option><option>Private Pool Villa</option><option>The Aurel Residence</option></select></label>
        <label>Anything you'd like us to know? <textarea rows={3} maxLength={1200} value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="A special occasion, preferences, or questions…"/></label>
        <label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update('website', e.target.value)}/></label>
        {notice && <p className={`form-notice ${status === 'error' ? 'error' : ''}`} role="alert">{notice}</p>}
        <button className="button button-dark submit-button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending enquiry…' : 'Send stay enquiry'} <ArrowUpRight size={16}/></button><p className="form-footnote">This is an enquiry, not a confirmed reservation. Our team will contact you to discuss availability.</p>
      </form></>}
    </motion.section></motion.div>}</AnimatePresence>
  </main>;
}
