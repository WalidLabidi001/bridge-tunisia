
import { FC, ReactNode } from 'react';
import { cn } from './Button';

interface CardProps {
    children: ReactNode;
    className?: string;
    bordered?: boolean;
}

export const Card: FC<CardProps> = ({ children, className, bordered = true }) => {
    return (
        <div
            className={cn(
                'bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
                bordered ? 'border border-gray-100 shadow-sm' : 'shadow-none',
                className
            )}
        >
            {children}
        </div>
    );
};

export const CardHeader: FC<{ title: string; subtitle?: string; icon?: ReactNode; className?: string }> = ({
    title,
    subtitle,
    icon,
    className,
}) => (
    <div className={cn('p-6 pb-2', className)}>
        {icon && <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 shadow-inner">
            {icon}
        </div>}
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h3>
        {subtitle && <p className="mt-2 text-sm text-gray-500 leading-relaxed">{subtitle}</p>}
    </div>
);

export const CardBody: FC<{ children: ReactNode; className?: string }> = ({ children, className }) => (
    <div className={cn('p-6 pt-2 text-gray-600', className)}>{children}</div>
);

export const CardFooter: FC<{ children: ReactNode; className?: string }> = ({ children, className }) => (
    <div className={cn('p-6 pt-0 border-t border-gray-50 bg-gray-50/50 mt-auto', className)}>{children}</div>
);
