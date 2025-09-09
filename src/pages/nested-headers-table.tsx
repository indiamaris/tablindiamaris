import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const NestedHeadersTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(25), []);
  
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
      columnHelper.group({
        id: 'data-info',
        header: 'Data Information',
        columns: [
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
          columnHelper.accessor('data.description', {
            header: 'Description',
            cell: (info) => info.getValue(),
          }),
        ],
      }),
      columnHelper.group({
        id: 'measurements',
        header: 'Measurements',
        columns: [
          columnHelper.accessor('measured.width', {
            header: 'Width',
            cell: (info) => `${info.getValue()}px`,
          }),
          columnHelper.accessor('measured.height', {
            header: 'Height',
            cell: (info) => `${info.getValue()}px`,
          }),
        ],
      }),
      columnHelper.group({
        id: 'position',
        header: 'Position',
        columns: [
          columnHelper.accessor('position.x', {
            header: 'X',
            cell: (info) => info.getValue().toFixed(2),
          }),
          columnHelper.accessor('position.y', {
            header: 'Y',
            cell: (info) => info.getValue().toFixed(2),
          }),
        ],
      }),
      columnHelper.group({
        id: 'version',
        header: 'Version Info',
        columns: [
          columnHelper.accessor('majorVersion', {
            header: 'Major',
            cell: (info) => info.getValue(),
          }),
          columnHelper.accessor('minorVersion', {
            header: 'Minor',
            cell: (info) => info.getValue(),
          }),
        ],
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
      title="Nested Headers Table"
      description="Table with nested column headers for organizing related data into logical groups."
    >
      <table className="table">
        <thead>
          {table.getHeaderGroups().map((headerGroup, index) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th 
                  key={header.id}
                  colSpan={header.colSpan}
                  style={{
                    background: index === 0 ? '#2a2a2a' : '#333333',
                    borderBottom: index === 0 ? '2px solid #333' : '1px solid #444',
                    fontWeight: index === 0 ? '600' : '500',
                    fontSize: index === 0 ? '1rem' : '0.9rem',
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
    </PageLayout>
  );
};

export default NestedHeadersTable;
