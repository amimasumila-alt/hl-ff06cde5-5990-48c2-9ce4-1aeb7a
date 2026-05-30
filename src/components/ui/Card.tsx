import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card = ({ className, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'bg-surface-card border border-border-subtle p-6 transition-all duration-300 hover:border-accent-primary hover:shadow-[0_0_20px_rgba(197,162,62,0.15)]',
        className
      )}
      {...props}
    />
  );
};
