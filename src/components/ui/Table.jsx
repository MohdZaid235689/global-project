import React, { useState, useMemo } from 'react';
import {
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  IconButton,
  Avatar,
  Chip,
  Box,
  Typography,
  Tooltip,
  TableSortLabel,
  TablePagination,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Phone,
  Message,
  Visibility,
  Edit,
  Delete,
  Star,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material';

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: 12,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: `1px solid ${theme.palette.grey[200]}`,
  '&::-webkit-scrollbar': {
    width: 8,
    height: 8,
  },
  '&::-webkit-scrollbar-track': {
    background: theme.palette.grey[100],
    borderRadius: 4,
  },
  '&::-webkit-scrollbar-thumb': {
    background: theme.palette.grey[300],
    borderRadius: 4,
    '&:hover': {
      background: theme.palette.grey[400],
    },
  },
}));

const StyledTable = styled(MuiTable)(({ theme }) => ({
  '& .MuiTableHead-root': {
    '& .MuiTableRow-root': {
      backgroundColor: '#e3f2fd',
      '& .MuiTableCell-root': {
        color: '#1976d2',
        fontWeight: 500,
        fontSize: '0.875rem',
        borderBottom: 'none',
        padding: '16px 12px',
        '& .MuiTableSortLabel-root': {
          color: '#1976d2',
          '&:hover': {
            color: '#1565c0',
          },
          '&.Mui-active': {
            color: '#1976d2',
            '& .MuiTableSortLabel-icon': {
              color: '#1976d2',
            },
          },
        },
        '& .MuiCheckbox-root': {
          color: '#1976d2',
          '&.Mui-checked': {
            color: '#1976d2',
          },
        },
      },
    },
  },
  '& .MuiTableBody-root': {
    '& .MuiTableRow-root': {
      '&:hover': {
        backgroundColor: theme.palette.grey[50],
      },
      '&.Mui-selected': {
        backgroundColor: theme.palette.primary.light + '10',
      },
      '& .MuiTableCell-root': {
        padding: '12px',
        borderBottom: `1px solid ${theme.palette.grey[200]}`,
        fontSize: '0.875rem',
      },
    },
  },
}));

const CompanyCell = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  '& .company-logo': {
    width: 32,
    height: 32,
    borderRadius: 6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: 'white',
  },
  '& .company-name': {
    fontWeight: 500,
    color: theme.palette.text.primary,
  },
}));

const RatingCell = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  '& .rating-value': {
    fontWeight: 500,
    color: theme.palette.text.primary,
  },
  '& .star-icon': {
    color: theme.palette.warning.main,
    fontSize: '1rem',
  },
}));

const ActionCell = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  '& .MuiIconButton-root': {
    width: 32,
    height: 32,
    color: theme.palette.grey[600],
    '&:hover': {
      backgroundColor: theme.palette.grey[100],
      color: theme.palette.primary.main,
    },
  },
}));

const Table = ({
  columns = [],
  data = [],
  onSort,
  onSelect,
  onSelectAll,
  selectedRows = [],
  sortBy = '',
  sortDirection = 'asc',
  loading = false,
  pagination = true,
  page = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  totalRows = 0,
  showCheckboxes = true,
  showActions = true,
  onActionClick,
  sx = {},
  ...props
}) => {
  const [internalPage, setInternalPage] = useState(page);
  const [internalRowsPerPage, setInternalRowsPerPage] = useState(rowsPerPage);

  const handleSort = (columnId) => {
    if (onSort) {
      const direction = sortBy === columnId && sortDirection === 'asc' ? 'desc' : 'asc';
      onSort(columnId, direction);
    }
  };

  const handleSelectAll = (event) => {
    if (onSelectAll) {
      onSelectAll(event.target.checked);
    }
  };

  const handleSelectRow = (rowId) => (event) => {
    if (onSelect) {
      onSelect(rowId, event.target.checked);
    }
  };

  const handlePageChange = (event, newPage) => {
    setInternalPage(newPage);
    if (onPageChange) {
      onPageChange(newPage);
    }
  };

  const handleRowsPerPageChange = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setInternalRowsPerPage(newRowsPerPage);
    setInternalPage(0);
    if (onRowsPerPageChange) {
      onRowsPerPageChange(newRowsPerPage);
    }
  };

  const handleActionClick = (action, rowData) => {
    if (onActionClick) {
      onActionClick(action, rowData);
    }
  };

  const isSelected = (rowId) => selectedRows.includes(rowId);
  const isAllSelected = data.length > 0 && selectedRows.length === data.length;
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < data.length;

  const renderCellContent = (column, row) => {
    switch (column.type) {
      case 'checkbox':
        return (
          <Checkbox
            checked={isSelected(row.id)}
            onChange={handleSelectRow(row.id)}
            color="primary"
          />
        );
      
      case 'company':
        return (
          <CompanyCell>
            <Avatar
              className="company-logo"
              sx={{
                backgroundColor: column.getLogoColor ? column.getLogoColor(row) : '#2596be',
              }}
            >
              {column.getLogoText ? column.getLogoText(row) : row[column.field]?.charAt(0)}
            </Avatar>
            <Typography className="company-name">
              {row[column.field]}
            </Typography>
          </CompanyCell>
        );
      
      case 'rating':
        return (
          <RatingCell>
            <Typography className="rating-value">
              {row[column.field]}
            </Typography>
            <Star className="star-icon" />
          </RatingCell>
        );
      
      case 'chip':
        return (
          <Chip
            label={row[column.field]}
            size="small"
            color={column.getChipColor ? column.getChipColor(row) : 'default'}
            variant="outlined"
          />
        );
      
      case 'actions':
        return (
          <ActionCell>
            <Tooltip title="Call">
              <IconButton
                size="small"
                onClick={() => handleActionClick('call', row)}
              >
                <Phone fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Message">
              <IconButton
                size="small"
                onClick={() => handleActionClick('message', row)}
              >
                <Message fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="View">
              <IconButton
                size="small"
                onClick={() => handleActionClick('view', row)}
              >
                <Visibility fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit">
              <IconButton
                size="small"
                onClick={() => handleActionClick('edit', row)}
              >
                <Edit fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                size="small"
                onClick={() => handleActionClick('delete', row)}
              >
                <Delete fontSize="small" />
              </IconButton>
            </Tooltip>
          </ActionCell>
        );
      
      default:
        return row[column.field];
    }
  };

  return (
    <Box sx={sx}>
      <StyledTableContainer component={Paper} elevation={0}>
        <StyledTable {...props}>
          <TableHead>
            <TableRow>
              {showCheckboxes && (
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={isAllSelected}
                    indeterminate={isIndeterminate}
                    onChange={handleSelectAll}
                    color="primary"
                  />
                </TableCell>
              )}
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align || 'left'}
                  sortDirection={sortBy === column.id ? sortDirection : false}
                >
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortBy === column.id}
                      direction={sortBy === column.id ? sortDirection : 'asc'}
                      onClick={() => handleSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row) => (
              <TableRow
                key={row.id}
                selected={isSelected(row.id)}
                hover
              >
                {showCheckboxes && (
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={isSelected(row.id)}
                      onChange={handleSelectRow(row.id)}
                      color="primary"
                    />
                  </TableCell>
                )}
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align || 'left'}
                  >
                    {renderCellContent(column, row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </StyledTable>
      </StyledTableContainer>
      
      {pagination && (
        <TablePagination
          component="div"
          count={totalRows || data.length}
          page={internalPage}
          onPageChange={handlePageChange}
          rowsPerPage={internalRowsPerPage}
          onRowsPerPageChange={handleRowsPerPageChange}
          rowsPerPageOptions={[5, 10, 25, 50]}
          sx={{
            borderTop: '1px solid',
            borderColor: 'grey.200',
            '& .MuiTablePagination-toolbar': {
              paddingLeft: 2,
              paddingRight: 2,
            },
          }}
        />
      )}
    </Box>
  );
};

export default Table;
