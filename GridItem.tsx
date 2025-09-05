import React from 'react';
import { GridItemProps } from './types';
import { resolveGridArea } from './utils';

export const GridItem = React.forwardRef<HTMLElement, GridItemProps>(
  (
    {
      column,
      row,
      columnStart,
      columnEnd,
      rowStart,
      rowEnd,
      area,
      justifySelf,
      alignSelf,
      center,
      stretch,
      colSpan,
      rowSpan,
      as: Component = 'div',
      children,
      className,
      style,
      ...rest
    },
    ref
  ) => {
    const itemStyles: React.CSSProperties = {
      ...style,
    };

    // Grid area
    if (area !== undefined) {
      itemStyles.gridArea = area;
    } else {
      // Apply grid positioning
      const gridAreaStyles = resolveGridArea(
        column,
        row,
        columnStart,
        columnEnd,
        rowStart,
        rowEnd,
        colSpan,
        rowSpan
      );
      Object.assign(itemStyles, gridAreaStyles);
    }

    // Self alignment
    if (center) {
      itemStyles.justifySelf = 'center';
      itemStyles.alignSelf = 'center';
    } else {
      if (stretch) {
        itemStyles.justifySelf = 'stretch';
        itemStyles.alignSelf = 'stretch';
      } else {
        if (justifySelf !== undefined) {
          itemStyles.justifySelf = justifySelf;
        }
        if (alignSelf !== undefined) {
          itemStyles.alignSelf = alignSelf;
        }
      }
    }

    return (
      <Component
        ref={ref}
        className={className}
        style={itemStyles}
        {...rest}
      >
        {children}
      </Component>
    );
  }
);

GridItem.displayName = 'GridItem';