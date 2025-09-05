export type Gap = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | number;

export type GridTemplateColumns = 
  | 'auto'
  | 'min-content' 
  | 'max-content'
  | 'none'
  | string
  | number;

export type GridTemplateRows = 
  | 'auto'
  | 'min-content'
  | 'max-content' 
  | 'none'
  | string
  | number;

export type GridAutoFlow = 'row' | 'column' | 'dense' | 'row dense' | 'column dense';

export type GridJustifyItems = 
  | 'start'
  | 'end' 
  | 'center'
  | 'stretch';

export type GridAlignItems = 
  | 'start'
  | 'end'
  | 'center' 
  | 'stretch';

export type GridJustifyContent = 
  | 'start'
  | 'end'
  | 'center'
  | 'stretch'
  | 'space-around'
  | 'space-between'
  | 'space-evenly';

export type GridAlignContent = 
  | 'start'
  | 'end'
  | 'center'
  | 'stretch'
  | 'space-around'
  | 'space-between'
  | 'space-evenly';

export type GridProps = {
  // Grid template properties
  templateColumns?: GridTemplateColumns;
  templateRows?: GridTemplateRows;
  
  // Auto sizing
  autoColumns?: string;
  autoRows?: string;
  autoFlow?: GridAutoFlow;
  
  // Gap properties
  gap?: Gap;
  rowGap?: Gap;
  columnGap?: Gap;
  
  // Alignment properties
  justifyItems?: GridJustifyItems;
  alignItems?: GridAlignItems;
  justifyContent?: GridJustifyContent;
  alignContent?: GridAlignContent;
  
  // Boolean shortcuts
  center?: boolean; // centers both items and content
  stretch?: boolean; // stretches items
  dense?: boolean; // uses dense packing
  
  // Common shortcuts
  cols?: number | string; // shortcut for templateColumns
  rows?: number | string; // shortcut for templateRows
  
  // Polymorphic props
  as?: keyof JSX.IntrinsicElements | React.ComponentType<any>;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export type GridItemProps = {
  // Grid item positioning
  column?: string | number;
  row?: string | number;
  columnStart?: string | number;
  columnEnd?: string | number;
  rowStart?: string | number;
  rowEnd?: string | number;
  
  // Grid area
  area?: string;
  
  // Item alignment
  justifySelf?: GridJustifyItems;
  alignSelf?: GridAlignItems;
  
  // Boolean shortcuts
  center?: boolean;
  stretch?: boolean;
  
  // Span shortcuts
  colSpan?: number;
  rowSpan?: number;
  
  // Polymorphic props
  as?: keyof JSX.IntrinsicElements | React.ComponentType<any>;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};