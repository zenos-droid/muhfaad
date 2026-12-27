import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight, Instagram, Menu, Play, X, MapPin, ExternalLink, Music2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { collaborators } from '../data/collaborators';
import { socialLinks } from '../data/socialLinks';
import { events } from '../data/events';

gsap.registerPlugin(ScrollTrigger);
const artistPath = '/assets/artist/';
const videoPath = '/assets/videos/';
const photos = [
  { src: artistPath + 'backstage.webp', title: 'Backstage portrait' },
  { src: artistPath + 'spotify-portrait.jpg', title: 'Spotify portrait' },
  { src: artistPath + 'performance.jpg', title: 'Performance still' },
  { src: artistPath + 'studio.webp', title: 'Studio portrait' },
  { src: artistPath + 'portrait.jpg', title: 'Artist portrait' },
];
const releases = [
  { title: 'Nateejay', image: videoPath + 'nateejay.jpg', video: 'R3rKV2y2RaQ', date: '25 February 2026', credit: 'Music and mix · Kartavya' },
  { title: 'Bulbul', image: videoPath + 'bulbul.jpg', video: 'D4d6_Nmyar8', date: '12 November 2025', credit: 'Music, mix and master · Kartavya' },
  { title: 'Ambaran', image: videoPath + 'ambaran.jpg', video: 'xJI0yH7wzSI', date: '29 May 2025', credit: 'Music, mix and master · Muhfaad' },
  { title: 'Maharaj', image: videoPath + 'maharaj.jpg', video: 'si5qfyeO1pY', date: '12 January 2022', credit: 'Mix and master · Mrinal Sabharwal' },
];
const nav = [['home','Home'],['bio','Bio'],['disco','Disco'],['show','Show'],['media','Media'],['news','News'],['store','Store'],['contact','Contact']];
const spotify = 'https://open.spotify.com/artist/5pqZ05b1zkz3er6iz4d4qr';
const youtube = 'https://www.youtube.com/@BeaMuhfaad';
type ModalItem = { kind: 'image'; src: string; title: string } | { kind: 'video'; id: string; title: string };

function Heading({ title, sub }: { title: string; sub: string }) { return <div className="k-heading"><h2>{title}</h2><p>{sub}</p></div>; }
function KubeNav() {
  const [menu, setMenu] = useState(false); const [active, setActive] = useState('home');
  useEffect(() => {
    const onScroll = () => { let current = 'home'; for (const [id] of nav) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 120) current = id; } setActive(current); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <header className="k-nav"><div className="k-container k-nav-inner"><a className="k-logo" href="#home" onClick={() => setMenu(false)}><b>MUHFAAD</b><small>✦ &nbsp; Artist concept &nbsp; ✦</small></a><button className="k-menu" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button><nav className={menu ? 'k-nav-links is-open' : 'k-nav-links'}>{nav.map(([id,label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}<div className="k-social"><a href={socialLinks[1].url} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={16}/></a><a href={youtube} aria-label="YouTube" target="_blank" rel="noreferrer"><Play size={16}/></a><a href={spotify} aria-label="Spotify" target="_blank" rel="noreferrer"><Music2 size={16}/></a></div></nav></div></header>;
}
function Hero() {
  const [index, setIndex] = useState(0);
  const slides = [
    { title: 'MAHARAJ', kicker: 'MUHFAAD · OFFICIAL VIDEO', sub: 'Explore the official music video', bg: photos[0].src, href: 'https://www.youtube.com/watch?v=si5qfyeO1pY' },
    { title: 'NATEEJAY', kicker: 'MUHFAAD · SELECTED RELEASE', sub: 'Music and mix by Kartavya', bg: photos[1].src, href: 'https://www.youtube.com/watch?v=R3rKV2y2RaQ' },
    { title: 'AMBARAN', kicker: 'MUHFAAD · OFFICIAL VIDEO', sub: 'Watch the official music video', bg: photos[2].src, href: 'https://www.youtube.com/watch?v=xJI0yH7wzSI' },
  ];
  const slide = slides[index];
  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = window.setInterval(() => setIndex(i => (i + 1) % 3), 7000); return () => window.clearInterval(t); }, []);
  return <section id="home" className="k-hero"><div key={slide.bg} className="k-hero-bg" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.46),rgba(0,0,0,.18)),url('${slide.bg}')` }}/><div className="k-container k-hero-content" key={slide.title}><p>{slide.kicker}</p><h1>{slide.title}</h1><div>{slide.sub}</div><a className="k-button" href={slide.href} target="_blank" rel="noreferrer">Get it now!</a></div><button className="k-hero-prev" aria-label="Previous slide" onClick={() => setIndex((index + 2) % 3)}><ChevronLeft/></button><button className="k-hero-next" aria-label="Next slide" onClick={() => setIndex((index + 1) % 3)}><ChevronRight/></button></section>;
}
function Bio({ open }: { open: (m: ModalItem) => void }) { return <section id="bio" className="k-section k-bio"><div className="k-container"><div className="k-heading"><h2>We are <span>Muhfaad</span><br/> Hindi hip hop</h2></div><p className="k-bio-text">Muhfaad, also known as Maharaj, is an Indian Hindi rapper, songwriter and music producer. Explore his music, visual releases and credited collaborators through this unofficial artist concept.</p><div className="k-photo-grid">{photos.slice(0,4).map((p,i) => <button className="k-photo-card" key={p.src} onClick={() => open({ kind: 'image', ...p })}><img src={p.src} alt={p.title}/><span>{['Backstage','Artist portrait','Performance','Studio'][i]}</span></button>)}</div><div className="k-credits"><h3>Creative connections</h3>{collaborators.map(c => <a key={c.name} href={c.href} target="_blank" rel="noreferrer"><b>{c.name}</b><span>{c.detail}</span></a>)}</div></div></section>; }
function Disco() { return <section id="disco" className="k-disco k-parallax" data-parallax-speed="7"><div className="k-parallax-bg" style={{ backgroundImage: `url('${photos[0].src}')` }}/><div className="k-container k-disco-content"><h2>New release “Nateejay”</h2><p>Muhfaad · Music and mix by Kartavya</p><div className="k-record"><img src={videoPath+'nateejay.jpg'} alt="Nateejay official video artwork"/><div className="k-vinyl"/></div><div className="k-spotify"><iframe title="Muhfaad Spotify player" src="https://open.spotify.com/embed/artist/5pqZ05b1zkz3er6iz4d4qr?theme=0" height="152" width="100%" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" loading="lazy"/></div><a className="k-button" href={spotify} target="_blank" rel="noreferrer">Listen on Spotify</a></div></section>; }
function Shows() { return <section id="show" className="k-section k-shows k-parallax" data-parallax-speed="9"><div className="k-parallax-bg" style={{backgroundImage:"url(/assets/artist/performance.jpg)"}}/><div className="k-container k-shows-content"><Heading title="Shows" sub="Don’t miss the concert"/>{events.length ? events.map(e => <div className="k-show-row" key={e.date+e.city}><strong>{e.date}</strong><div><h3>{e.venue}</h3><p><MapPin size={15}/> {e.city}</p></div>{e.ticketUrl && <a className="k-button" href={e.ticketUrl}>Get ticket</a>}</div>) : <div className="k-show-row"><strong>LIVE</strong><div><h3>No upcoming shows announced</h3><p><MapPin size={15}/> Check the artist’s official channel for updates</p></div><a className="k-button" href={youtube} target="_blank" rel="noreferrer">Visit channel</a></div>}</div></section>; }
function Media({ open }: { open: (m: ModalItem) => void }) { return <><section className="k-quote k-parallax"><div className="k-parallax-bg" style={{backgroundImage:`url('${photos[3].src}')`}}/><div className="k-quote-content k-container"><h2>“Muhfaad”</h2><p>Hindi hip hop · Artist concept</p><small>MUHFAAD / MAHARAJ</small></div></section><section id="media" className="k-section"><div className="k-container"><Heading title="Video" sub="Play our video music here"/><div className="k-three">{releases.slice(0,3).map(r => <button className="k-video-card" key={r.title} onClick={() => open({kind:'video',id:r.video,title:r.title})}><span className="k-video-image"><img src={r.image} alt={`${r.title} official video thumbnail`}/><i><Play fill="currentColor"/></i></span><b>Muhfaad – {r.title}</b><small>Official video</small></button>)}</div></div></section><section className="k-gallery k-section"><div className="k-container"><Heading title="Artist gallery" sub="Photos and visual releases"/><div className="k-gallery-grid">{[...photos, ...releases.map(r => ({src:r.image,title:r.title}))].map((p,i) => <button key={p.src} onClick={() => open({kind:'image',...p})} aria-label={`View ${p.title}`}><img src={p.src} alt={p.title} loading="lazy"/><span>＋</span><small>{String(i+1).padStart(2,'0')}</small></button>)}</div></div></section></>; }
function News() { return <section id="news" className="k-section"><div className="k-container"><Heading title="News" sub="Latest releases and updates"/><div className="k-three">{releases.slice(0,3).map(r => <article className="k-news-card" key={r.title}><img src={r.image} alt={`${r.title} video thumbnail`}/><div><h3>{r.title} official video</h3><small>– {r.date}</small><p>{r.credit}. Watch the official upload for full credits.</p><a className="k-button" href={`https://www.youtube.com/watch?v=${r.video}`} target="_blank" rel="noreferrer">Read more</a></div></article>)}</div></div></section>; }
function Store() { const [tab,setTab] = useState<'music'|'merch'>('music'); return <section id="store" className="k-store k-section k-parallax"><div className="k-parallax-bg" style={{backgroundImage:`url('${photos[0].src}')`}}/><div className="k-container k-store-content"><Heading title="Store" sub="Latest music and merchandise"/><div className="k-tabs"><button className={tab==='music'?'active':''} onClick={() => setTab('music')}>Music store</button><button className={tab==='merch'?'active':''} onClick={() => setTab('merch')}>Merchandise</button></div>{tab==='music' ? <div className="k-four">{releases.map(r => <div className="k-store-card" key={r.title}><img src={r.image} alt={`${r.title} thumbnail`}/><h3>{r.title}</h3><p>Official video</p><a className="k-button" href={`https://www.youtube.com/watch?v=${r.video}`} target="_blank" rel="noreferrer">Watch now</a></div>)}</div> : <div className="k-merch-empty"><p>No official merchandise store has been verified.</p><a className="k-button" href={socialLinks[1].url} target="_blank" rel="noreferrer">Check Instagram</a></div>}</div></section>; }
function Contact() { const [status,setStatus] = useState(''); const [busy,setBusy] = useState(false); async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const form=e.currentTarget; setBusy(true); setStatus(''); try { const res=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))}); const body=await res.json(); if(!res.ok) throw new Error(body.error || 'Could not send message.'); setStatus('Message sent.'); form.reset(); } catch(err) {setStatus(err instanceof Error ? err.message : 'Could not send message.');} finally {setBusy(false);} } return <section id="contact" className="k-section"><div className="k-container k-contact"><div><div className="k-heading k-left"><h2>Contact</h2><p>For more information about this concept</p></div><form onSubmit={submit}><input name="name" placeholder="Enter Name" required minLength={2} maxLength={100}/><input name="email" type="email" placeholder="Enter Email" required maxLength={200}/><textarea name="message" placeholder="Enter Your Message" required minLength={10} maxLength={3000} rows={6}/><button className="k-button" disabled={busy}>{busy?'Sending…':'Send message'}</button><p role="status">{status}</p></form></div><aside><h3>Info Booking Artist</h3><p>This is an unofficial artist concept. For artist enquiries, visit the official channels.</p><a href={youtube} target="_blank" rel="noreferrer"><Play size={17}/> YouTube</a><a href={socialLinks[1].url} target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram</a><a href={spotify} target="_blank" rel="noreferrer"><ExternalLink size={17}/> Spotify</a></aside></div></section>; }
export default function KubeSite() {
  const [modal,setModal] = useState<ModalItem|null>(null); const [showTop,setShowTop] = useState(false); const root = useRef<HTMLDivElement>(null);
  useEffect(() => { const update=()=>setShowTop(window.scrollY > 300); window.addEventListener('scroll',update,{passive:true}); update(); return ()=>window.removeEventListener('scroll',update); },[]);
  useEffect(() => {
    const media=gsap.matchMedia(root.current ?? undefined);
    const setup=(mobile:boolean) => {
      root.current?.querySelectorAll<HTMLElement>('.k-parallax').forEach(section => {
        const bg=section.querySelector<HTMLElement>('.k-parallax-bg');
        if (!bg) return;
        if (section.id === 'disco' || section.id === 'show' || section.id === 'store') return;
        const speed=mobile ? 3 : Number(section.dataset.parallaxSpeed || 8);
        gsap.fromTo(bg,{yPercent:-speed},{yPercent:speed,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:0.7}});
      });
    };
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)',()=>setup(false));
    media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)',()=>setup(true));
    const refresh=()=>ScrollTrigger.refresh();
    window.addEventListener('load',refresh);
    document.fonts?.ready.then(refresh);
    return ()=>{media.revert();window.removeEventListener('load',refresh);};
  },[]);
  useEffect(() => { if(!modal) return; const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setModal(null);}; window.addEventListener('keydown',close); return ()=>window.removeEventListener('keydown',close); },[modal]);
  return <div className="k-site" ref={root}><KubeNav/><main><Hero/><Bio open={setModal}/><Disco/><Shows/><Media open={setModal}/><News/><Store/><Contact/></main><footer className="k-footer"><div className="k-container"><span>© {new Date().getFullYear()} Muhfaad · Unofficial artist concept</span><div><a href={socialLinks[1].url} aria-label="Instagram"><Instagram size={17}/></a><a href={youtube} aria-label="YouTube"><Play size={17}/></a><a href={spotify} aria-label="Spotify"><Music2 size={17}/></a></div></div></footer>{showTop && <a href="#home" className="k-top" aria-label="Back to top"><ArrowUp size={18}/></a>}{modal && <div className="k-modal" role="dialog" aria-modal="true" aria-label={modal.title} onClick={() => setModal(null)}><button className="k-modal-close" aria-label="Close" onClick={() => setModal(null)}><X/></button><div className="k-modal-body" onClick={e=>e.stopPropagation()}>{modal.kind==='image' ? <img src={modal.src} alt={modal.title}/> : <iframe title={modal.title} src={`https://www.youtube-nocookie.com/embed/${modal.id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>}</div></div>}</div>;
}
