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

const GlobalFilterTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(30), []);
  const [globalFilter, setGlobalFilter] = React.useState('');
  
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
      }),
      columnHelper.accessor('data.name', {
        header: 'Name',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('data.description', {
        header: 'Description',
        cell: (info) => info.getValue(),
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
      }),
      columnHelper.accessor('data.subcategory', {
        header: 'Subcategory',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('measured.width', {
        header: 'Width',
        cell: (info) => `${info.getValue()}px`,
      }),
      columnHelper.accessor('measured.height', {
        header: 'Height',
        cell: (info) => `${info.getValue()}px`,
      }),
    ],
    [columnHelper]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: 'includesString',
  });

  const clearFilter = () => {
    setGlobalFilter('');
  };

  return (
    <PageLayout
      title="Global Filter Table"
      description="Table with global search functionality. Search across all columns with a single input field."
    >
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ marginBottom: '0.5rem', color: '#888' }}>
          <strong>Global Search:</strong> Search across all columns
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            className="input"
            placeholder="Search across all columns..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            style={{ minWidth: '300px' }}
          />
          <button 
            className="btn btn-secondary"
            onClick={clearFilter}
            disabled={!globalFilter}
          >
            Clear Filter
          </button>
        </div>
        
        {globalFilter && (
          <div style={{ marginTop: '0.5rem', color: '#ff6b9d', fontSize: '0.9rem' }}>
            Found {table.getFilteredRowModel().rows.length} result{table.getFilteredRowModel().rows.length !== 1 ? 's' : ''} for "{globalFilter}"
          </div>
        )}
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
          {table.getFilteredRowModel().rows.map(row => (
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
      
      {table.getFilteredRowModel().rows.length === 0 && globalFilter && (
        <div style={{ 
          textAlign: 'center', 
          padding: '2rem', 
          color: '#888',
          background: '#1a1a1a',
          borderRadius: '8px',
          marginTop: '1rem',
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
          <div>No results found for "{globalFilter}"</div>
          <div style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Try adjusting your search terms or clear the filter to see all data.
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default GlobalFilterTable;
