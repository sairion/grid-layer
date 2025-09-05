import { Gap } from './types';

const gapMap: Record<string, string> = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
};

export function resolveGap(gap?: Gap): string | undefined {
  if (gap === undefined) return undefined;
  if (typeof gap === 'number') return `${gap}px`;
  if (typeof gap === 'string' && gap in gapMap) return gapMap[gap];
  return gap;
}

export function resolveColumns(cols?: number | string): string | undefined {
  if (cols === undefined) return undefined;
  if (typeof cols === 'number') return `repeat(${cols}, 1fr)`;
  return cols;
}

export function resolveRows(rows?: number | string): string | undefined {
  if (rows === undefined) return undefined;
  if (typeof rows === 'number') return `repeat(${rows}, 1fr)`;
  return rows;
}

export function resolveGridArea(
  column?: string | number,
  row?: string | number,
  columnStart?: string | number,
  columnEnd?: string | number,
  rowStart?: string | number,
  rowEnd?: string | number,
  colSpan?: number,
  rowSpan?: number
): Partial<React.CSSProperties> {
  const styles: Partial<React.CSSProperties> = {};

  if (column !== undefined) {
    styles.gridColumn = String(column);
  } else {
    if (columnStart !== undefined) {
      styles.gridColumnStart = String(columnStart);
    }
    if (columnEnd !== undefined) {
      styles.gridColumnEnd = String(columnEnd);
    } else if (colSpan !== undefined && columnStart !== undefined) {
      styles.gridColumnEnd = `span ${colSpan}`;
    }
  }

  if (row !== undefined) {
    styles.gridRow = String(row);
  } else {
    if (rowStart !== undefined) {
      styles.gridRowStart = String(rowStart);
    }
    if (rowEnd !== undefined) {
      styles.gridRowEnd = String(rowEnd);
    } else if (rowSpan !== undefined && rowStart !== undefined) {
      styles.gridRowEnd = `span ${rowSpan}`;
    }
  }

  return styles;
}