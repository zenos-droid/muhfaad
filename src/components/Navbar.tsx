import { useState } from 'react';
import { Menu, X } from 'lucide-react';
const links = [['music', 'Music'], ['collaborators', 'Collaborators'], ['live', 'Live'], ['visuals', 'Visuals'], ['contact', 'Contact']];
export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="nav"><a className="brand" href="#home" onClick={() => setOpen(false)}>M<span>F</span>.</a><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([id, text], i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><small>0{i + 1}</small>{text}</a>)}</nav><a className="nav-cta" href="#music">Explore <span>↗</span></a></header>;
}
