import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const CustomStylingTable: React.FC = () => {
  const data = React.useMemo(() => generateExtendedMockData(20), []);
  
  const columnHelper = createColumnHelper<any>();
  
  const columns = React.useMemo(
    () => [
      columnHelper.accessor('id', {
        header: 'ID',
        cell: (info) => (
          <span style={{ 
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            color: '#ff6b9d',
            background: '#ff6b9d10',
            padding: '0.25rem 0.5rem',
            borderRadius: '4px',
            border: '1px solid #ff6b9d30',
          }}>
            {info.getValue().substring(0, 8)}...
          </span>
        ),
      }),
      columnHelper.accessor('type', {
        header: 'Type',
        cell: (info) => {
          const type = info.getValue();
          const colors = {
            'Claim': '#ff6b9d',
            'SubClaim': '#ff8bb3',
            'Evidence': '#ffa8c7',
            'Document': '#ffc5db',
            'Review': '#ffe2ef',
          };
          return (
            <span style={{ 
              color: colors[type as keyof typeof colors] || '#ff6b9d',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontSize: '0.9rem',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              background: `${colors[type as keyof typeof colors] || '#ff6b9d'}20`,
              border: `2px solid ${colors[type as keyof typeof colors] || '#ff6b9d'}40`,
              display: 'inline-block',
            }}>
              {type}
            </span>
          );
        },
      }),
      columnHelper.accessor('data.name', {
        header: 'Name',
        cell: (info) => (
          <div style={{ 
            fontWeight: '600',
            fontSize: '1.1rem',
            color: '#fff',
            marginBottom: '0.25rem',
          }}>
            {info.getValue()}
          </div>
        ),
      }),
      columnHelper.accessor('data.description', {
        header: 'Description',
        cell: (info) => (
          <div style={{ 
            color: '#ccc',
            fontSize: '0.9rem',
            fontStyle: 'italic',
            maxWidth: '200px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {info.getValue()}
          </div>
        ),
      }),
      columnHelper.accessor('data.category', {
        header: 'Category',
        cell: (info) => {
          const category = info.getValue();
          const categoryColors = ['#ff6b9d', '#ff8bb3', '#ffa8c7', '#ffc5db', '#ffe2ef'];
          const color = categoryColors[category % categoryColors.length];
          return (
            <div style={{ 
              background: `${color}20`,
              color: color,
              padding: '0.5rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textAlign: 'center',
              border: `2px solid ${color}40`,
              boxShadow: `0 2px 8px ${color}20`,
            }}>
              {category}
            </div>
          );
        },
      }),
      columnHelper.accessor('measured.width', {
        header: 'Width',
        cell: (info) => {
          const width = info.getValue();
          const percentage = Math.min((width / 200) * 100, 100);
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ 
                width: '60px',
                height: '8px',
                background: '#333',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                <div style={{ 
                  width: `${percentage}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #ff6b9d, #ff8bb3)',
                  borderRadius: '4px',
                  transition: 'width 0.3s ease',
                }} />
              </div>
              <span style={{ fontSize: '0.8rem', color: '#888' }}>
                {width}px
              </span>
            </div>
          );
        },
      }),
      columnHelper.accessor('measured.height', {
        header: 'Height',
        cell: (info) => {
          const height = info.getValue();
          const percentage = Math.min((height / 100) * 100, 100);
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ 
                width: '60px',
                height: '8px',
                background: '#333',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                <div style={{ 
                  width: `${percentage}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #ff8bb3, #ffa8c7)',
                  borderRadius: '4px',
                  transition: 'width 0.3s ease',
                }} />
              </div>
              <span style={{ fontSize: '0.8rem', color: '#888' }}>
                {height}px
              </span>
            </div>
          );
        },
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
      title="Custom Styling Table"
      description="Table with advanced custom styling, progress bars, and visual effects."
    >
      <div style={{ marginBottom: '1rem', color: '#888', fontSize: '0.9rem' }}>
        💡 This table showcases advanced styling with progress bars, custom colors, and visual effects.
      </div>

      <table className="table">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th 
                  key={header.id}
                  style={{
                    background: 'linear-gradient(135deg, #2a2a2a, #333)',
                    borderBottom: '3px solid #ff6b9d',
                    position: 'relative',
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
          {table.getRowModel().rows.map((row, index) => (
            <tr 
              key={row.id}
              style={{
                background: index % 2 === 0 ? '#1a1a1a' : '#1f1f1f',
                transition: 'all 0.3s ease',
                borderLeft: '4px solid transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#2a2a2a';
                e.currentTarget.style.borderLeftColor = '#ff6b9d';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = index % 2 === 0 ? '#1a1a1a' : '#1f1f1f';
                e.currentTarget.style.borderLeftColor = 'transparent';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              {row.getVisibleCells().map(cell => (
                <td 
                  key={cell.id}
                  style={{
                    padding: '1rem',
                    borderBottom: '1px solid #333',
                    transition: 'all 0.3s ease',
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

export default CustomStylingTable;
