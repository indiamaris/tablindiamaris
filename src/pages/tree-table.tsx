import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getExpandedRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateDeepTreeData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const TreeTable: React.FC = () => {
  const data = React.useMemo(() => {
    // Gerar árvore com até 22 níveis, mas com controle de performance
    // Usando menos filhos por nível para evitar travamento
    return generateDeepTreeData(22, 1, 2);
  }, []);
  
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
      expanded,
    },
    onExpandedChange: setExpanded,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows: (row) => row.subRows,
  });

  return (
    <PageLayout
      title="Tree Table"
      description="Hierarchical table structure with parent-child relationships. Click to expand/collapse tree nodes."
    >
      <div style={{ marginBottom: '1rem', color: '#888', fontSize: '0.9rem' }}>
        💡 Click the expand buttons to show/hide child rows. This demonstrates hierarchical data structure with up to 22 levels of nesting.
        <br />
        <strong>Performance optimized:</strong> Limited branching to prevent browser freezing.
      </div>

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
            <tr 
              key={row.id}
              style={{
                background: row.depth > 0 ? '#1a1a1a' : 'transparent',
              }}
            >
              <td>
                {row.getCanExpand() && (
                  <button
                    className="expand-button"
                    onClick={() => row.toggleExpanded()}
                    style={{
                      marginLeft: `${row.depth * 20}px`,
                    }}
                  >
                    {row.getIsExpanded() ? '▼' : '▶'}
                  </button>
                )}
              </td>
              {row.getVisibleCells().map(cell => (
                <td 
                  key={cell.id}
                  style={{
                    paddingLeft: cell.row.depth * 20 + 'px',
                    fontWeight: cell.row.depth === 0 ? 'bold' : 'normal',
                    color: cell.row.depth === 0 ? '#ff6b9d' : 'inherit',
                  }}
                >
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

export default TreeTable;
