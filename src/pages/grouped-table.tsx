import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getGroupedRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const GroupedTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(30), []);
  const [grouping, setGrouping] = React.useState<any[]>(['type']);
  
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
        enableGrouping: true,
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
        enableGrouping: true,
      }),
      columnHelper.accessor('data.subcategory', {
        header: 'Subcategory',
        cell: (info) => info.getValue(),
        enableGrouping: true,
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
      grouping,
    },
    onGroupingChange: setGrouping,
    getCoreRowModel: getCoreRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
  });

  return (
    <PageLayout
      title="Grouped Table"
      description="Table with grouped rows. Drag column headers to the grouping area to group data by that column."
    >
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ marginBottom: '0.5rem', color: '#888' }}>
          <strong>Grouping:</strong> {grouping.length > 0 ? grouping.join(' → ') : 'No grouping'}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-secondary"
            onClick={() => setGrouping(['type'])}
          >
            Group by Type
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setGrouping(['data.category'])}
          >
            Group by Category
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setGrouping(['type', 'data.category'])}
          >
            Group by Type & Category
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setGrouping([])}
          >
            Clear Grouping
          </button>
        </div>
      </div>

      <table className="table">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th 
                  key={header.id}
                  style={{ cursor: 'pointer' }}
                  onClick={header.column.getToggleGroupingHandler()}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    {header.column.getCanGroup() && (
                      <span style={{ color: '#ff6b9d' }}>
                        {header.column.getIsGrouped() ? '📁' : '📂'}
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
                <td 
                  key={cell.id}
                  style={{
                    paddingLeft: cell.row.depth * 20 + 'px',
                    background: cell.row.getIsGrouped() ? '#2a2a2a' : 'transparent',
                    fontWeight: cell.row.getIsGrouped() ? 'bold' : 'normal',
                    color: cell.row.getIsGrouped() ? '#ff6b9d' : 'inherit',
                  }}
                >
                  {cell.getIsGrouped() ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button
                        onClick={row.getToggleExpandedHandler()}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ff6b9d',
                          cursor: 'pointer',
                          fontSize: '1rem',
                        }}
                      >
                        {row.getIsExpanded() ? '▼' : '▶'}
                      </button>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      <span style={{ color: '#888', fontSize: '0.8rem' }}>
                        ({row.subRows.length})
                      </span>
                    </div>
                  ) : cell.getIsAggregated() ? (
                    flexRender(
                      cell.column.columnDef.aggregatedCell ?? cell.column.columnDef.cell,
                      cell.getContext()
                    )
                  ) : cell.getIsPlaceholder() ? null : (
                    flexRender(cell.column.columnDef.cell, cell.getContext())
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </PageLayout>
  );
};

export default GroupedTable;
