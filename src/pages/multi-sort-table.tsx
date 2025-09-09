import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const MultiSortTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(30), []);
  const [sorting, setSorting] = React.useState<any[]>([]);
  
  const columnHelper = createColumnHelper<any>();
  
  const columns = React.useMemo(
    () => [
      columnHelper.accessor('id', {
        header: 'ID',
        cell: (info) => info.getValue().substring(0, 8) + '...',
        enableSorting: true,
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
        enableSorting: true,
      }),
      columnHelper.accessor('data.name', {
        header: 'Name',
        cell: (info) => info.getValue(),
        enableSorting: true,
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
        enableSorting: true,
      }),
      columnHelper.accessor('data.subcategory', {
        header: 'Subcategory',
        cell: (info) => info.getValue(),
        enableSorting: true,
      }),
      columnHelper.accessor('measured.width', {
        header: 'Width',
        cell: (info) => `${info.getValue()}px`,
        enableSorting: true,
      }),
      columnHelper.accessor('measured.height', {
        header: 'Height',
        cell: (info) => `${info.getValue()}px`,
        enableSorting: true,
      }),
      columnHelper.accessor('minorVersion', {
        header: 'Minor Version',
        cell: (info) => info.getValue(),
        enableSorting: true,
      }),
    ],
    [columnHelper]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableMultiSort: true,
  });

  const clearSorting = () => {
    setSorting([]);
  };

  return (
    <PageLayout
      title="Multi-Sort Table"
      description="Table with multiple column sorting capabilities. Hold Shift while clicking to sort by multiple columns."
    >
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ marginBottom: '0.5rem', color: '#888' }}>
          <strong>Current Sorting:</strong> {sorting.length > 0 ? sorting.map(s => `${s.id} (${s.desc ? 'desc' : 'asc'})`).join(', ') : 'No sorting'}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-secondary"
            onClick={clearSorting}
            disabled={sorting.length === 0}
          >
            Clear Sorting
          </button>
          <span style={{ color: '#888', fontSize: '0.9rem', alignSelf: 'center' }}>
            💡 Hold Shift while clicking column headers to sort by multiple columns
          </span>
        </div>
      </div>

      <table className="table">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th 
                  key={header.id}
                  style={{ cursor: 'pointer', userSelect: 'none' }}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    {header.column.getIsSorted() && (
                      <span style={{ color: '#ff6b9d', fontSize: '0.8rem' }}>
                        {header.column.getIsSorted() === 'asc' ? '🔼' : '🔽'}
                        {sorting.findIndex(s => s.id === header.column.id) + 1}
                      </span>
                    )}
                  </div>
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
    </PageLayout>
  );
};

export default MultiSortTable;
