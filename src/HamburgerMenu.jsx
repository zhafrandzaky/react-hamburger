import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import './HamburgerMenu.css'

const NAV_ITEMS = [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
]

const SOCIAL_ITEMS = [
    {
        label: 'GitHub',
        href: 'https://github.com/zhafrandzaky',
        icon: (
            <svg
                className="hm-icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
        ),
    },
    {
        label: 'LinkedIn',
        href: 'www.linkedin.com/in/muhammad-zhafran-dzaky-01b54a392',
        icon: (
            <svg
                className="hm-icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/ziona_zyy',
        icon: (
            <svg
                className="hm-icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
            </svg>
        ),
    },
    {
        label: 'TikTok',
        href: 'https://tiktok.com/@truegod4k',
        icon: (
            <svg
                className="hm-icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
            </svg>
        ),
    },
]

function HamburgerMenu({ onNavigate }) {
    const rootRef = useRef(null)
    const overlayRef = useRef(null)
    const circleRef = useRef(null)
    const languageRef = useRef(null)
    const navRefs = useRef([])
    const socialRefs = useRef([])
    const hoverCircleRef = useRef(null)
    const burgerButtonRef = useRef(null)
    const isTouchRef = useRef(false)
    const menuTimeline = useRef(null)

    const [isOpen, setIsOpen] = useState(false)
    const [isOverlayVisible, setIsOverlayVisible] = useState(false)
    const [language, setLanguage] = useState(() => {
        if (typeof window === 'undefined') {
            return 'ID'
        }

        try {
            const stored = window.localStorage.getItem('hm-language')
            if (stored === 'ID' || stored === 'EN') {
                return stored
            }
        } catch {
            return 'ID'
        }

        return 'ID'
    })

    useEffect(() => {
        if (typeof window === 'undefined') {
            return
        }

        isTouchRef.current =
            'ontouchstart' in window || navigator.maxTouchPoints > 0
    }, [])

    useEffect(() => {
        if (typeof window === 'undefined') {
            return
        }

        try {
            window.localStorage.setItem('hm-language', language)
        } catch {
            // Ignore storage errors (e.g. blocked storage).
        }
    }, [language])

    const positionCircle = () => {
        if (!burgerButtonRef.current || !circleRef.current) {
            return
        }

        const burgerRect = burgerButtonRef.current.getBoundingClientRect()
        const circleSize = circleRef.current.offsetWidth || burgerRect.width
        const centerX = burgerRect.left + burgerRect.width / 2
        const centerY = burgerRect.top + burgerRect.height / 2

        gsap.set(circleRef.current, {
            left: centerX - circleSize / 2,
            top: centerY - circleSize / 2,
            right: 'auto',
            transformOrigin: '50% 50%',
        })
    }

    useEffect(() => {
        const ctx = gsap.context(() => {
            const navItems = navRefs.current.filter(Boolean)
            const socialItems = socialRefs.current.filter(Boolean)

            gsap.set(overlayRef.current, {
                visibility: 'hidden',
                scale: 0,
                pointerEvents: 'none',
            })

            menuTimeline.current = gsap
                .timeline({
                    paused: true,
                    onStart: () => {
                        positionCircle()
                        setIsOverlayVisible(true)
                        gsap.set(overlayRef.current, {
                            visibility: 'visible',
                            scale: 1,
                            pointerEvents: 'auto',
                        })
                    },
                    onReverseComplete: () => {
                        setIsOverlayVisible(false)
                        gsap.set(overlayRef.current, {
                            visibility: 'hidden',
                            scale: 0,
                            pointerEvents: 'none',
                        })
                    },
                })
                .fromTo(
                    circleRef.current,
                    { scale: 0 },
                    { scale: 60, duration: 0.8, ease: 'power3.inOut' }
                )
                .fromTo(
                    navItems,
                    { y: -16, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power4.inOut',
                        stagger: 0.1,
                    },
                    '-=0.6'
                )
                .fromTo(
                    socialItems,
                    { y: -16, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power4.inOut',
                        stagger: 0.1,
                    },
                    '-=1'
                )
                .fromTo(
                    languageRef.current,
                    { x: -16, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.8, ease: 'power4.inOut' },
                    '-=1'
                )
        }, rootRef)

        return () => ctx.revert()
    }, [])

    useEffect(() => {
        document.body.style.overflow = isOverlayVisible ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [isOverlayVisible])

    const toggleMenu = () => {
        const timeline = menuTimeline.current
        if (!timeline) {
            return
        }

        if (timeline.reversed() || timeline.progress() === 0) {
            positionCircle()
            setIsOpen(true)
            timeline.play()
        } else {
            setIsOpen(false)
            timeline.reverse()
        }
    }

    useEffect(() => {
        if (!isOpen) {
            return
        }

        const handleResize = () => positionCircle()
        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [isOpen])

    const closeMenuImmediately = () => {
        const timeline = menuTimeline.current
        if (!timeline) {
            return
        }

        setIsOpen(false)
        setIsOverlayVisible(false)
        timeline.pause(0)
        gsap.set(overlayRef.current, {
            visibility: 'hidden',
            scale: 0,
            pointerEvents: 'none',
        })
    }

    const handleNavClick = (event, item) => {
        event.preventDefault()
        onNavigate?.(item)
        closeMenuImmediately()
    }

    const handleHoverMove = (event) => {
        const circle = hoverCircleRef.current
        if (!circle) {
            return
        }

        const rect = event.currentTarget.getBoundingClientRect()
        circle.style.left = `${event.clientX - rect.left}px`
        circle.style.top = `${event.clientY - rect.top}px`
        circle.classList.add('hm-burger-circle--active')

        if (isTouchRef.current) {
            return
        }

        gsap.to(event.currentTarget, {
            duration: 1,
            x: ((event.clientX - rect.left) / rect.width - 0.5) * 30,
            y: ((event.clientY - rect.top) / rect.height - 0.5) * 30,
        })
    }

    const handleHoverLeave = (event) => {
        hoverCircleRef.current?.classList.remove('hm-burger-circle--active')

        if (isTouchRef.current) {
            return
        }

        gsap.to(event.currentTarget, {
            duration: 1,
            ease: 'elastic.out(1, 0.3)',
            x: 0,
            y: 0,
        })
    }

    return (
        <div ref={rootRef} className="hm-menu">
            <div
                ref={overlayRef}
                className="hm-overlay"
                aria-hidden={!isOverlayVisible}
            >
                <div ref={circleRef} className="hm-overlay-circle" />
                <div className="hm-language">
                    <div ref={languageRef} className="hm-language-inner">
                        <button
                            type="button"
                            className={`hm-cube ${
                                language === 'EN' ? 'hm-cube--rotate' : ''
                            }`}
                            onClick={() =>
                                setLanguage(language === 'EN' ? 'ID' : 'EN')
                            }
                            aria-label="Toggle language"
                        >
                            <span className="hm-face hm-front">ID</span>
                            <span className="hm-face hm-top">EN</span>
                        </button>
                    </div>
                </div>
                <nav className="hm-nav">
                    {NAV_ITEMS.map((item, index) => (
                        <Link
                            key={item.to}
                            ref={(node) => {
                                navRefs.current[index] = node
                            }}
                            to={item.to}
                            className="hm-nav-link"
                            onClick={(event) => handleNavClick(event, item)}
                        >
                            <span className="hm-nav-text">{item.label}</span>
                        </Link>
                    ))}
                    <div className="hm-social">
                        {SOCIAL_ITEMS.map((item, index) => (
                            <a
                                key={item.href}
                                ref={(node) => {
                                    socialRefs.current[index] = node
                                }}
                                href={item.href}
                                className="hm-social-link"
                                target="_blank"
                                rel="noreferrer"
                                aria-label={item.label}
                            >
                                {item.icon}
                            </a>
                        ))}
                    </div>
                </nav>
            </div>
            <div className="hm-burger hm-burger--visible">
                <button
                    type="button"
                    className="hm-burger-button"
                    ref={burgerButtonRef}
                    onClick={toggleMenu}
                    onMouseMove={handleHoverMove}
                    onMouseLeave={handleHoverLeave}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                >
                    <div ref={hoverCircleRef} className="hm-burger-circle" />
                    <div className="hm-burger-lines">
                        <span
                            className={`hm-burger-line ${
                                isOpen ? 'hm-burger-line--open' : ''
                            }`}
                        />
                        <span
                            className={`hm-burger-line hm-burger-line--short ${
                                isOpen ? 'hm-burger-line--open' : ''
                            }`}
                        />
                    </div>
                </button>
            </div>
        </div>
    )
}

export default HamburgerMenu
