# UI Components Library

A comprehensive set of reusable UI components built with Material-UI and React.

## Components

### 1. Button
A versatile button component with multiple variants, sizes, and states.

```jsx
import { Button } from './components/ui';

// Basic usage
<Button variant="contained" color="primary">
  Click Me
</Button>

// With loading state
<Button loading={true} variant="contained">
  Loading...
</Button>

// With icons
<Button startIcon={<Add />} variant="contained">
  Add Item
</Button>
```

**Props:**
- `variant`: 'contained' | 'outlined' | 'text'
- `color`: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
- `size`: 'small' | 'medium' | 'large'
- `loading`: boolean
- `disabled`: boolean
- `fullWidth`: boolean
- `startIcon`: ReactNode
- `endIcon`: ReactNode

### 2. Breadcrumb
Navigation breadcrumb component with customizable separators and icons.

```jsx
import { Breadcrumb } from './components/ui';

const items = [
  { label: 'Dashboard', href: '/dashboard', icon: <Dashboard /> },
  { label: 'Users', href: '/users' },
  { label: 'Profile' }
];

<Breadcrumb items={items} showHome={true} />
```

**Props:**
- `items`: Array of breadcrumb items
- `showHome`: boolean (default: true)
- `homeIcon`: ReactNode
- `homeText`: string
- `homeHref`: string
- `separator`: ReactNode
- `maxItems`: number

### 3. Input
Comprehensive input field component with various types and features.

```jsx
import { Input, PasswordInput, EmailInput, NumberInput, SearchInput, TextArea } from './components/ui';

// Basic input
<Input 
  label="Name" 
  placeholder="Enter your name"
  value={value}
  onChange={setValue}
/>

// Password input with toggle
<PasswordInput 
  label="Password" 
  placeholder="Enter password"
/>

// Email input
<EmailInput 
  label="Email" 
  placeholder="Enter email"
/>

// Number input
<NumberInput 
  label="Age" 
  placeholder="Enter age"
/>

// Search input
<SearchInput 
  label="Search" 
  placeholder="Search..."
/>

// Text area
<TextArea 
  label="Description" 
  placeholder="Enter description"
  rows={4}
/>
```

**Props:**
- `label`: string
- `placeholder`: string
- `value`: string
- `onChange`: function
- `type`: string
- `variant`: 'outlined' | 'filled' | 'standard'
- `size`: 'small' | 'medium'
- `fullWidth`: boolean
- `disabled`: boolean
- `required`: boolean
- `error`: boolean
- `helperText`: string
- `startAdornment`: ReactNode
- `endAdornment`: ReactNode
- `multiline`: boolean
- `rows`: number

### 4. Selector
Advanced select component with single and multi-select capabilities.

```jsx
import { Selector, MultiSelect, SingleSelect, CountrySelect, StatusSelect } from './components/ui';

const options = [
  { value: 'option1', label: 'Option 1', icon: <Star /> },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' }
];

// Single select
<SingleSelect
  label="Choose Option"
  value={value}
  onChange={setValue}
  options={options}
/>

// Multi select
<MultiSelect
  label="Choose Multiple"
  value={values}
  onChange={setValues}
  options={options}
/>

// Predefined selectors
<CountrySelect label="Country" />
<StatusSelect label="Status" />
```

**Props:**
- `label`: string
- `value`: string | array
- `onChange`: function
- `options`: array of {value, label, icon?}
- `multiple`: boolean
- `disabled`: boolean
- `required`: boolean
- `error`: boolean
- `helperText`: string
- `placeholder`: string
- `fullWidth`: boolean
- `size`: 'small' | 'medium'
- `renderValue`: function

### 5. Chip
Versatile chip component with multiple variants and specialized types.

```jsx
import { 
  Chip, 
  AvatarChip, 
  IconChip, 
  DeletableChip, 
  ClickableChip, 
  StatusChip, 
  TagChip, 
  FilterChip 
} from './components/ui';

// Basic chips
<Chip label="Default" />
<Chip label="Primary" color="primary" />
<Chip label="Outlined" variant="outlined" />

// Specialized chips
<AvatarChip 
  label="John Doe" 
  src="avatar.jpg" 
  alt="Avatar"
/>

<IconChip 
  label="Starred" 
  icon={<Star />}
/>

<DeletableChip 
  label="Removable" 
  onDelete={handleDelete}
/>

<ClickableChip 
  label="Clickable" 
  onClick={handleClick}
/>

<StatusChip status="Active" />
<StatusChip status="Pending" />
<StatusChip status="Error" />

<TagChip tag="React" />
<TagChip tag="JavaScript" />

<FilterChip 
  filter="Category: Web" 
  onRemove={handleRemove}
/>
```

**Props:**
- `label`: string
- `variant`: 'filled' | 'outlined'
- `color`: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
- `size`: 'small' | 'medium' | 'large'
- `avatar`: ReactNode
- `icon`: ReactNode
- `onDelete`: function
- `onClick`: function
- `disabled`: boolean
- `clickable`: boolean
- `deletable`: boolean

## Theme

The components use a comprehensive Material-UI theme with:

- **Colors**: Primary, secondary, success, warning, error, info palettes
- **Typography**: Poppins font family with consistent sizing
- **Spacing**: 8px base unit
- **Border Radius**: 8px default
- **Component Overrides**: Custom styling for all components

## Usage

1. Import the components you need:
```jsx
import { Button, Input, Selector, Chip } from './components/ui';
```

2. Use the ThemeProvider in your app:
```jsx
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

3. Start building with the components!

## Examples

See `ComponentDemo.jsx` for comprehensive examples of all components in action.

## Customization

All components accept `sx` prop for additional styling and can be customized through the theme configuration in `theme.js`.
