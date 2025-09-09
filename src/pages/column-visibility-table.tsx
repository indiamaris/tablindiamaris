import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const ColumnVisibilityTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(20), []);
  const [columnVisibility, setColumnVisibility] = React.useState<any>({});
  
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
      columnHelper.accessor('position.x', {
        header: 'Position X',
        cell: (info) => info.getValue().toFixed(2),
      }),
      columnHelper.accessor('position.y', {
        header: 'Position Y',
        cell: (info) => info.getValue().toFixed(2),
      }),
      columnHelper.accessor('minorVersion', {
        header: 'Minor Version',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('majorVersion', {
        header: 'Major Version',
        cell: (info) => info.getValue(),
      }),
    ],
    [columnHelper]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      columnVisibility,
    },
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
  });

  const toggleAllColumns = () => {
    const allVisible = table.getAllColumns().every(col => col.getIsVisible());
    setColumnVisibility(
      table.getAllColumns().reduce((acc, col) => {
        acc[col.id] = !allVisible;
        return acc;
      }, {} as VisibilityState)
    );
  };

  return (
    <PageLayout
      title="Column Visibility Table"
      description="Table with toggleable column visibility controls. Show or hide columns based on your needs."
    >
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ marginBottom: '0.5rem', color: '#888' }}>
          <strong>Column Visibility Controls:</strong>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <button 
            className="btn btn-secondary"
            onClick={toggleAllColumns}
          >
            {table.getAllColumns().every(col => col.getIsVisible()) ? 'Hide All' : 'Show All'}
          </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem' }}>
          {table.getAllColumns().map(column => (
            <label key={column.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
                style={{ cursor: 'pointer' }}
              />
              <span style={{ color: '#ccc', fontSize: '0.9rem' }}>
                {typeof column.columnDef.header === 'string' ? column.columnDef.header : column.id}
              </span>
            </label>
          ))}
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
      
      <div style={{ marginTop: '1rem', color: '#888', fontSize: '0.9rem' }}>
        Showing {table.getVisibleLeafColumns().length} of {table.getAllColumns().length} columns
      </div>
    </PageLayout>
  );
};

export default ColumnVisibilityTable;
