// import {useState} from 'react'
// import {NavLink,Link} from 'react-router-dom'
// import {Menu,X,ArrowUpRight} from 'lucide-react'
// import Logo from './Logo'
// const links=[['Home','/'],['About Us','/about'],['Products','/products'],['Blogs','/blogs'],['Contact','/contact']]
// export default function Header(){const [open,setOpen]=useState(false);return <header className="sticky top-0 z-50 border-b border-sand/50 bg-ivory/95 backdrop-blur"><div className="container-shell flex h-[76px] items-center justify-between"><Logo/><nav className="hidden items-center gap-8 md:flex">{links.map(([label,to])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`nav-link text-[10px] uppercase tracking-[.16em] ${isActive?'active text-espresso':'text-charcoal/75 hover:text-espresso'}`}>{label}</NavLink>)}</nav><Link to="/contact" className="hidden items-center gap-2 text-[10px] uppercase tracking-[.16em] text-espresso md:flex">Visit our store <ArrowUpRight size={14}/></Link><button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>{open&&<nav className="border-t border-sand/50 bg-ivory px-6 py-5 md:hidden">{links.map(([label,to])=><NavLink key={to} onClick={()=>setOpen(false)} to={to} end={to==='/'} className="block border-b border-sand/40 py-3 text-xs uppercase tracking-[.18em] text-charcoal">{label}</NavLink>)}</nav>}</header>}



import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
    ['Home', '/'],
    ['About Us', '/about'],
    ['Products', '/products'],
    ['Blogs', '/blogs'],
    ['Contact', '/contact']
]

export default function Header() {
    const [open, setOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-sand/50 bg-ivory/95 backdrop-blur">
            <div className="container-shell relative flex h-[76px] items-center justify-between">

                {/* Logo - Center on Mobile */}
                <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
                    <Logo />
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    {links.map(([label, to]) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) =>
                                `nav-link text-[10px] uppercase tracking-[.16em] ${isActive
                                    ? 'active text-espresso'
                                    : 'text-charcoal/75 hover:text-espresso'
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="ml-auto md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle navigation"
                >
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>

            </div>

            {/* Mobile Navigation */}
            {open && (
                <nav className="border-t border-sand/50 bg-ivory px-6 py-5 md:hidden">
                    {links.map(([label, to]) => (
                        <NavLink
                            key={to}
                            onClick={() => setOpen(false)}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) =>
                                `block border-b border-sand/40 py-3 text-xs uppercase tracking-[.18em] ${isActive ? 'text-espresso' : 'text-charcoal'
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>
            )}
        </header>
    )
}
