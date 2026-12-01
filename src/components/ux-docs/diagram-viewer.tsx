'use client';

import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { downloadBlob } from './zip-export';

type ZoomMode = 'fit' | '100' | '125';

function extractSvgWidth(svg: string): number {
  const match = svg.match(/\bwidth="(\d+(?:\.\d+)?)"/);
  return match ? Number(match[1]) : 1080;
}

/**
 * Responsive viewer for standalone SVG diagrams & grayscale wireframes.
 * Uses data URIs on <img> so displayed graphics are bit-for-bit identical
 * to the exported SVG assets without injecting raw HTML.
 */
export function DiagramViewer({
  svg,
  alt,
  downloadName,
  caption,
  className,
}: {
  svg: string;
  alt: string;
  downloadName?: string;
  caption?: string;
  className?: string;
}) {
  const [zoom, setZoom] = useState<ZoomMode>('fit');

  const dataUri = useMemo(
    () => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    [svg],
  );
  const naturalWidth = useMemo(() => extractSvgWidth(svg), [svg]);

  const handleDownload = () => {
    if (!downloadName) return;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    downloadBlob(blob, downloadName);
  };

  return (
    <div className={cn('rounded-card bg-surface p-4', className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-full bg-recessed p-[3px]">
          {(['fit', '100', '125'] as const).map((mode) => {
            const active = zoom === mode;
            const label = mode === 'fit' ? 'Fit' : `${mode}%`;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setZoom(mode)}
                aria-pressed={active}
                className={cn(
                  'inline-flex h-7 items-center rounded-full px-2.5 text-xs font-medium transition-colors duration-[120ms]',
                  active ? 'bg-surface text-ink shadow-xs' : 'text-ink-2 hover:text-ink',
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        {downloadName ? (
          <Button variant="tonal" size="xs" onClick={handleDownload}>
            <Download />
            Download SVG
          </Button>
        ) : null}
      </div>

      <div className="overflow-x-auto rounded-field bg-[#F5F4F2] p-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- standalone generated SVG data URI */}
        <img
          src={dataUri}
          alt={alt}
          className={cn('block h-auto rounded-[8px]', zoom === 'fit' ? 'w-full' : 'max-w-none')}
          style={
            zoom === 'fit'
              ? undefined
              : { width: `${Math.round(naturalWidth * (zoom === '125' ? 1.25 : 1))}px` }
          }
        />
      </div>

      {caption ? <p className="mt-2.5 text-xs text-ink-2">{caption}</p> : null}
    </div>
  );
}
