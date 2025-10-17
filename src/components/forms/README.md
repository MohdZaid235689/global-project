# Form Components Library

Comprehensive form layouts and components built with Material-UI and your custom light blue theme.

## Components

### 1. DialogForm
A modal dialog form component perfect for quick data entry, similar to the "Add Company" dialog in your reference image.

```jsx
import { DialogForm } from './components/ui';

<DialogForm
  open={dialogOpen}
  onClose={() => setDialogOpen(false)}
  onSubmit={handleSubmit}
  title="Add Company"
  loading={loading}
/>
```

**Features:**
- Modal overlay with backdrop
- Company logo upload section
- Form validation and error handling
- Custom light blue color scheme
- Responsive design
- Loading states
- Customizable title and actions

**Props:**
- `open`: boolean - Controls dialog visibility
- `onClose`: function - Called when dialog is closed
- `onSubmit`: function - Called with form data on submit
- `title`: string - Dialog title
- `initialData`: object - Pre-populate form fields
- `loading`: boolean - Show loading state

### 2. PageForm
A full-page form layout with sections, perfect for comprehensive data entry.

```jsx
import { PageForm } from './components/ui';

<PageForm
  title="Add New Company"
  onSubmit={handleSubmit}
  onCancel={handleCancel}
  loading={loading}
  showSteps={true}
  steps={formSteps}
/>
```

**Features:**
- Sectioned layout with headers
- Company logo upload area
- Comprehensive form fields
- Stepper support for multi-step forms
- Full-page responsive design
- Custom styling with light blue theme
- Form validation

**Props:**
- `title`: string - Form title
- `onSubmit`: function - Called with form data
- `onCancel`: function - Called when form is cancelled
- `initialData`: object - Pre-populate form fields
- `loading`: boolean - Show loading state
- `showSteps`: boolean - Enable stepper functionality
- `steps`: array - Step configuration for stepper
- `currentStep`: number - Current active step
- `onStepChange`: function - Handle step changes

## Form Fields

### Enhanced Input Component
Updated with better form styling and validation:

```jsx
import { Input } from './components/ui';

<Input
  label="Company Name"
  placeholder="Enter company name"
  value={value}
  onChange={setValue}
  required
  error={hasError}
  helperText="Enter a valid company name"
  startAdornment={<Business />}
/>
```

**Enhanced Features:**
- Better focus states with light blue theme
- Improved error styling
- Enhanced placeholder styling
- Support for start/end adornments
- Form validation integration

### Enhanced Selector Component
Updated with better form styling:

```jsx
import { Selector } from './components/ui';

<Selector
  label="Industry Type"
  value={value}
  onChange={setValue}
  options={industryOptions}
  placeholder="Select industry type"
  required
  error={hasError}
  helperText="Please select an industry"
/>
```

**Enhanced Features:**
- Better focus states
- Improved error styling
- Icon support in options
- Multi-select with chip display
- Form validation integration

## Usage Examples

### Basic Dialog Form
```jsx
import React, { useState } from 'react';
import { DialogForm, Button } from './components/ui';

function MyComponent() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      // API call
      await saveCompany(formData);
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving company:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button 
        variant="contained" 
        color="lightBlue"
        onClick={() => setDialogOpen(true)}
      >
        Add Company
      </Button>
      
      <DialogForm
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </>
  );
}
```

### Page Form with Steps
```jsx
import React, { useState } from 'react';
import { PageForm } from './components/ui';

function MyComponent() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const steps = [
    {
      label: 'Basic Information',
      content: <BasicInfoForm />
    },
    {
      label: 'Company Details',
      content: <CompanyDetailsForm />
    },
    {
      label: 'Review & Submit',
      content: <ReviewForm />
    }
  ];

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await saveCompany(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageForm
      title="Add New Company"
      onSubmit={handleSubmit}
      onCancel={() => navigate('/companies')}
      loading={loading}
      showSteps={true}
      steps={steps}
      currentStep={currentStep}
      onStepChange={setCurrentStep}
    />
  );
}
```

## Styling

### Light Blue Theme Integration
All form components use your custom light blue color scheme:
- Primary color: `#2596be`
- Light blue: `#e3f7ed`
- Light cyan: `#67bed9`
- Focus states and hover effects
- Consistent with your overall design

### Custom Styling
Components accept `sx` prop for additional styling:

```jsx
<DialogForm
  sx={{
    '& .MuiDialog-paper': {
      maxWidth: 800,
    }
  }}
/>
```

## Form Validation

### Built-in Validation
- Required field validation
- Email format validation
- URL format validation
- Number range validation
- Custom validation support

### Error Handling
```jsx
const [errors, setErrors] = useState({});

<Input
  label="Company Name"
  value={formData.name}
  onChange={handleChange}
  error={!!errors.name}
  helperText={errors.name}
  required
/>
```

## Demo

See `FormDemo.jsx` for comprehensive examples of all form components in action.

## File Structure
```
src/components/forms/
├── DialogForm.jsx      # Modal dialog form
├── PageForm.jsx        # Full-page form layout
├── FormDemo.jsx        # Comprehensive demo
├── index.js           # Export index
└── README.md          # Documentation
```
