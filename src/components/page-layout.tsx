import React from 'react';
import { Link } from 'react-router-dom';

interface PageLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, description, children }) => {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">
        ← Back to Welcome
      </Link>
      
      <div className="page-header">
        <h1 className="page-title">{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      
      <div className="table-container">
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
