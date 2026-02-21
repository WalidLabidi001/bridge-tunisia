"use client";

import { useEffect, useRef, useState, useCallback } from 'react';

type Direction = 'up' | 'left' | 'right' | 'scale';

interface UseScrollRevealOptions {
    threshold?: number;
    direction?: Direction;
    stagger?: boolean;
    delay?: number;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
    const { threshold = 0.15, direction = 'up', stagger = false, delay = 0 } = options;
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    if (delay > 0) {
                        setTimeout(() => setVisible(true), delay);
                    } else {
                        setVisible(true);
                    }
                    observer.disconnect();
                }
            },
            { threshold }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, delay]);

    const getHiddenClass = () => {
        if (stagger) return 'sr-stagger';
        switch (direction) {
            case 'left': return 'sr-hidden-left';
            case 'right': return 'sr-hidden-right';
            case 'scale': return 'sr-hidden-scale';
            default: return 'sr-hidden';
        }
    };

    const getVisibleClass = () => {
        if (stagger) return 'sr-visible';
        switch (direction) {
            case 'left':
            case 'right': return 'sr-visible-x';
            case 'scale': return 'sr-visible-scale';
            default: return 'sr-visible';
        }
    };

    const className = `${getHiddenClass()} ${visible ? getVisibleClass() : ''}`;

    return { ref, className, visible };
}

// Convenience hooks for common patterns
export function useRevealUp(delay = 0) {
    return useScrollReveal({ direction: 'up', delay });
}

export function useRevealLeft(delay = 0) {
    return useScrollReveal({ direction: 'left', delay });
}

export function useRevealRight(delay = 0) {
    return useScrollReveal({ direction: 'right', delay });
}

export function useRevealScale(delay = 0) {
    return useScrollReveal({ direction: 'scale', delay });
}

export function useRevealStagger() {
    return useScrollReveal({ stagger: true });
}
