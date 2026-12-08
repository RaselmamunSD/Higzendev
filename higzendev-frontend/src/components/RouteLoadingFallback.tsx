import React from 'react';

export const RouteLoadingFallback: React.FC = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground select-none transition-colors duration-200 px-4"
    >
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Soft ambient glow */}
        <div className="absolute inset-0 rounded-full bg-primary/15 blur-xl animate-pulse pointer-events-none" />
        {/* Base track ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/15" />
        {/* Smooth rotating gradient arc */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-cyan-500 animate-spin" />
        {/* Clean rounded logo container */}
        <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/80 dark:border-white/15 shadow-sm p-1.5 flex items-center justify-center">
          <img
            src="/images/higzendev-logo.webp"
            alt="HigzenDev"
            className="w-full h-full object-contain"
            width="32"
            height="32"
            loading="eager"
          />
        </div>
      </div>

      {/* Brand wordmark & loading dots */}
      <div className="mt-5 flex flex-col items-center gap-2">
        <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
          Higzen<span className="text-primary">Dev</span>
        </span>
        <div className="flex items-center gap-1.5 text-xs font-medium tracking-widest text-slate-500 dark:text-slate-400 uppercase">
          <span>Loading</span>
          <span
            className="w-1.5 h-1.5 rounded-full bg-primary inline-block animate-bounce"
            style={{ animationDelay: '0ms' }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-cyan-500 inline-block animate-bounce"
            style={{ animationDelay: '150ms' }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block animate-bounce"
            style={{ animationDelay: '300ms' }}
          />
        </div>
      </div>
    </div>
  );
};

export default RouteLoadingFallback;
