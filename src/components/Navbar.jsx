import { useState } from "react"
import { useNavigate } from "react-router-dom"
import logo from '../assets/carcardsLogo.png'
import NotificationBell from "./NotificationBell"

export default function Navbar({ title, user, onLogout, showBackButton = false }) {
    const navigation = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav style={{
            height: '70px',
            minHeight: '70px',
            backgroundColor: '#d1d1d1',
            position: 'relative',
            zIndex: 1000
        }}>
            <div className="container-fluid d-flex align-items-center justify-content-between px-3 px-md-4"
                style={{ height: '100%' }}>

                {/* Bal - Logo */}
                <button
                    onClick={() => navigation('/main')}
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                >
                    <img src={logo} alt="Car Cards Logo" style={{ height: '50px', width: 'auto' }} />
                </button>

                {/* Közép - Cím */}
                <span style={{
                    fontSize: 'clamp(1.2rem, 4vw, 2rem)',
                    fontWeight: '500',
                    color: '#000000',
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)'
                }}>
                    {title}
                </span>

                {/* Jobb - Desktop menü */}
                <div className="d-none d-md-flex align-items-center" style={{ gap: '15px' }}>
                    <NotificationBell />

                    {user && (
                        <span style={{ color: '#000', fontSize: '1rem', fontWeight: '500' }}>
                            {user.username}
                        </span>
                    )}

                    {showBackButton ? (
                        <button
                            onClick={() => navigation(-1)}
                            style={iconBtnStyle}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(0,0,0,0.1)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                            ←
                        </button>
                    ) : (
                        <button
                            onClick={onLogout}
                            style={iconBtnStyle}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(0,0,0,0.1)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                            ↪
                        </button>
                    )}
                </div>

                {/* Jobb - Hamburger (csak mobilon) */}
                <button
                    className="d-flex d-md-none flex-column justify-content-center align-items-center"
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        width: '40px',
                        height: '40px',
                        gap: '5px',
                        padding: '5px'
                    }}
                >
                    <span style={burgerLine(menuOpen, 'top')} />
                    <span style={burgerLine(menuOpen, 'mid')} />
                    <span style={burgerLine(menuOpen, 'bot')} />
                </button>
            </div>

            {/* Mobil legördülő menü */}
            {menuOpen && (
                <div className="d-md-none"
                    style={{
                        position: 'absolute',
                        top: '70px',
                        left: 0,
                        right: 0,
                        backgroundColor: '#d1d1d1',
                        borderTop: '1px solid #bbb',
                        padding: '10px 20px',
                        zIndex: 999,
                        boxShadow: '0 4px 8px rgba(0,0,0,0.15)'
                    }}>

                    {user && (
                        <div style={{ padding: '10px 0', borderBottom: '1px solid #bbb', color: '#000', fontWeight: '500' }}>
                            👤 {user.username}
                        </div>
                    )}

                    <div style={{ padding: '10px 0', borderBottom: '1px solid #bbb' }}>
                        <NotificationBell />
                    </div>

                    {showBackButton ? (
                        <button
                            onClick={() => { navigation(-1); setMenuOpen(false) }}
                            style={mobileBtnStyle}
                        >
                            ← Vissza
                        </button>
                    ) : (
                        <button
                            onClick={() => { onLogout(); setMenuOpen(false) }}
                            style={mobileBtnStyle}
                        >
                            ↪ Kijelentkezés
                        </button>
                    )}
                </div>
            )}
        </nav>
    )
}

// Stílusok
const iconBtnStyle = {
    background: 'none',
    border: 'none',
    color: '#000',
    fontSize: '1.8rem',
    cursor: 'pointer',
    width: '50px',
    height: '50px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%'
}

const mobileBtnStyle = {
    width: '100%',
    background: 'none',
    border: 'none',
    textAlign: 'left',
    padding: '12px 0',
    fontSize: '1rem',
    cursor: 'pointer',
    color: '#000'
}

const burgerLine = (open, pos) => ({
    display: 'block',
    width: '25px',
    height: '3px',
    backgroundColor: '#000',
    borderRadius: '3px',
    transition: 'all 0.3s ease',
    transform: open
        ? pos === 'top' ? 'rotate(45deg) translate(5px, 6px)'
        : pos === 'bot' ? 'rotate(-45deg) translate(5px, -6px)'
        : 'scaleX(0)'
        : 'none',
    opacity: open && pos === 'mid' ? 0 : 1
})