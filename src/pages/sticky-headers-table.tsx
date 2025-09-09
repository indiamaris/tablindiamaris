import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const StickyHeadersTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(50), []);
  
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
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <PageLayout
      title="Sticky Headers Table"
      description="Table with sticky headers that remain visible while scrolling through large datasets."
    >
      <div style={{ marginBottom: '1rem', color: '#888', fontSize: '0.9rem' }}>
        💡 Scroll down to see how the headers remain visible at the top of the table.
      </div>

      <div style={{ height: '400px', overflow: 'auto', border: '1px solid #333', borderRadius: '8px' }}>
        <table className="table">
          <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th 
                    key={header.id}
                    style={{
                      background: '#2a2a2a',
                      borderBottom: '2px solid #333',
                      position: 'sticky',
                      top: 0,
                      zIndex: 10,
                    }}
                  >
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
      </div>
    </PageLayout>
  );
};

export default StickyHeadersTable;
