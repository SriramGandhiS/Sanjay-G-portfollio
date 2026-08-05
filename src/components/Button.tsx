import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  href?: string;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  href,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 cursor-pointer select-none';

  let variantStyles = '';

  if (variant === 'primary') {
    variantStyles = 'bg-brand-dark dark:bg-white text-white dark:text-brand-dark hover:bg-[#1a3847] dark:hover:bg-slate-200 shadow-md hover:shadow-lg transform active:scale-95';
  } else if (variant === 'secondary') {
    variantStyles = 'bg-slate-100 dark:bg-white/10 text-brand-dark dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 border border-slate-200 dark:border-white/10 transform active:scale-95';
  } else if (variant === 'tertiary') {
    variantStyles = 'bg-transparent text-brand-dark dark:text-white hover:text-blue-500 underline underline-offset-4';
  }

  const combinedClasses = `${baseStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
