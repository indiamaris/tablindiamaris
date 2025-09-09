import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getExpandedRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const ExpandableRowsTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(20), []);
  const [expanded, setExpanded] = React.useState<any>({});
  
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
      expanded,
    },
    onExpandedChange: setExpanded,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows: (row) => row.subRows,
  });

  return (
    <PageLayout
      title="Expandable Rows"
      description="Table with expandable rows. Click the expand button to see additional details for each row."
    >
      <table className="table">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              <th style={{ width: '50px' }}></th>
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
            <React.Fragment key={row.id}>
              <tr>
                <td>
                  <button
                    className="expand-button"
                    onClick={() => row.toggleExpanded()}
                  >
                    {row.getIsExpanded() ? '▼' : '▶'}
                  </button>
                </td>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
              {row.getIsExpanded() && (
                <tr>
                  <td colSpan={columns.length + 1}>
                    <div className="expandable-content">
                      <h4 style={{ color: '#ff6b9d', marginBottom: '1rem' }}>
                        Additional Details for {row.original.data.name}
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        <div>
                          <strong>Full ID:</strong> {row.original.id}
                        </div>
                        <div>
                          <strong>Parent Claim ID:</strong> {row.original.parentClaimId.substring(0, 8)}...
                        </div>
                        <div>
                          <strong>Description:</strong> {row.original.data.description}
                        </div>
                        <div>
                          <strong>Subcategory:</strong> {row.original.data.subcategory}
                        </div>
                        <div>
                          <strong>Approver ID:</strong> {row.original.data.approverId.substring(0, 8)}...
                        </div>
                        <div>
                          <strong>Position:</strong> ({row.original.position.x}, {row.original.position.y})
                        </div>
                        <div>
                          <strong>Assurance Model ID:</strong> {row.original.assuranceModelId.substring(0, 8)}...
                        </div>
                        <div>
                          <strong>Client ID:</strong> {row.original.clientId.substring(0, 8)}...
                        </div>
                        <div>
                          <strong>Version:</strong> {row.original.majorVersion}.{row.original.minorVersion}
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </PageLayout>
  );
};

export default ExpandableRowsTable;
