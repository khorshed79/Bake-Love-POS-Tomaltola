import React, { useState } from 'react';
import { Page, SidebarCategory } from '../types';
import { SIDEBAR_LINKS } from '../constants';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  logoUrl?: string | null;
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, logoUrl, isCollapsed, toggleSidebar }) => {
  // Initialize with no categories open by default
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (categoryName: string) => {
    if (isCollapsed) {
      // If collapsed, clicking a category shouldn't toggle accordion style but maybe expand sidebar or just show tooltip
      // For now, let's expand sidebar if user clicks a category to see sub-links
      toggleSidebar();
      setOpenCategories(new Set([categoryName])); // Open the clicked category
      return;
    }

    setOpenCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryName)) {
        newSet.delete(categoryName);
      } else {
        newSet.add(categoryName);
      }
      return newSet;
    });
  };

  return (
    <aside className={`no-print flex-shrink-0 bg-white dark:bg-gray-800 border-r border-pink-200 dark:border-gray-700 shadow-lg flex flex-col transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      
      {/* Header Section */}
      <div className="h-16 flex items-center justify-between border-b border-pink-200 dark:border-gray-700 px-4">
        <div className="flex items-center gap-2 overflow-hidden">
          {logoUrl && (
            <img src={logoUrl} alt="Logo" className="h-8 w-8 object-contain flex-shrink-0" />
          )}
          {!isCollapsed && (
            <h1 className="text-xl font-bold text-pink-600 dark:text-pink-400 tracking-wider whitespace-nowrap">Bake Love</h1>
          )}
        </div>
        <button 
          onClick={toggleSidebar} 
          className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded-md focus:outline-none"
          aria-label="Toggle Sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-2 py-6 space-y-2 overflow-y-auto overflow-x-hidden">
        {SIDEBAR_LINKS.map((category: SidebarCategory) => {
          const isOpen = openCategories.has(category.category);

          return (
            <div key={category.category} className="relative group">
              <button
                onClick={() => toggleCategory(category.category)}
                className={`w-full flex items-center px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${isCollapsed ? 'justify-center' : 'justify-between'}`}
                aria-expanded={isOpen}
                title={isCollapsed ? category.category : ''}
              >
                <div className="flex items-center">
                  {category.icon && (
                    <span className={`${isCollapsed ? '' : 'mr-3'} text-gray-500 dark:text-gray-400`}>
                      {category.icon}
                    </span>
                  )}
                  {!isCollapsed && <span className="uppercase tracking-wider">{category.category}</span>}
                </div>
                
                {!isCollapsed && (
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`h-4 w-4 transform transition-transform ${isOpen ? 'rotate-90' : ''}`} 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>

              {/* Sub-links */}
              {/* If collapsed, we hide sub-links unless we implement a floating menu. 
                  For this implementation per request "pages hide", we assume user expands sidebar to see sub-pages, 
                  OR we show them if the category is 'open' even in collapsed mode (which looks messy).
                  Current behavior: Clicking a category in collapsed mode expands the sidebar (handled in toggleCategory).
              */}
              {!isCollapsed && isOpen && (
                <ul className="mt-1 space-y-1 pl-4 border-l-2 border-gray-100 dark:border-gray-700 ml-3">
                  {category.links.map(link => {
                    const isActive = activePage === link.id;
                    return (
                      <li key={link.id}>
                        <button
                          onClick={() => setActivePage(link.id)}
                          className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                            isActive
                              ? 'bg-pink-600 text-white shadow-md'
                              : 'text-gray-600 dark:text-gray-300 hover:bg-pink-100 dark:hover:bg-gray-700 hover:text-pink-700 dark:hover:text-white'
                          }`}
                        >
                          <span className="mr-3 opacity-80">{link.icon}</span>
                          <span>{link.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};