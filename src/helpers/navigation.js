let returnFocusTo = null

const isPlainClick = (event) =>
    event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

export function subscribeToUrl(onChange) {
    let lastSearch = window.location.search

    const handlePopState = () => {
        if (window.location.search === lastSearch) return
        lastSearch = window.location.search

        // Al volver, el navegador restaura la posición; sin esto lo haría con desplazamiento suave
        const root = document.documentElement
        root.style.scrollBehavior = 'auto'
        onChange()
        requestAnimationFrame(() => root.style.removeProperty('scroll-behavior'))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
}

export function navigate(event) {
    if (!isPlainClick(event)) return
    event.preventDefault()

    const url = new URL(event.currentTarget.href)
    returnFocusTo = event.currentTarget
    window.history.pushState({ inApp: true }, '', url)
    window.dispatchEvent(new PopStateEvent('popstate'))

    requestAnimationFrame(() => {
        const target = url.hash && document.querySelector(url.hash)
        if (target) target.scrollIntoView({ behavior: 'instant' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
    })
}

export function backToProjects(event) {
    if (isPlainClick(event) && window.history.state?.inApp) {
        event.preventDefault()
        window.history.back()
        return
    }
    navigate(event)
}

export function restoreFocus() {
    if (returnFocusTo?.isConnected) returnFocusTo.focus({ preventScroll: true })
}
