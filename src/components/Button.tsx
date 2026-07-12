import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'rounded-full px-7 py-3 font-sans font-medium text-sm transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer';
  
  let variantStyles = '';

  if (variant === 'primary') {
    variantStyles = 
      'bg-brand-dark text-white shadow-btn-primary hover:bg-brand-dark-sec/90 ' +
      'dark:bg-brand-light dark:text-brand-dark dark:shadow-btn-primary-dark dark:hover:bg-brand-light-sec/90';
  } else if (variant === 'secondary') {
    variantStyles = 
      'bg-white text-brand-dark shadow-btn-secondary hover:bg-brand-light ' +
      'dark:bg-brand-dark-sec dark:text-brand-light dark:shadow-btn-secondary-dark dark:hover:bg-brand-dark';
  } else {
    // Tertiary variant: white bg with custom shadow / border accent
    variantStyles = 
      'bg-white text-brand-dark shadow-btn-secondary border border-brand-dark/5 hover:bg-brand-light ' +
      'dark:bg-brand-dark-sec dark:text-brand-light dark:border-white/5 dark:shadow-btn-secondary-dark dark:hover:bg-brand-dark';
  }

  return (
    <button className={`${baseStyles} ${variantStyles} ${className}`} {...props}>
      {children}
    </button>
  );
};
