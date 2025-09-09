import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const FilterableTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(25), []);
  const [columnFilters, setColumnFilters] = React.useState<any[]>([]);
  
  const columnHelper = createColumnHelper<any>();
  
  const columns = React.useMemo(
    () => [
      columnHelper.accessor('id', {
        header: 'ID',
        cell: (info) => info.getValue().substring(0, 8) + '...',
      }),
      columnHelper.accessor('type', {
        header: 'Type',
        cell: (info) => (
          <span style={{ 
            color: '#ff6b9d', 
            fontWeight: 'bold',
            textTransform: 'uppercase',
            fontSize: '0.9rem'
          }}>
            {info.getValue()}
          </span>
        ),
        filterFn: 'includesString',
      }),
      columnHelper.accessor('data.name', {
        header: 'Name',
        cell: (info) => info.getValue(),
        filterFn: 'includesString',
      }),
      columnHelper.accessor('data.category', {
        header: 'Category',
        cell: (info) => (
          <span style={{ 
            background: '#ff6b9d20', 
            color: '#ff6b9d',
            padding: '0.25rem 0.5rem',
            borderRadius: '4px',
            fontSize: '0.8rem'
          }}>
            {info.getValue()}
          </span>
        ),
        filterFn: 'equals',
      }),
      columnHelper.accessor('data.subcategory', {
        header: 'Subcategory',
        cell: (info) => info.getValue(),
        filterFn: 'equals',
      }),
      columnHelper.accessor('measured.width', {
        header: 'Width',
        cell: (info) => `${info.getValue()}px`,
        filterFn: 'inNumberRange',
      }),
    ],
    [columnHelper]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <PageLayout
      title="Filterable Table"
      description="Table with column filters. Use the filter inputs below to search and filter data."
    >
      <div className="filter-container">
        <div className="filter-group">
          <label className="filter-label">Filter by Type:</label>
          <input
            className="input"
            placeholder="Filter type..."
            value={(table.getColumn('type')?.getFilterValue() as string) ?? ''}
            onChange={(event) =>
              table.getColumn('type')?.setFilterValue(event.target.value)
            }
          />
        </div>
        
        <div className="filter-group">
          <label className="filter-label">Filter by Name:</label>
          <input
            className="input"
            placeholder="Filter name..."
            value={(table.getColumn('data.name')?.getFilterValue() as string) ?? ''}
            onChange={(event) =>
              table.getColumn('data.name')?.setFilterValue(event.target.value)
            }
          />
        </div>
        
        <div className="filter-group">
          <label className="filter-label">Filter by Category:</label>
          <select
            className="input"
            value={(table.getColumn('data.category')?.getFilterValue() as string) ?? ''}
            onChange={(event) =>
              table.getColumn('data.category')?.setFilterValue(event.target.value)
            }
          >
            <option value="">All Categories</option>
            <option value="1">Category 1</option>
            <option value="2">Category 2</option>
            <option value="3">Category 3</option>
            <option value="4">Category 4</option>
            <option value="5">Category 5</option>
            <option value="6">Category 6</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label className="filter-label">Min Width:</label>
          <input
            className="input"
            type="number"
            placeholder="Min width..."
            value={(table.getColumn('measured.width')?.getFilterValue() as [number, number])?.[0] ?? ''}
            onChange={(event) => {
              const value = event.target.value;
              const currentFilter = table.getColumn('measured.width')?.getFilterValue() as [number, number];
              table.getColumn('measured.width')?.setFilterValue([
                value ? Number(value) : undefined,
                currentFilter?.[1]
              ]);
            }}
          />
        </div>
        
        <div className="filter-group">
          <label className="filter-label">Max Width:</label>
          <input
            className="input"
            type="number"
            placeholder="Max width..."
            value={(table.getColumn('measured.width')?.getFilterValue() as [number, number])?.[1] ?? ''}
            onChange={(event) => {
              const value = event.target.value;
              const currentFilter = table.getColumn('measured.width')?.getFilterValue() as [number, number];
              table.getColumn('measured.width')?.setFilterValue([
                currentFilter?.[0],
                value ? Number(value) : undefined
              ]);
            }}
          />
        </div>
      </div>

      <table className="table">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      <div style={{ marginTop: '1rem', color: '#888' }}>
        Showing {table.getFilteredRowModel().rows.length} of {data.length} rows
      </div>
    </PageLayout>
  );
};

export default FilterableTable;
