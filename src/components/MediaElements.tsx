import React, { useEffect, useRef, useState } from 'react';
import { useLMS } from '../context/LMSContext';

interface AutoResizeTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  minRows?: number;
  maxHeight?: number;
}

/**
 * Theme-aware textarea that automatically expands vertically to fit written content
 * without cutting off lines or introducing horizontal scrolling.
 */
export const AutoResizeTextarea: React.FC<AutoResizeTextareaProps> = ({
  value,
  onChange,
  minRows = 4,
  maxHeight,
  className = '',
  style,
  ...rest
}) => {
  const ref = useRef<HTMLTextAreaElement>(null);

  const syncHeight = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = el.scrollHeight;
    if (maxHeight && nextHeight > maxHeight) {
      el.style.height = `${maxHeight}px`;
      el.style.overflowY = 'auto';
    } else {
      el.style.height = `${nextHeight}px`;
      el.style.overflowY = 'hidden';
    }
  };

  useEffect(() => {
    syncHeight();
  }, [value, maxHeight]);

  useEffect(() => {
    window.addEventListener('resize', syncHeight);
    return () => window.removeEventListener('resize', syncHeight);
  }, []);

  return (
    <textarea
      ref={ref}
      rows={minRows}
      value={value}
      onChange={(e) => {
        onChange?.(e);
        syncHeight();
      }}
      className={`w-full rounded-xl px-3.5 py-3 text-sm leading-relaxed resize-none whitespace-pre-wrap break-words bg-[rgb(var(--input))] text-[rgb(var(--input-foreground))] border border-[rgb(var(--border))] placeholder:text-[rgb(var(--placeholder))] caret-[rgb(var(--input-foreground))] focus:outline-none focus:border-primary transition-colors ${className}`}
      style={style}
      {...rest}
    />
  );
};

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
}

export const MaterialIcon: React.FC<IconProps> = ({ name, className = '', filled = false }) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
  >
    {name}
  </span>
);

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackLabel,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-bg-elevated via-bg-surface to-bg-app text-text-muted ${className}`}
      >
        <MaterialIcon name="code_blocks" className="text-[32px] text-primary/70 mb-1" />
        {fallbackLabel && (
          <span className="font-label-caps text-label-caps text-text-secondary px-3 text-center truncate max-w-full">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
      {...rest}
    />
  );
};

export const CompareModal: React.FC = () => {
  const { compareItems, isCompareModalOpen, setCompareModalOpen, clearCompare } = useLMS();

  if (!isCompareModalOpen || compareItems.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-app/85 backdrop-blur-sm p-space-md"
      onClick={() => setCompareModalOpen(false)}
    >
      <div
        className="w-full max-w-4xl rounded-2xl bg-bg-surface border border-border-subtle shadow-2xl p-space-lg flex flex-col gap-space-lg max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-subtle pb-space-md">
          <div className="flex items-center gap-2">
            <MaterialIcon name="compare_arrows" className="text-secondary text-[22px]" />
            <h3 className="font-headline-sm text-headline-sm text-text-primary">
              Playlist Side-by-Side Comparison
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setCompareModalOpen(false)}
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          {compareItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-bg-elevated p-space-md border border-border-subtle flex flex-col gap-space-sm"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-caps text-label-caps">
                  {item.difficulty}
                </span>
                <span className="font-stat-metric text-headline-sm text-secondary">
                  {item.qualityScore}/100
                </span>
              </div>
              <h4 className="font-title-card text-title-card text-text-primary">{item.title}</h4>
              <p className="font-label-meta text-label-meta text-text-muted">by {item.instructor}</p>
              <div className="pt-space-sm border-t border-border-subtle space-y-1.5 text-label-meta font-label-meta text-text-secondary">
                <div className="flex justify-between">
                  <span>Total Duration</span>
                  <span className="text-text-primary font-semibold">{item.hours} hrs</span>
                </div>
                <div className="flex justify-between">
                  <span>Episodes</span>
                  <span className="text-text-primary font-semibold">{item.videosCount} videos</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Lesson Length</span>
                  <span className="text-text-primary font-semibold">
                    {Math.round((item.hours * 60) / item.videosCount)} min
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-end gap-space-sm pt-space-xs">
          <button
            type="button"
            onClick={() => {
              clearCompare();
              setCompareModalOpen(false);
            }}
            className="px-4 py-2 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-secondary font-body-compact text-body-compact"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={() => setCompareModalOpen(false)}
            className="px-5 py-2 rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
