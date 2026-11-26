import { useLayoutEffect, useState } from 'react';
/**
 * Laptop and above (≥1024px / Tailwind `lg`) → desktop UI (first design)
 * Below 1024px → mobile UI only (second design)
 */
const DESKTOP_QUERY = '(min-width: 1024px)';
export function useIsDesktop() {
    const [isDesktop, setIsDesktop] = useState(() => {
        if (typeof window === 'undefined')
            return false;
        return window.matchMedia(DESKTOP_QUERY).matches;
    });
    useLayoutEffect(() => {
        const media = window.matchMedia(DESKTOP_QUERY);
        const sync = () => setIsDesktop(media.matches);
        sync();
        media.addEventListener('change', sync);
        return () => media.removeEventListener('change', sync);
    }, []);
    return isDesktop;
}
