
import React from 'react';

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap active:scale-[0.97]";
  
  const variants = {
    primary: "bg-gold-500 hover:bg-gold-400 text-dark-950 shadow-lg shadow-gold-500/10 gold-gradient border border-gold-400/20",
    secondary: "bg-dark-700 hover:bg-dark-600 text-zinc-100 border border-white/5",
    outline: "border border-gold-500/40 text-gold-500 hover:bg-gold-500 hover:text-dark-950",
    danger: "bg-red-950/30 border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white",
    ghost: "bg-transparent hover:bg-white/5 text-zinc-400 hover:text-white"
  };

  const sizes = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-4 text-base"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

// --- Card ---
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'solid';
}

export const Card: React.FC<CardProps> = ({ children, className = '', variant = 'glass', ...props }) => {
  const variantStyles = {
    glass: "glass-card",
    default: "bg-dark-800 border border-white/5",
    solid: "bg-dark-900 border border-white/5"
  };

  return (
    <div 
      className={`${variantStyles[variant]} rounded-3xl p-6 shadow-2xl transition-all ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  multiline?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, className = '', multiline, ...props }) => (
  <div className="flex flex-col gap-2 w-full">
    {label && <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 px-1">{label}</label>}
    {multiline ? (
      <textarea 
        className={`bg-dark-950/50 border border-white/10 text-zinc-100 rounded-2xl px-5 py-3.5 focus:ring-1 focus:ring-gold-500/50 focus:border-gold-500/50 outline-none transition-all min-h-[120px] placeholder:text-zinc-600 ${className}`}
        {...props as any}
      />
    ) : (
      <input 
        className={`bg-dark-950/50 border border-white/10 text-zinc-100 rounded-2xl px-5 py-3.5 h-14 focus:ring-1 focus:ring-gold-500/50 focus:border-gold-500/50 outline-none transition-all placeholder:text-zinc-600 ${className}`}
        {...props as any}
      />
    )}
  </div>
);

// --- Badge ---
export const Badge: React.FC<{ children: React.ReactNode; color?: 'green' | 'yellow' | 'red' | 'gray' | 'blue' | 'gold' | 'zinc' }> = ({ children, color = 'gray' }) => {
  const colors = {
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    yellow: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    red: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    gold: 'bg-gold-500/10 text-gold-500 border-gold-500/20',
    zinc: 'bg-zinc-500/10 text-zinc-300 border-zinc-500/20',
    gray: 'bg-zinc-800 text-zinc-400 border-white/5'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter font-extrabold border ${colors[color]}`}>
      {children}
    </span>
  );
};
