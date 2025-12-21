import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import './CurveTransition.css'

const routeVariants = {
    initial: {
        opacity: 1,
    },
    enter: {
        opacity: 0,
        top: -100,
        transition: {
            duration: 0.6,
            delay: 0.3,
            ease: [0.76, 0, 0.24, 1],
        },
        transitionEnd: {
            top: '47.5%',
        },
    },
    exit: {
        opacity: 1,
        top: '40%',
        transition: {
            duration: 0.4,
            delay: 0.3,
            ease: [0.33, 1, 0.68, 1],
        },
    },
}

const curveVariants = {
    initial: {
        top: '-300px',
    },
    enter: {
        top: '-100vh',
        transition: {
            duration: 0.6,
            delay: 0.3,
            ease: [0.76, 0, 0.24, 1],
        },
        transitionEnd: {
            top: '100vh',
        },
    },
    exit: {
        top: '-300px',
        transition: {
            duration: 0.6,
            ease: [0.76, 0, 0.24, 1],
        },
    },
}

const mainVariants = {
    initial: {
        opacity: 0,
        y: '50vh',
    },
    enter: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            delay: 0.2,
            ease: [0.76, 0, 0.24, 1],
        },
    },
    exit: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.76, 0, 0.24, 1],
        },
    },
}

const motionProps = (variants) => ({
    variants,
    initial: 'initial',
    animate: 'enter',
    exit: 'exit',
})

const buildPathVariants = (fromPath, toPath) => ({
    initial: { d: fromPath },
    enter: {
        d: toPath,
        transition: {
            duration: 0.6,
            delay: 0.3,
            ease: [0.76, 0, 0.24, 1],
        },
    },
    exit: {
        d: fromPath,
        transition: {
            duration: 0.6,
            ease: [0.76, 0, 0.24, 1],
        },
    },
})

const getCurvePaths = (width, height) => {
    const offset = height > width ? 500 : 300
    const startPath = `
        M0 300
        Q${width / 2} 0 ${width} 300
        L${width} ${height + offset}
        Q${width / 2} ${height + 600} 0 ${height + offset}
        L0 0
    `
    const endPath = `
        M0 300
        Q${width / 2} 0 ${width} 300
        L${width} ${height}
        Q${width / 2} ${height} 0 ${height}
        L0 0
    `

    return { startPath, endPath }
}

const CurveSvg = ({ width, height }) => {
    const { startPath, endPath } = useMemo(
        () => getCurvePaths(width, height),
        [width, height]
    )

    return (
        <motion.svg className="svg" {...motionProps(curveVariants)}>
            <motion.path {...motionProps(buildPathVariants(startPath, endPath))} />
        </motion.svg>
    )
}

function CurveTransition({ title = 'Home', children }) {
    const [isDone, setIsDone] = useState(false)
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

    useEffect(() => {
        const handleResize = () => {
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }

        handleResize()
        window.addEventListener('resize', handleResize)

        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className="page curve">
            <motion.div
                className={`route${isDone ? ' is-hidden' : ''}`}
                onAnimationStart={() => setIsDone(false)}
                onAnimationComplete={() => setIsDone(true)}
                {...motionProps(routeVariants)}
            >
                <h1 className="heading1 curve-title">{title}</h1>
            </motion.div>
            <div
                className="background"
                style={{ opacity: Number(dimensions.width === 0) }}
            />
            {dimensions.width !== 0 && dimensions.height !== 0 && (
                <CurveSvg width={dimensions.width} height={dimensions.height} />
            )}
            <motion.main className="curve-main" {...motionProps(mainVariants)}>
                {children}
            </motion.main>
        </div>
    )
}

export default CurveTransition
