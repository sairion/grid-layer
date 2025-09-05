import React from 'react';
import { GridProps } from './types';
import { resolveGap, resolveColumns, resolveRows } from './utils';

export const Grid = React.forwardRef<HTMLElement, GridProps>(
  (
    {
      templateColumns,
      templateRows,
      autoColumns,
      autoRows,
      autoFlow,
      gap,
      rowGap,
      columnGap,
      justifyItems,
      alignItems,
      justifyContent,
      alignContent,
      center,
      stretch,
      dense,
      cols,
      rows,
      as: Component = 'div',
      children,
      className,
      style,
      ...rest
    },
    ref
  ) => {
    const gridStyles: React.CSSProperties = {
      display: 'grid',
      ...style,
    };

    // Template properties
    if (templateColumns !== undefined) {
      gridStyles.gridTemplateColumns = String(templateColumns);
    } else if (cols !== undefined) {
      gridStyles.gridTemplateColumns = resolveColumns(cols);
    }

    if (templateRows !== undefined) {
      gridStyles.gridTemplateRows = String(templateRows);
    } else if (rows !== undefined) {
      gridStyles.gridTemplateRows = resolveRows(rows);
    }

    // Auto properties
    if (autoColumns !== undefined) {
      gridStyles.gridAutoColumns = autoColumns;
    }

    if (autoRows !== undefined) {
      gridStyles.gridAutoRows = autoRows;
    }

    if (autoFlow !== undefined) {
      if (dense && !autoFlow.includes('dense')) {
        gridStyles.gridAutoFlow = `${autoFlow} dense`;
      } else {
        gridStyles.gridAutoFlow = autoFlow;
      }
    } else if (dense) {
      gridStyles.gridAutoFlow = 'dense';
    }

    // Gap properties
    if (gap !== undefined) {
      gridStyles.gap = resolveGap(gap);
    }
    if (rowGap !== undefined) {
      gridStyles.rowGap = resolveGap(rowGap);
    }
    if (columnGap !== undefined) {
      gridStyles.columnGap = resolveGap(columnGap);
    }

    // Alignment properties
    if (center) {
      gridStyles.justifyItems = 'center';
      gridStyles.alignItems = 'center';
      gridStyles.justifyContent = 'center';
      gridStyles.alignContent = 'center';
    } else {
      if (stretch) {
        gridStyles.justifyItems = 'stretch';
        gridStyles.alignItems = 'stretch';
      } else {
        if (justifyItems !== undefined) {
          gridStyles.justifyItems = justifyItems;
        }
        if (alignItems !== undefined) {
          gridStyles.alignItems = alignItems;
        }
      }

      if (justifyContent !== undefined) {
        gridStyles.justifyContent = justifyContent;
      }
      if (alignContent !== undefined) {
        gridStyles.alignContent = alignContent;
      }
    }

    return (
      <Component
        ref={ref}
        className={className}
        style={gridStyles}
        {...rest}
      >
        {children}
      </Component>
    );
  }
);

Grid.displayName = 'Grid';