/**
 * Utilidad de analíticas para enviar eventos a Google Tag Manager / GA4
 * a través de la dataLayer del objeto window.
 * 
 * @param {string} eventName Nombre del evento
 * @param {Object} [params={}] Parámetros del evento
 */
export function trackEvent(eventName, params = {}) {
    if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: eventName,
            page_path: window.location.pathname,
            page_title: document.title,
            ...params
        });
    }
}
