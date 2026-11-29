import React, {useState, useRef, useEffect} from 'react'
import './Header.css'

import { rippleEffect } from '../../helpers/animations'
import useScrollPosition from '../../hooks/useScrollPosition'

const navbarItems = [
    {id: 'project', label: 'Proyectos'},
    {id: 'about', label: 'Sobre mí'},
    {id: 'contact', label: 'Contacto'}
]

function Header() {

    const menuButtonRef = useRef()
    const navRef = useRef()
    const [menuOpen, setMenuOpen] = useState(false)

    const isVisible = useScrollPosition(150)
    

    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 1025px)')
      
        const handleMediaChange = (e) => {
          if (e.matches) setMenuOpen(false)
        }
      
        mediaQuery.addEventListener('change', handleMediaChange)
        return () => {
          mediaQuery.removeEventListener('change', handleMediaChange)
        }
    }, [])

    useEffect(() => {
        if (!menuOpen) return

        const handleKeyDown = (e) => {
            if (e.key !== 'Escape') return
            setMenuOpen(false)
            menuButtonRef.current.focus()
        }

        const handlePointerDown = (e) => {
            const isInsideMenu = navRef.current.contains(e.target) || menuButtonRef.current.contains(e.target)
            if (!isInsideMenu) setMenuOpen(false)
        }

        document.addEventListener('keydown', handleKeyDown)
        document.addEventListener('pointerdown', handlePointerDown)
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.removeEventListener('pointerdown', handlePointerDown)
        }
    }, [menuOpen])

    return (
        <header className={`navbar ${isVisible ? 'visible':''} ${menuOpen ? 'active':''}`}>
            <button 
                ref={menuButtonRef}
                className={`rounded navbar__menu__btn ripple ${menuOpen ? 'active':''}`} 
                onClick={(e) => {rippleEffect(e); setMenuOpen(!menuOpen);}}
                aria-label='Menú de navegación'
                aria-expanded={menuOpen}
            >
                <span/>
                <span/>
                <span/>
            </button>
            <nav ref={navRef} className={`navbar__menu ${menuOpen ? 'active':''}`}>
                <ul className={`navbar__list ${isVisible ? 'visible':''} ${menuOpen ? 'active':''}`}>
                    { navbarItems.map((item, index) => (
                    <li key={item.id}>
                        <a
                            className={`navbar__link ripple ${menuOpen ? 'active' : ''}`}
                            href={`#${item.id}`}
                            style={{'--i': index}}
                            onClick={(e) => {rippleEffect(e); setMenuOpen(false);}}
                        >
                            {item.label}
                        </a>
                    </li>
                    ))}
                </ul>
            </nav> 
        </header>
    )
}

export default Header
