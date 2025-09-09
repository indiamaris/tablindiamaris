import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const InfiniteScrollTable: React.FC = () => {
  const [data, setData] = React.useState(() => generateExtendedMockData(20));
  const [loading, setLoading] = React.useState(false);
  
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
    getCoreRowModel: getCoreRowModel(),
  });

  const loadMoreData = React.useCallback(() => {
    if (loading) return;
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const newData = generateExtendedMockData(10).map((item, index) => ({
        ...item,
        id: `infinite-${data.length + index}-${Math.random().toString(36).substr(2, 9)}`,
        data: {
          ...item.data,
          name: `Infinite Item ${data.length + index + 1}`,
        },
      }));
      
      setData(prev => [...prev, ...newData]);
      setLoading(false);
    }, 1000);
  }, [data.length, loading]);

  const handleScroll = React.useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    
    if (scrollHeight - scrollTop <= clientHeight + 100) {
      loadMoreData();
    }
  }, [loadMoreData]);

  return (
    <PageLayout
      title="Infinite Scroll Table"
      description="Table with infinite scroll functionality. Scroll to the bottom to load more data automatically."
    >
      <div style={{ marginBottom: '1rem', color: '#888', fontSize: '0.9rem' }}>
        💡 Scroll to the bottom to automatically load more data. Currently showing {data.length} items.
      </div>

      <div 
        style={{ 
          height: '400px', 
          overflow: 'auto',
          border: '1px solid #333',
          borderRadius: '8px',
        }}
        onScroll={handleScroll}
      >
        <table className="table">
          <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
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
        
        {loading && (
          <div style={{ 
            padding: '2rem', 
            textAlign: 'center', 
            color: '#ff6b9d',
            background: '#1a1a1a',
            borderTop: '1px solid #333',
          }}>
            <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>⏳</div>
            Loading more data...
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default InfiniteScrollTable;
