import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    const variants = {
      primary: 'bg-accent-primary text-background-primary hover:bg-opacity-90',
      outline: 'border border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-background-primary',
      ghost: 'text-text-primary hover:text-accent-primary',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'px-6 py-3 font-display uppercase tracking-widest transition-all duration-300',
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
