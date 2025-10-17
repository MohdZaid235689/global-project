# Table Component

A comprehensive table component with light blue header styling, matching your reference design. Features sortable columns, row selection, action buttons, and pagination.

## Features

- **Light Blue Header**: Matches your design with `#2596be` primary color
- **Sortable Columns**: Click column headers to sort data
- **Row Selection**: Checkbox selection for individual rows and select all
- **Action Buttons**: Call, message, view, edit, delete actions
- **Company Logos**: Custom avatar logos with colors
- **Rating Display**: Star ratings with numerical values
- **Pagination**: Built-in pagination with customizable rows per page
- **Responsive Design**: Horizontal scrolling on smaller screens
- **Custom Styling**: Rounded corners, shadows, and hover effects

## Basic Usage

```jsx
import { Table } from './components/ui';

const columns = [
  {
    id: 'companyName',
    label: 'Company Name',
    field: 'companyName',
    type: 'company',
    sortable: true,
    getLogoText: (row) => row.logo,
    getLogoColor: (row) => row.logoColor,
  },
  {
    id: 'owner',
    label: 'Owner',
    field: 'owner',
    sortable: true,
  },
  {
    id: 'rating',
    label: 'Rating',
    field: 'rating',
    type: 'rating',
    sortable: true,
    align: 'center',
  },
  {
    id: 'actions',
    label: 'Action',
    type: 'actions',
    align: 'center',
  },
];

const data = [
  {
    id: 1,
    companyName: 'Syntyce Solutions',
    owner: 'Herbert Stokes',
    rating: 2.9,
    logo: 'SS',
    logoColor: '#2596be',
  },
  // ... more data
];

<Table
  columns={columns}
  data={data}
  onSort={handleSort}
  onSelect={handleSelect}
  onSelectAll={handleSelectAll}
  onActionClick={handleActionClick}
/>
```

## Column Types

### 1. Default Column
```jsx
{
  id: 'owner',
  label: 'Owner',
  field: 'owner',
  sortable: true,
  align: 'left', // 'left' | 'center' | 'right'
}
```

### 2. Company Column
```jsx
{
  id: 'companyName',
  label: 'Company Name',
  field: 'companyName',
  type: 'company',
  sortable: true,
  getLogoText: (row) => row.logo, // Function to get logo text
  getLogoColor: (row) => row.logoColor, // Function to get logo color
}
```

### 3. Rating Column
```jsx
{
  id: 'rating',
  label: 'Rating',
  field: 'rating',
  type: 'rating',
  sortable: true,
  align: 'center',
}
```

### 4. Chip Column
```jsx
{
  id: 'industryType',
  label: 'Industry Type',
  field: 'industryType',
  type: 'chip',
  sortable: true,
  getChipColor: (row) => {
    const colors = {
      'Health Services': 'error',
      'Computer Industry': 'primary',
      // ... more mappings
    };
    return colors[row.industryType] || 'default';
  },
}
```

### 5. Actions Column
```jsx
{
  id: 'actions',
  label: 'Action',
  type: 'actions',
  align: 'center',
}
```

### 6. Checkbox Column
```jsx
{
  id: 'select',
  type: 'checkbox',
}
```

## Props

### Table Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `array` | `[]` | Column configuration array |
| `data` | `array` | `[]` | Table data array |
| `onSort` | `function` | - | Called when column is sorted |
| `onSelect` | `function` | - | Called when row is selected |
| `onSelectAll` | `function` | - | Called when select all is clicked |
| `selectedRows` | `array` | `[]` | Array of selected row IDs |
| `sortBy` | `string` | `''` | Currently sorted column ID |
| `sortDirection` | `string` | `'asc'` | Sort direction: 'asc' or 'desc' |
| `loading` | `boolean` | `false` | Show loading state |
| `pagination` | `boolean` | `true` | Enable pagination |
| `page` | `number` | `0` | Current page (0-based) |
| `rowsPerPage` | `number` | `10` | Rows per page |
| `onPageChange` | `function` | - | Called when page changes |
| `onRowsPerPageChange` | `function` | - | Called when rows per page changes |
| `totalRows` | `number` | `0` | Total number of rows for pagination |
| `showCheckboxes` | `boolean` | `true` | Show selection checkboxes |
| `showActions` | `boolean` | `true` | Show action buttons |
| `onActionClick` | `function` | - | Called when action button is clicked |
| `sx` | `object` | `{}` | Additional styling |

### Column Props

| Prop | Type | Description |
|------|------|-------------|
| `id` | `string` | Unique column identifier |
| `label` | `string` | Column header text |
| `field` | `string` | Data field name |
| `type` | `string` | Column type: 'company', 'rating', 'chip', 'actions', 'checkbox' |
| `sortable` | `boolean` | Enable column sorting |
| `align` | `string` | Text alignment: 'left', 'center', 'right' |
| `getLogoText` | `function` | Function to get logo text for company columns |
| `getLogoColor` | `function` | Function to get logo color for company columns |
| `getChipColor` | `function` | Function to get chip color for chip columns |

## Event Handlers

### Sort Handler
```jsx
const handleSort = (columnId, direction) => {
  console.log(`Sorting by ${columnId} in ${direction} order`);
  // Update your state
  setSortBy(columnId);
  setSortDirection(direction);
};
```

### Selection Handlers
```jsx
const handleSelect = (rowId, checked) => {
  if (checked) {
    setSelectedRows([...selectedRows, rowId]);
  } else {
    setSelectedRows(selectedRows.filter(id => id !== rowId));
  }
};

const handleSelectAll = (checked) => {
  if (checked) {
    setSelectedRows(data.map(row => row.id));
  } else {
    setSelectedRows([]);
  }
};
```

### Action Handler
```jsx
const handleActionClick = (action, rowData) => {
  switch (action) {
    case 'call':
      // Handle call action
      break;
    case 'message':
      // Handle message action
      break;
    case 'view':
      // Handle view action
      break;
    case 'edit':
      // Handle edit action
      break;
    case 'delete':
      // Handle delete action
      break;
  }
};
```

### Pagination Handlers
```jsx
const handlePageChange = (newPage) => {
  setPage(newPage);
};

const handleRowsPerPageChange = (newRowsPerPage) => {
  setRowsPerPage(newRowsPerPage);
  setPage(0); // Reset to first page
};
```

## Styling

### Light Blue Theme
The table uses your custom light blue color scheme:
- Header background: `#2596be` (primary color)
- Header text: White
- Hover effects: Light blue highlights
- Selection: Light blue background for selected rows

### Custom Styling
```jsx
<Table
  sx={{
    '& .MuiTableHead-root': {
      backgroundColor: 'custom.blue',
    },
    '& .MuiTableRow-root:hover': {
      backgroundColor: 'grey.50',
    },
  }}
/>
```

## Complete Example

```jsx
import React, { useState } from 'react';
import { Table } from './components/ui';

function CompanyTable() {
  const [sortBy, setSortBy] = useState('owner');
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedRows, setSelectedRows] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const columns = [
    {
      id: 'companyName',
      label: 'Company Name',
      field: 'companyName',
      type: 'company',
      sortable: true,
      getLogoText: (row) => row.logo,
      getLogoColor: (row) => row.logoColor,
    },
    {
      id: 'owner',
      label: 'Owner',
      field: 'owner',
      sortable: true,
    },
    {
      id: 'industryType',
      label: 'Industry Type',
      field: 'industryType',
      type: 'chip',
      sortable: true,
      getChipColor: (row) => {
        const colors = {
          'Health Services': 'error',
          'Computer Industry': 'primary',
          'Chemical Industries': 'success',
        };
        return colors[row.industryType] || 'default';
      },
    },
    {
      id: 'rating',
      label: 'Rating',
      field: 'rating',
      type: 'rating',
      sortable: true,
      align: 'center',
    },
    {
      id: 'location',
      label: 'Location',
      field: 'location',
      sortable: true,
    },
    {
      id: 'actions',
      label: 'Action',
      type: 'actions',
      align: 'center',
    },
  ];

  const data = [
    // Your data here
  ];

  const handleSort = (columnId, direction) => {
    setSortBy(columnId);
    setSortDirection(direction);
  };

  const handleSelect = (rowId, checked) => {
    if (checked) {
      setSelectedRows([...selectedRows, rowId]);
    } else {
      setSelectedRows(selectedRows.filter(id => id !== rowId));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(data.map(row => row.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleActionClick = (action, rowData) => {
    console.log(`${action} clicked for ${rowData.companyName}`);
  };

  return (
    <Table
      columns={columns}
      data={data}
      onSort={handleSort}
      onSelect={handleSelect}
      onSelectAll={handleSelectAll}
      selectedRows={selectedRows}
      sortBy={sortBy}
      sortDirection={sortDirection}
      onActionClick={handleActionClick}
      page={page}
      rowsPerPage={rowsPerPage}
      onPageChange={setPage}
      onRowsPerPageChange={setRowsPerPage}
      totalRows={data.length}
    />
  );
}
```

## Demo

See `TableDemo.jsx` for a comprehensive example with sample data matching your reference design.
