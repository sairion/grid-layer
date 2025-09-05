# Grid Layer

A TypeScript-friendly CSS Grid library inspired by @nkzw/stack, providing declarative components for building grid layouts with intuitive props.

## Installation

```bash
npm install grid-layer
```

## Basic Usage

### Grid Component

```tsx
import { Grid, GridItem } from 'grid-layer';

// Simple 3-column grid
<Grid cols={3} gap="md">
  <GridItem>Item 1</GridItem>
  <GridItem>Item 2</GridItem>
  <GridItem>Item 3</GridItem>
</Grid>

// Custom template columns
<Grid templateColumns="1fr 2fr 1fr" gap="lg">
  <GridItem>Sidebar</GridItem>
  <GridItem>Main Content</GridItem>
  <GridItem>Aside</GridItem>
</Grid>

// Centered grid with stretching items
<Grid cols={2} rows={2} center stretch gap="sm">
  <GridItem>Centered & Stretched</GridItem>
  <GridItem>Centered & Stretched</GridItem>
  <GridItem>Centered & Stretched</GridItem>
  <GridItem>Centered & Stretched</GridItem>
</Grid>
```

### GridItem Component

```tsx
// Spanning multiple columns/rows
<Grid cols={4} rows={3} gap="md">
  <GridItem colSpan={2} rowSpan={2}>Large Item</GridItem>
  <GridItem column="3 / 5">Spans columns 3-4</GridItem>
  <GridItem row="2 / 4">Spans rows 2-3</GridItem>
</Grid>

// Using grid areas
<Grid 
  templateColumns="1fr 3fr 1fr"
  templateRows="auto 1fr auto"
  style={{ gridTemplateAreas: `
    "header header header"
    "sidebar main aside" 
    "footer footer footer"
  ` }}
>
  <GridItem area="header">Header</GridItem>
  <GridItem area="sidebar">Sidebar</GridItem>
  <GridItem area="main">Main Content</GridItem>
  <GridItem area="aside">Aside</GridItem>
  <GridItem area="footer">Footer</GridItem>
</Grid>

// Item-specific alignment
<Grid cols={3} gap="md">
  <GridItem center>Centered</GridItem>
  <GridItem stretch>Stretched</GridItem>
  <GridItem justifySelf="end" alignSelf="start">Custom</GridItem>
</Grid>
```

## Props

### Grid Props

| Prop | Type | Description |
|------|------|-------------|
| `cols` | `number \| string` | Shortcut for `templateColumns` using repeat() |
| `rows` | `number \| string` | Shortcut for `templateRows` using repeat() |
| `templateColumns` | `GridTemplateColumns` | CSS grid-template-columns |
| `templateRows` | `GridTemplateRows` | CSS grid-template-rows |
| `autoColumns` | `string` | CSS grid-auto-columns |
| `autoRows` | `string` | CSS grid-auto-rows |
| `autoFlow` | `GridAutoFlow` | CSS grid-auto-flow |
| `gap` | `Gap` | Gap between grid items |
| `rowGap` | `Gap` | Gap between rows |
| `columnGap` | `Gap` | Gap between columns |
| `justifyItems` | `GridJustifyItems` | Align items horizontally |
| `alignItems` | `GridAlignItems` | Align items vertically |
| `justifyContent` | `GridJustifyContent` | Distribute grid horizontally |
| `alignContent` | `GridAlignContent` | Distribute grid vertically |
| `center` | `boolean` | Center items and content |
| `stretch` | `boolean` | Stretch items to fill area |
| `dense` | `boolean` | Use dense packing algorithm |
| `as` | `string \| Component` | Render as different element/component |

### GridItem Props

| Prop | Type | Description |
|------|------|-------------|
| `column` | `string \| number` | CSS grid-column shorthand |
| `row` | `string \| number` | CSS grid-row shorthand |
| `columnStart` | `string \| number` | CSS grid-column-start |
| `columnEnd` | `string \| number` | CSS grid-column-end |
| `rowStart` | `string \| number` | CSS grid-row-start |
| `rowEnd` | `string \| number` | CSS grid-row-end |
| `colSpan` | `number` | Number of columns to span |
| `rowSpan` | `number` | Number of rows to span |
| `area` | `string` | CSS grid-area |
| `justifySelf` | `GridJustifyItems` | Align self horizontally |
| `alignSelf` | `GridAlignItems` | Align self vertically |
| `center` | `boolean` | Center this item |
| `stretch` | `boolean` | Stretch this item |
| `as` | `string \| Component` | Render as different element/component |

### Gap Values

Gap props accept predefined sizes or custom values:

- **Predefined**: `'xs'`, `'sm'`, `'md'`, `'lg'`, `'xl'`, `'xxl'`
- **Custom**: `number` (converted to px) or `string` (used as-is)

## Examples

### Responsive Layout

```tsx
<Grid 
  cols="repeat(auto-fit, minmax(200px, 1fr))"
  gap="md"
  autoRows="minmax(100px, auto)"
>
  {items.map(item => (
    <GridItem key={item.id}>{item.content}</GridItem>
  ))}
</Grid>
```

### Dashboard Layout

```tsx
<Grid 
  templateColumns="200px 1fr 300px"
  templateRows="60px 1fr 40px"
  gap="md"
  style={{ 
    height: '100vh',
    gridTemplateAreas: `
      "nav header header"
      "nav main sidebar"
      "nav footer footer"
    `
  }}
>
  <GridItem area="nav">Navigation</GridItem>
  <GridItem area="header">Header</GridItem>
  <GridItem area="main">Main Content</GridItem>
  <GridItem area="sidebar">Sidebar</GridItem>
  <GridItem area="footer">Footer</GridItem>
</Grid>
```

### Card Grid with Featured Item

```tsx
<Grid cols={4} rows={3} gap="lg">
  <GridItem colSpan={2} rowSpan={2}>
    <FeaturedCard />
  </GridItem>
  <GridItem>Regular Card</GridItem>
  <GridItem>Regular Card</GridItem>
  <GridItem>Regular Card</GridItem>
  <GridItem>Regular Card</GridItem>
  <GridItem>Regular Card</GridItem>
  <GridItem>Regular Card</GridItem>
</Grid>
```

## TypeScript Support

All components are fully typed with TypeScript, providing excellent autocomplete and type checking for all props.

```tsx
import type { GridProps, GridItemProps } from 'grid-layer';

const MyGrid: React.FC<GridProps> = (props) => {
  return <Grid {...props} />;
};
```