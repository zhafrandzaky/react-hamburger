import { useCallback, useMemo, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import HamburgerMenu from './HamburgerMenu'
import CurveTransition from './CurveTransition'
import TargetCursor from './TargetCursor'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Projects from './pages/Projects'
import './App.css'

const ROUTE_TITLES = {
    '/': 'Home',
    '/projects': 'Projects',
    '/about': 'About',
    '/contact': 'Contact',
}

function App() {
    const location = useLocation()
    const navigate = useNavigate()
    const [transitionId, setTransitionId] = useState(0)

    const title =
        location.state?.title ??
        ROUTE_TITLES[location.pathname] ??
        'Home'
    const transitionKey = useMemo(() => transitionId, [transitionId])

    const handleNavigate = useCallback(
        (item) => {
            if (!item?.to) {
                return
            }

            if (item.to === location.pathname) {
                setTransitionId((value) => value + 1)
                return
            }

            navigate(item.to, {
                state: { title: item.label ?? ROUTE_TITLES[item.to] ?? 'Home' },
            })
            setTransitionId((value) => value + 1)
        },
        [location.pathname, navigate]
    )

    return (
        <>
            <TargetCursor />
            <HamburgerMenu onNavigate={handleNavigate} />
            <CurveTransition title={title} transitionKey={transitionKey}>
                <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </CurveTransition>
        </>
    )
}

export default App
