import HamburgerMenu from './HamburgerMenu'
import CurveTransition from './CurveTransition'
import './App.css'

function App() {
    return (
        <>
            <HamburgerMenu />
            <CurveTransition title="Home">
                <section className="curve-hero">
                    <p className="curve-eyebrow">Curve Transition</p>
                    <h2 className="curve-headline">
                        Fluid curves that punctuate every page shift.
                    </h2>
                    <p className="curve-subtitle">
                        This wrapper recreates the sweeping SVG morph and route
                        label animation from the curve transition page.
                    </p>
                    <div className="curve-status">
                        <span className="curve-status-dot" />
                        <span className="curve-status-text">
                            Transition active
                        </span>
                    </div>
                    <div className="curve-tags">
                        <span className="curve-tag">SVG Morph</span>
                        <span className="curve-tag">Framer Motion</span>
                        <span className="curve-tag">GSAP Menu</span>
                    </div>
                    <p className="curve-note">
                        Klik tombol hamburger di pojok kanan atas untuk membuka
                        menu.
                    </p>
                </section>
            </CurveTransition>
        </>
    )
}

export default App
