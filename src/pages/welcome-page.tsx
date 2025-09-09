import React from 'react';
import { Link } from 'react-router-dom';

const WelcomePage: React.FC = () => {
  const tablePages = [
    {
      path: '/basic-table',
      title: 'Basic Table',
      description: 'Simple table with basic data display and styling'
    },
    {
      path: '/sortable-table',
      title: 'Sortable Table',
      description: 'Table with sortable columns for better data organization'
    },
    {
      path: '/filterable-table',
      title: 'Filterable Table',
      description: 'Table with column filters for data searching'
    },
    {
      path: '/paginated-table',
      title: 'Paginated Table',
      description: 'Table with pagination controls for large datasets'
    },
    {
      path: '/expandable-rows-table',
      title: 'Expandable Rows',
      description: 'Table with expandable rows showing additional details'
    },
    {
      path: '/nested-headers-table',
      title: 'Nested Headers',
      description: 'Table with nested column headers for complex data structure'
    },
    {
      path: '/column-resizing-table',
      title: 'Column Resizing',
      description: 'Table with resizable columns for better layout control'
    },
    {
      path: '/row-selection-table',
      title: 'Row Selection',
      description: 'Table with row selection capabilities and bulk actions'
    },
    {
      path: '/virtualized-table',
      title: 'Virtualized Table',
      description: 'High-performance table with virtualization for large datasets'
    },
    {
      path: '/grouped-table',
      title: 'Grouped Table',
      description: 'Table with grouped rows for hierarchical data display'
    },
    {
      path: '/editable-table',
      title: 'Editable Table',
      description: 'Table with inline editing capabilities'
    },
    {
      path: '/sticky-headers-table',
      title: 'Sticky Headers',
      description: 'Table with sticky headers that remain visible during scroll'
    },
    {
      path: '/custom-styling-table',
      title: 'Custom Styling',
      description: 'Table with custom styling and advanced visual effects'
    },
    {
      path: '/export-table',
      title: 'Export Table',
      description: 'Table with data export functionality (CSV, PDF, etc.)'
    },
    {
      path: '/infinite-scroll-table',
      title: 'Infinite Scroll',
      description: 'Table with infinite scroll for seamless data loading'
    },
    {
      path: '/tree-table',
      title: 'Tree Table',
      description: 'Hierarchical table structure with parent-child relationships'
    },
    {
      path: '/multi-sort-table',
      title: 'Multi-Sort Table',
      description: 'Table with multiple column sorting capabilities'
    },
    {
      path: '/column-visibility-table',
      title: 'Column Visibility',
      description: 'Table with toggleable column visibility controls'
    },
    {
      path: '/global-filter-table',
      title: 'Global Filter',
      description: 'Table with global search across all columns'
    }
  ];

  return (
    <div className="welcome-container">
      <h1 className="welcome-title">Welcome to India (maris) Tables</h1>
      <p className="welcome-subtitle">
        Explore 19 different TanStack Table implementations showcasing various features and capabilities.
        Each table demonstrates different aspects of data visualization and interaction.
      </p>
      
      <div className="table-grid">
        {tablePages.map((page) => (
          <Link key={page.path} to={page.path} className="table-card">
            <h3 className="table-card-title">{page.title}</h3>
            <p className="table-card-description">{page.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default WelcomePage;
