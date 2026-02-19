
import { FC, ReactNode } from 'react';
import { cn } from './Button';

interface SectionProps {
    children: ReactNode;
    backgroundImage?: string;
    variant?: 'white' | 'light' | 'dark' | 'primary' | 'ghost';
    className?: string;
    grid?: boolean;
    gridCols?: number;
}

export const Section: FC<SectionProps> = ({
    children,
    backgroundImage,
    variant = 'white',
    className,
    grid = false,
    gridCols = 3,
}) => {
    const backgrounds = {
        white: 'bg-white',
        light: 'bg-gray-50',
        dark: 'bg-gray-900 text-white',
        primary: 'bg-indigo-700 text-white',
        ghost: 'bg-transparent',
    };

    const gridSizes = {
        1: 'md:grid-cols-1',
        2: 'md:grid-cols-2 lg:grid-cols-2',
        3: 'md:grid-cols-2 lg:grid-cols-3',
        4: 'md:grid-cols-2 lg:grid-cols-4',
    };

    return (
        <section
            className={cn(
                'relative py-20 lg:py-28 overflow-hidden scroll-mt-16',
                backgrounds[variant],
                className
            )}
            style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover' } : {}}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                {grid ? (
                    <div className={cn('grid gap-8', gridSizes[gridCols as keyof typeof gridSizes])}>
                        {children}
                    </div>
                ) : (
                    children
                )}
            </div>
            {backgroundImage && (
                <div className="absolute inset-0 bg-black/50 z-0"></div>
            )}
        </section>
    );
};

export const SectionHeader: FC<{
    title: string;
    subtitle?: string;
    centered?: boolean;
    className?: string;
    light?: boolean;
}> = ({ title, subtitle, centered = true, className, light = false }) => (
    <div className={cn('mb-16', centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl', className)}>
        <h2
            className={cn(
                'text-3xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight',
                light ? 'text-white' : 'text-gray-900'
            )}
        >
            {title}
            <span className="block h-1 w-20 bg-indigo-500 rounded mt-4 mx-auto md:mx-0 opacity-80" />
        </h2>
        {subtitle && (
            <p className={cn('text-lg md:text-xl font-medium leading-relaxed', light ? 'text-indigo-100' : 'text-gray-500')}>
                {subtitle}
            </p>
        )}
    </div>
);
