import HamburgerMenu from './HamburgerMenu'
import './App.css'

function App() {
    return (
        <>
            <HamburgerMenu />
            <div
                style={{
                    padding: '0 40px',
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    textAlign: 'center',
                    gap: '6px',
                }}
            >
                <h1 style={{ wordSpacing: '16px', margin: 0 }}>
                    Hamburger Menu Demo
                </h1>
                <h2 style={{ wordSpacing: '8px', margin: 0 }}>
                    Klik tombol hamburger di pojok kanan atas untuk membuka menu
                </h2>
            </div>
        </>
    )
}

export default App
