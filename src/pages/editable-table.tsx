import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { generateExtendedMockData } from '../data/mock-data';
import PageLayout from '../components/page-layout';

const EditableTable: React.FC = () => {
  const [data, setData] = React.useState(() => generateExtendedMockData(15));
  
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
        cell: ({ getValue, row, column, table }) => {
          const initialValue = getValue();
          const [value, setValue] = React.useState(initialValue);
          
          const onBlur = () => {
            table.options.meta?.updateData(row.index, column.id, value);
          };
          
          React.useEffect(() => {
            setValue(initialValue);
          }, [initialValue]);
          
          return (
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={onBlur}
              className="input"
              style={{ 
                width: '100%', 
                padding: '0.5rem',
                background: 'transparent',
                border: '1px solid transparent',
                borderRadius: '4px',
              }}
            />
          );
        },
      }),
      columnHelper.accessor('data.description', {
        header: 'Description',
        cell: ({ getValue, row, column, table }) => {
          const initialValue = getValue();
          const [value, setValue] = React.useState(initialValue);
          
          const onBlur = () => {
            table.options.meta?.updateData(row.index, column.id, value);
          };
          
          React.useEffect(() => {
            setValue(initialValue);
          }, [initialValue]);
          
          return (
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={onBlur}
              className="input"
              style={{ 
                width: '100%', 
                padding: '0.5rem',
                background: 'transparent',
                border: '1px solid transparent',
                borderRadius: '4px',
              }}
            />
          );
        },
      }),
      columnHelper.accessor('data.category', {
        header: 'Category',
        cell: ({ getValue, row, column, table }) => {
          const initialValue = getValue();
          const [value, setValue] = React.useState(initialValue);
          
          const onBlur = () => {
            table.options.meta?.updateData(row.index, column.id, value);
          };
          
          React.useEffect(() => {
            setValue(initialValue);
          }, [initialValue]);
          
          return (
            <select
              value={value}
              onChange={(e) => {
                setValue(Number(e.target.value));
                table.options.meta?.updateData(row.index, column.id, Number(e.target.value));
              }}
              className="input"
              style={{ 
                width: '100%', 
                padding: '0.5rem',
                background: 'transparent',
                border: '1px solid transparent',
                borderRadius: '4px',
              }}
            >
              <option value={1}>Category 1</option>
              <option value={2}>Category 2</option>
              <option value={3}>Category 3</option>
              <option value={4}>Category 4</option>
              <option value={5}>Category 5</option>
              <option value={6}>Category 6</option>
            </select>
          );
        },
      }),
      columnHelper.accessor('data.subcategory', {
        header: 'Subcategory',
        cell: ({ getValue, row, column, table }) => {
          const initialValue = getValue();
          const [value, setValue] = React.useState(initialValue);
          
          const onBlur = () => {
            table.options.meta?.updateData(row.index, column.id, value);
          };
          
          React.useEffect(() => {
            setValue(initialValue);
          }, [initialValue]);
          
          return (
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              onBlur={onBlur}
              className="input"
              style={{ 
                width: '100%', 
                padding: '0.5rem',
                background: 'transparent',
                border: '1px solid transparent',
                borderRadius: '4px',
              }}
            />
          );
        },
      }),
      columnHelper.accessor('measured.width', {
        header: 'Width',
        cell: ({ getValue, row, column, table }) => {
          const initialValue = getValue();
          const [value, setValue] = React.useState(initialValue);
          
          const onBlur = () => {
            table.options.meta?.updateData(row.index, column.id, value);
          };
          
          React.useEffect(() => {
            setValue(initialValue);
          }, [initialValue]);
          
          return (
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              onBlur={onBlur}
              className="input"
              style={{ 
                width: '100%', 
                padding: '0.5rem',
                background: 'transparent',
                border: '1px solid transparent',
                borderRadius: '4px',
              }}
            />
          );
        },
      }),
      columnHelper.accessor('measured.height', {
        header: 'Height',
        cell: ({ getValue, row, column, table }) => {
          const initialValue = getValue();
          const [value, setValue] = React.useState(initialValue);
          
          const onBlur = () => {
            table.options.meta?.updateData(row.index, column.id, value);
          };
          
          React.useEffect(() => {
            setValue(initialValue);
          }, [initialValue]);
          
          return (
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              onBlur={onBlur}
              className="input"
              style={{ 
                width: '100%', 
                padding: '0.5rem',
                background: 'transparent',
                border: '1px solid transparent',
                borderRadius: '4px',
              }}
            />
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
    meta: {
      updateData: (rowIndex: number, columnId: string, value: any) => {
        setData(old =>
          old.map((row, index) => {
            if (index === rowIndex) {
              if (columnId.startsWith('data.')) {
                return {
                  ...row,
                  data: {
                    ...row.data,
                    [columnId.replace('data.', '')]: value,
                  },
                };
              } else if (columnId.startsWith('measured.')) {
                return {
                  ...row,
                  measured: {
                    ...row.measured,
                    [columnId.replace('measured.', '')]: value,
                  },
                };
              }
              return {
                ...row,
                [columnId]: value,
              };
            }
            return row;
          })
        );
      },
    },
  });

  return (
    <PageLayout
      title="Editable Table"
      description="Table with inline editing capabilities. Click on cells to edit values directly in the table."
    >
      <div style={{ marginBottom: '1rem', color: '#888', fontSize: '0.9rem' }}>
        💡 Click on any cell to edit its value. Changes are saved when you click outside the cell.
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
    </PageLayout>
  );
};

export default EditableTable;
