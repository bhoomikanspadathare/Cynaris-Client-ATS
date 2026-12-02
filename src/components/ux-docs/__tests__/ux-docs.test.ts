import { describe, expect, it } from 'vitest';
import {
  CARD_SORT_DISCLAIMER,
  CARD_SORT_MATRIX,
  CARD_SORT_PARTICIPANTS,
  DESIGN_DECISIONS,
  SITEMAP_SECTIONS,
  USER_FLOWS,
  WIREFRAME_SCREENS,
} from '../data';
import {
  generateSitemapSvg,
  generateUserFlowSvg,
  generateWireframeFlowSvg,
  generateWireframeScreenSvg,
} from '../svg-generators';
import {
  ZIP_MANIFEST,
  buildUxDocumentationZipFiles,
  createZipBytes,
} from '../zip-export';

describe('UX Research & Design Documentation assets', () => {
  it('defines all 7 required documentation sections with illustrative card-sort labeling', () => {
    expect(SITEMAP_SECTIONS.length).toBeGreaterThanOrEqual(13);
    expect(USER_FLOWS).toHaveLength(3);
    expect(CARD_SORT_PARTICIPANTS).toHaveLength(5);
    expect(CARD_SORT_MATRIX.length).toBeGreaterThanOrEqual(10);
    expect(CARD_SORT_DISCLAIMER.badge).toMatch(/illustrative|sample/i);
    expect(WIREFRAME_SCREENS).toHaveLength(9);
    for (const screen of WIREFRAME_SCREENS) {
      expect(screen.annotations.length).toBeGreaterThanOrEqual(3);
    }
    expect(DESIGN_DECISIONS).toHaveLength(4);
  });

  it('generates well-formed SVG diagrams and grayscale wireframes', () => {
    const svgs = [
      generateSitemapSvg(),
      generateUserFlowSvg('flow-1'),
      generateUserFlowSvg('flow-2'),
      generateUserFlowSvg('flow-3'),
      generateWireframeFlowSvg('flow-1'),
      generateWireframeFlowSvg('flow-2'),
      generateWireframeFlowSvg('flow-3'),
      ...WIREFRAME_SCREENS.map((w) => generateWireframeScreenSvg(w.id)),
    ];
    for (const svg of svgs) {
      expect(svg.startsWith('<svg ')).toBe(true);
      expect(svg.endsWith('</svg>')).toBe(true);
    }
  });

  it('packages a valid PKZIP archive matching the manifest', () => {
    const files = buildUxDocumentationZipFiles();
    expect(files.map((f) => f.path)).toEqual(ZIP_MANIFEST);

    const bytes = createZipBytes(files, new Date('2026-12-01T00:00:00Z'));
    // Local file header signature: PK\x03\x04
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
    expect(bytes[2]).toBe(0x03);
    expect(bytes[3]).toBe(0x04);

    // End of central directory signature: PK\x05\x06 at bytes.length - 22
    const eocdOffset = bytes.length - 22;
    expect(bytes[eocdOffset]).toBe(0x50);
    expect(bytes[eocdOffset + 1]).toBe(0x4b);
    expect(bytes[eocdOffset + 2]).toBe(0x05);
    expect(bytes[eocdOffset + 3]).toBe(0x06);
    const entryCount = new DataView(bytes.buffer, bytes.byteOffset).getUint16(eocdOffset + 8, true);
    expect(entryCount).toBe(ZIP_MANIFEST.length);
  });
});
