import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import WelcomePage from './pages/welcome-page';
import BasicTable from './pages/basic-table';
import SortableTable from './pages/sortable-table';
import FilterableTable from './pages/filterable-table';
import PaginatedTable from './pages/paginated-table';
import ExpandableRowsTable from './pages/expandable-rows-table';
import NestedHeadersTable from './pages/nested-headers-table';
import ColumnResizingTable from './pages/column-resizing-table';
import RowSelectionTable from './pages/row-selection-table';
import VirtualizedTable from './pages/virtualized-table';
import GroupedTable from './pages/grouped-table';
import EditableTable from './pages/editable-table';
import StickyHeadersTable from './pages/sticky-headers-table';
import CustomStylingTable from './pages/custom-styling-table';
import ExportTable from './pages/export-table';
import InfiniteScrollTable from './pages/infinite-scroll-table';
import TreeTable from './pages/tree-table';
import MultiSortTable from './pages/multi-sort-table';
import ColumnVisibilityTable from './pages/column-visibility-table';
import GlobalFilterTable from './pages/global-filter-table';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/basic-table" element={<BasicTable />} />
          <Route path="/sortable-table" element={<SortableTable />} />
          <Route path="/filterable-table" element={<FilterableTable />} />
          <Route path="/paginated-table" element={<PaginatedTable />} />
          <Route path="/expandable-rows-table" element={<ExpandableRowsTable />} />
          <Route path="/nested-headers-table" element={<NestedHeadersTable />} />
          <Route path="/column-resizing-table" element={<ColumnResizingTable />} />
          <Route path="/row-selection-table" element={<RowSelectionTable />} />
          <Route path="/virtualized-table" element={<VirtualizedTable />} />
          <Route path="/grouped-table" element={<GroupedTable />} />
          <Route path="/editable-table" element={<EditableTable />} />
          <Route path="/sticky-headers-table" element={<StickyHeadersTable />} />
          <Route path="/custom-styling-table" element={<CustomStylingTable />} />
          <Route path="/export-table" element={<ExportTable />} />
          <Route path="/infinite-scroll-table" element={<InfiniteScrollTable />} />
          <Route path="/tree-table" element={<TreeTable />} />
          <Route path="/multi-sort-table" element={<MultiSortTable />} />
          <Route path="/column-visibility-table" element={<ColumnVisibilityTable />} />
          <Route path="/global-filter-table" element={<GlobalFilterTable />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;