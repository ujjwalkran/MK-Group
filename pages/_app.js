import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/router"
import Preloader from "@/components/elements/Preloader"

import 'swiper/css'
import "swiper/css/navigation"
import "swiper/css/pagination"

import "../public/assets/css/animate.min.css"
import "../public/assets/css/bootstrap.min.css"
import "../public/assets/css/flaticon.css"
import "../public/assets/css/fontawesome-all.min.css"
import "../public/assets/css/magnific-popup.css"
import "../public/assets/css/odometer.css"
import "../public/assets/css/responsive.css"
import "../public/assets/css/slick.css"
import "../public/assets/css/spacing.css"
import "../public/assets/css/style.css"
import "../public/assets/css/swiper-bundle.min.css"

function MyApp({ Component, pageProps }) {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const loadingStartedAt = useRef(Date.now())
    const hideTimer = useRef(null)

    useEffect(() => {
        const hidePreloader = (minimumDuration) => {
            const elapsed = Date.now() - loadingStartedAt.current
            const delay = Math.max(0, minimumDuration - elapsed)
            hideTimer.current = window.setTimeout(() => setLoading(false), delay)
        }
        const handleLoad = () => hidePreloader(750)

        if (document.readyState === "complete") {
            handleLoad()
        } else {
            window.addEventListener("load", handleLoad, { once: true })
        }

        const showPreloader = () => {
            window.clearTimeout(hideTimer.current)
            loadingStartedAt.current = Date.now()
            setLoading(true)
        }
        const hideRoutePreloader = () => hidePreloader(300)

        router.events.on("routeChangeStart", showPreloader)
        router.events.on("routeChangeComplete", hideRoutePreloader)
        router.events.on("routeChangeError", hideRoutePreloader)

        return () => {
            window.removeEventListener("load", handleLoad)
            window.clearTimeout(hideTimer.current)
            router.events.off("routeChangeStart", showPreloader)
            router.events.off("routeChangeComplete", hideRoutePreloader)
            router.events.off("routeChangeError", hideRoutePreloader)
        }
    }, [router.events])

    return (
        <>
            {loading && <Preloader />}
            <Component {...pageProps} />
        </>
    )
}

export default MyApp
