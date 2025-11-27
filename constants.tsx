
import React from 'react';
import { Product, PurchaseItem, SidebarCategory } from './types';

const Icon = ({ path }: { path: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d={path} clipRule="evenodd" />
  </svg>
);

export const SIDEBAR_LINKS: SidebarCategory[] = [
  {
    category: 'Overview',
    icon: <Icon path="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />,
    links: [
      { id: 'dashboard', title: 'Dashboard', icon: <Icon path="M10 2a8 8 0 100 16 8 8 0 000-16zM8 4a1 1 0 100 2h4a1 1 0 100-2H8zM7 9a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm1 3a1 1 0 100 2h4a1 1 0 100-2H8z" /> }
    ]
  },
  {
    category: 'Product List',
    icon: <Icon path="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />,
    links: [
      { id: 'productListSnacks', title: 'Snacks', icon: <Icon path="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 16c1.255 0 2.443-.29 3.5-.804V4.804zM14.5 4c1.255 0 2.443.29 3.5.804v10a7.969 7.969 0 01-3.5.804c-1.255 0-2.443-.29-3.5-.804V4.804A7.968 7.968 0 0114.5 4z" /> },
      { id: 'productListSweets', title: 'Sweets', icon: <Icon path="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 16c1.255 0 2.443-.29 3.5-.804V4.804zM14.5 4c1.255 0 2.443.29 3.5.804v10a7.969 7.969 0 01-3.5.804c-1.255 0-2.443-.29-3.5-.804V4.804A7.968 7.968 0 0114.5 4z" /> }
    ]
  },
  {
    category: 'Purchase Row',
    icon: <Icon path="M16 6v2h2l2 12H0L2 8h2V6a6 6 0 1112 0zm-2 0a4 4 0 10-8 0v2h8V6zM4 10v2h2v-2H4zm10 0v2h2v-2h-2z" />,
    links: [
      { id: 'purchaseRowSnacks', title: 'Snacks', icon: <Icon path="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1z" /> },
      { id: 'purchaseRowSweets', title: 'Sweets', icon: <Icon path="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1z" /> }
    ]
  },
  {
    category: 'Sales',
    icon: <Icon path="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />,
    links: [
      { id: 'salesSnacks', title: 'Snacks', icon: <Icon path="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H4.72l-.21-1.054A1 1 0 003 1z" /> },
      { id: 'salesSweets', title: 'Sweets', icon: <Icon path="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H4.72l-.21-1.054A1 1 0 003 1z" /> },
      { id: 'salesSnacksDetails', title: 'Snacks Details', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
      { id: 'salesSweetsDetails', title: 'Sweets Details', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> }
    ]
  },
    {
    category: 'Product Receive',
    icon: <Icon path="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L11 7.586V3a1 1 0 10-2 0v4.586l-.293-.293zM3 5a2 2 0 012-2h1a1 1 0 010 2H5v7h2l1 2h4l1-2h2V5h-1a1 1 0 110-2h1a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />,
    links: [
      { id: 'receiveSnacks', title: 'Snacks', icon: <Icon path="M8 4a.5.5 0 0 1 .5.5v7.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 12.293V4.5A.5.5 0 0 1 8 4z" /> },
      { id: 'receiveSweets', title: 'Sweets', icon: <Icon path="M8 4a.5.5 0 0 1 .5.5v7.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 12.293V4.5A.5.5 0 0 1 8 4z" /> },
      { id: 'receiveSnacksDetails', title: 'Snacks Details', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
      { id: 'receiveSweetsDetails', title: 'Sweets Details', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> }
    ]
  },
  {
    category: 'Return',
    icon: <Icon path="M9 2a1 1 0 000 2h2a1 1 0 100-2H9zM11 12a1 1 0 100 2h2a1 1 0 100-2h-2zM7 6.5a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0zM17 2a2 2 0 100 4 2 2 0 000-4z" />,
    links: [
      { id: 'returnSnacks', title: 'Snacks', icon: <Icon path="M4.5 2.5a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5H4.5ZM8 15a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm-1.146-5.146a.5.5 0 0 0 .708.708L9 9.207l1.438 1.439a.5.5 0 0 0 .708-.708L9.707 8.5l1.439-1.438a.5.5 0 0 0-.708-.708L9 7.793 7.562 6.354a.5.5 0 0 0-.708.708L8.293 8.5 6.854 9.854Z" /> },
      { id: 'returnSweets', title: 'Sweets', icon: <Icon path="M4.5 2.5a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5H4.5ZM8 15a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm-1.146-5.146a.5.5 0 0 0 .708.708L9 9.207l1.438 1.439a.5.5 0 0 0 .708-.708L9.707 8.5l1.439-1.438a.5.5 0 0 0-.708-.708L9 7.793 7.562 6.354a.5.5 0 0 0-.708.708L8.293 8.5 6.854 9.854Z" /> },
      { id: 'returnSnacksDetails', title: 'Snacks Details', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
      { id: 'returnSweetsDetails', title: 'Sweets Details', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> }
    ]
  },
  {
    category: 'Inventory',
    icon: <Icon path="M9 2a1 1 0 000 2h2a1 1 0 100-2H9zM11 12a1 1 0 100 2h2a1 1 0 100-2h-2zM7 6.5a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0zM17 2a2 2 0 100 4 2 2 0 000-4z" />,
    links: [
      { id: 'inventorySnacks', title: 'Snacks', icon: <Icon path="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" /> },
      { id: 'inventorySweets', title: 'Sweets', icon: <Icon path="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" /> }
    ]
  },
  {
    category: 'Backup Details',
    icon: <Icon path="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />,
    links: [
        { id: 'backupSalesSnacks', title: 'Sales Snacks', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
        { id: 'backupSalesSweets', title: 'Sales Sweets', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
        { id: 'backupReturnSnacks', title: 'Return Snacks', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
        { id: 'backupReturnSweets', title: 'Return Sweets', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
        { id: 'backupReceiveSnacks', title: 'Receive Snacks', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
        { id: 'backupReceiveSweets', title: 'Receive Sweets', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
        { id: 'backupInventorySnacks', title: 'Inventory Snacks', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
        { id: 'backupInventorySweets', title: 'Inventory Sweets', icon: <Icon path="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM.438 3.5h1.612l4 2h11.239l-2.45 4.88c-.2.4-.6.62-1.1.62H6.438V12a1 1 0 001 1h8a1 1 0 000-2H7.438v-1.12L17.562 3.5H.438z" /> },
    ]
  },
  {
    category: 'Management',
    icon: <Icon path="M10.325 4.317a1.75 1.75 0 013.35 0l.17.695a1.75 1.75 0 002.464 1.49l.63-.364c1.554-.897 3.33.897 2.433 2.433l-.364.63a1.75 1.75 0 001.49 2.464l.695.17c1.756.426 1.756 2.924 0 3.35l-.695.17a1.75 1.75 0 00-1.49 2.464l.364.63c.897 1.554-.897 3.33-2.433 2.433l-.63-.364a1.75 1.75 0 00-2.464 1.49l-.17.695c-.426 1.756-2.924 1.756-3.35 0l-.17-.695a1.75 1.75 0 00-2.464-1.49l-.63.364c-1.554.897-3.33-.897-2.433-2.433l.63.364a1.75 1.75 0 002.464-1.49l.17-.695zM10 13a3 3 0 100-6 3 3 0 000 6z" />,
    links: [
        { id: 'categoryManagement', title: 'Categories', icon: <Icon path="M5 4a2 2 0 012-2h6a2 2 0 012 2v12l-5-4-5 4V4z" /> }
    ]
  },
  {
    category: 'Settings',
    icon: <Icon path="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" />,
    links: [
        { id: 'settings', title: 'General Settings', icon: <Icon path="M10.325 4.317a1.75 1.75 0 013.35 0l.17.695a1.75 1.75 0 002.464 1.49l.63-.364c1.554-.897 3.33.897 2.433 2.433l-.364.63a1.75 1.75 0 001.49 2.464l.695.17c1.756.426 1.756 2.924 0 3.35l-.695.17a1.75 1.75 0 00-1.49 2.464l.364.63c.897 1.554-.897 3.33-2.433 2.433l-.63-.364a1.75 1.75 0 00-2.464 1.49l-.17.695c-.426 1.756-2.924 1.756-3.35 0l-.17-.695a1.75 1.75 0 00-2.464-1.49l-.63.364c-1.554.897-3.33-.897-2.433-2.433l.63.364a1.75 1.75 0 002.464-1.49l.17-.695zM10 13a3 3 0 100-6 3 3 0 000 6z" /> },
        { id: 'dataManagement', title: 'Data Management', icon: <Icon path="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /> },
        { id: 'googleSheetsExport', title: 'Google Sheets Export', icon: <Icon path="M10.325 4.317a1.75 1.75 0 013.35 0l.17.695a1.75 1.75 0 002.464 1.49l.63-.364c1.554-.897 3.33.897 2.433 2.433l-.364.63a1.75 1.75 0 001.49 2.464l.695.17c1.756.426 1.756 2.924 0 3.35l-.695.17a1.75 1.75 0 00-1.49 2.464l.364.63c.897 1.554-.897 3.33-2.433 2.433l-.63-.364a1.75 1.75 0 00-2.464 1.49l-.17.695c-.426 1.756-2.924 1.756-3.35 0l-.17-.695a1.75 1.75 0 00-2.464-1.49l-.63.364c-1.554.897-3.33-.897-2.433-2.433l.63.364a1.75 1.75 0 002.464-1.49l.17-.695zM10 13a3 3 0 100-6 3 3 0 000 6z" /> },
        { id: 'adminRoles', title: 'Admin Roles', icon: <Icon path="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /> }
    ]
  }
];

export const MOCK_PRODUCTS: Product[] = [
  // ... (Keep existing products)
  // --- SWEETS (PRESERVED, STOCK SET TO 0) ---
  { id: 1, name: 'Kaju Haluwa', price: 1500, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Kaju-Haluwa/400/300' },
  { id: 2, name: 'Pasta Haluwa', price: 1700, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Pasta-Haluwa/400/300' },
  { id: 3, name: 'Anjeer Haluwa', price: 1500, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Anjeer-Haluwa/400/300' },
  { id: 4, name: 'Mawa Laddu', price: 450, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Mawa-Laddu/400/300' },
  { id: 5, name: 'Multi-color Laddu', price: 450, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Multi-color-Laddu/400/300' },
  { id: 6, name: 'Motichur Laddu', price: 450, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Motichur-Laddu/400/300' },
  { id: 7, name: 'Mihidana Laddu', price: 450, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Mihidana-Laddu/400/300' },
  { id: 8, name: 'Kheer Sandesh', price: 550, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Kheer-Sandesh/400/300' },
  { id: 9, name: 'Dodia Sandesh', price: 500, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Dodia-Sandesh/400/300' },
  { id: 10, name: 'Malaikari Sweets', price: 550, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Malaikari-Sweets/400/300' },
  { id: 11, name: 'Balu-Shai Sweets', price: 400, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Balu-Shai-Sweets/400/300' },
  { id: 12, name: 'Lal Mohon Sweets', price: 350, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Lal-Mohon-Sweets/400/300' },
  { id: 13, name: 'Kalo Jam Sweets', price: 350, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Kalo-Jam-Sweets/400/300' },
  { id: 14, name: 'Rasogolla Sweets', price: 350, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Rasogolla-Sweets/400/300' },
  { id: 15, name: 'Baby Sweets', price: 400, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Baby-Sweets/400/300' },
  { id: 16, name: 'Mowa Chomchom', price: 400, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Mowa-Chomchom/400/300' },
  { id: 17, name: 'Kishori GolapJam', price: 380, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Kishori-GolapJam/400/300' },
  { id: 18, name: 'Cream Jam', price: 450, stock: 0, category: 'Sweets', subCategory: 'Traditional Sweets', imageUrl: 'https://picsum.photos/seed/Cream-Jam/400/300' },
  { id: 19, name: 'Doi (Bogura)', price: 500, stock: 0, category: 'Sweets', subCategory: 'Doi', imageUrl: 'https://picsum.photos/seed/Doi-Bogura/400/300' },
  { id: 20, name: 'Rasomali (1000gm)', price: 530, stock: 0, category: 'Sweets', subCategory: 'Rasmalai', imageUrl: 'https://picsum.photos/seed/Rasomali-1000/400/300' },
  { id: 21, name: 'Rasomali (500gm)', price: 265, stock: 0, category: 'Sweets', subCategory: 'Rasmalai', imageUrl: 'https://picsum.photos/seed/Rasomali-500/400/300' },
  { id: 22, name: 'Rasomali (250gm)', price: 140, stock: 0, category: 'Sweets', subCategory: 'Rasmalai', imageUrl: 'https://picsum.photos/seed/Rasomali-250/400/300' },
  { id: 23, name: 'Dudmalai (1000gm)', price: 530, stock: 0, category: 'Sweets', subCategory: 'Dudmalai', imageUrl: 'https://picsum.photos/seed/Dudmalai-1000/400/300' },
  { id: 24, name: 'Dudmalai (500gm)', price: 265, stock: 0, category: 'Sweets', subCategory: 'Dudmalai', imageUrl: 'https://picsum.photos/seed/Dudmalai-500/400/300' },
  { id: 25, name: 'Dudmalai (250gm)', price: 140, stock: 0, category: 'Sweets', subCategory: 'Dudmalai', imageUrl: 'https://picsum.photos/seed/Dudmalai-250/400/300' },
  { id: 26, name: 'Chandramukhi', price: 500, stock: 0, category: 'Sweets', subCategory: 'Rasmalai', imageUrl: 'https://picsum.photos/seed/Chandramukhi/400/300' },
  { id: 27, name: 'Sada Chomchom (Wholesale)', price: 210, stock: 0, category: 'Sweets', subCategory: 'Whole Sale Sweets', imageUrl: 'https://picsum.photos/seed/Sada-Chomchom-W/400/300' },
  { id: 28, name: 'Lal Chomchom (Wholesale)', price: 200, stock: 0, category: 'Sweets', subCategory: 'Whole Sale Sweets', imageUrl: 'https://picsum.photos/seed/Lal-Chomchom-W/400/300' },
  { id: 29, name: 'Rosogolla Sweets (Wholesale)', price: 210, stock: 0, category: 'Sweets', subCategory: 'Whole Sale Sweets', imageUrl: 'https://picsum.photos/seed/Rosogolla-W/400/300' },
  { id: 30, name: 'Kalo Jam Sweets (Wholesale)', price: 200, stock: 0, category: 'Sweets', subCategory: 'Whole Sale Sweets', imageUrl: 'https://picsum.photos/seed/Kalo-Jam-W/400/300' },
  { id: 31, name: 'Lal Mohon Sweets (Wholesale)', price: 200, stock: 0, category: 'Sweets', subCategory: 'Whole Sale Sweets', imageUrl: 'https://picsum.photos/seed/Lal-Mohon-W/400/300' },
  { id: 32, name: 'Baby Sweets (WholeSale)', price: 230, stock: 0, category: 'Sweets', subCategory: 'Whole Sale Sweets', imageUrl: 'https://picsum.photos/seed/Baby-Sweets-W/400/300' },
  { id: 33, name: 'Rasmalai (Wholesale)', price: 350, stock: 0, category: 'Sweets', subCategory: 'Whole Sale Sweets', imageUrl: 'https://picsum.photos/seed/Rasmalai-W/400/300' },

  // --- SNACKS ---
  { id: 34, name: 'Chicken Patties', price: 30, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Chicken-Patties/400/300' },
  { id: 35, name: 'Vegetable Patties', price: 30, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Vegetable-Patties/400/300' },
  { id: 36, name: 'Burger Big', price: 80, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Burger-Big/400/300' },
  { id: 37, name: 'Mini Burger', price: 50, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Mini-Burger/400/300' },
  { id: 38, name: 'Chicken Meatloaf', price: 120, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Chicken-Meatloaf/400/300' },
  { id: 39, name: 'Bakorkhani Sweets', price: 30, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Bakorkhani-Sweets/400/300' },
  { id: 40, name: 'Bakorkhani Dry', price: 25, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Bakorkhani-Dry/400/300' },
  { id: 41, name: 'Olive Pizza', price: 100, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Olive-Pizza/400/300' },
  { id: 42, name: 'Mushroom Pizza', price: 100, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Mushroom-Pizza/400/300' },
  { id: 43, name: 'Roll Pizza', price: 50, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Roll-Pizza/400/300' },
  { id: 44, name: 'Chicken Laham', price: 80, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Chicken-Laham/400/300' },
  { id: 45, name: 'Chicken Cheese Laham', price: 80, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Chicken-Cheese-Laham/400/300' },
  { id: 46, name: 'Chicken Roll', price: 30, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Chicken-Roll/400/300' },
  { id: 47, name: 'Vegetable Roll', price: 30, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Vegetable-Roll/400/300' },
  { id: 48, name: 'Kaliza Singara', price: 30, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Kaliza-Singara/400/300' },
  { id: 49, name: 'Vegetable Singara', price: 20, stock: 50, category: 'Snacks', subCategory: 'Snacks', imageUrl: 'https://picsum.photos/seed/Vegetable-Singara/400/300' },
  { id: 50, name: 'Butter Bun', price: 30, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Butter-Bun/400/300' },
  { id: 51, name: 'Jelly Bread', price: 50, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Jelly-Bread/400/300' },
  { id: 52, name: 'Honey Comb', price: 30, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Honey-Comb/400/300' },
  { id: 53, name: 'Lemon Bun (4 Pcs)', price: 65, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Lemon-Bun/400/300' },
  { id: 54, name: 'Cream Bun (4 Pcs)', price: 65, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Cream-Bun/400/300' },
  { id: 55, name: 'Burger Bun (4 Pcs)', price: 60, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Burger-Bun/400/300' },
  { id: 56, name: 'Love Bread', price: 98, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Love-Bread/400/300' },
  { id: 57, name: 'Milk Bread', price: 99, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Milk-Bread/400/300' },
  { id: 58, name: 'Sandwich Bread', price: 100, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Sandwich-Bread/400/300' },
  { id: 59, name: 'Long Bun', price: 60, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Long-Bun/400/300' },
  { id: 60, name: 'Bread Pudding', price: 200, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Bread-Pudding/400/300' },
  { id: 61, name: 'Patato Mix Chanachur 350 gm', price: 250, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Patato-Mix/400/300' },
  { id: 62, name: 'Premium Chanachur 400 gm', price: 120, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Premium-Chanachur/400/300' },
  { id: 63, name: 'Spicy Chanachur 400 gm', price: 120, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Spicy-Chanachur/400/300' },
  { id: 64, name: 'Spicy Rosted Rice 400 gm', price: 100, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Spicy-Rosted/400/300' },
  { id: 65, name: 'Fried Dal Vhaja 400 gm', price: 150, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Fried-Dal/400/300' },
  { id: 66, name: 'Butter Toast 250 gm', price: 120, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Butter-Toast/400/300' },
  { id: 67, name: 'Ghee Toast 250 gm', price: 120, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Ghee-Toast/400/300' },
  { id: 68, name: 'Baby Toast 130 gm', price: 35, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Baby-Toast/400/300' },
  { id: 69, name: 'Bobo Sweet Toast 20gm', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Bobo-Toast/400/300' },
  { id: 70, name: 'Delight Toast 200gm', price: 50, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Delight-Toast-200/400/300' },
  { id: 71, name: 'Delight Toast 150gm', price: 40, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Delight-Toast-150/400/300' },
  { id: 72, name: 'Le’eten Special Toast 200gm', price: 50, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Leeten-Toast/400/300' },
  { id: 73, name: 'Dry Cake 100gm', price: 60, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Dry-Cake-100/400/300' },
  { id: 74, name: 'Dry Cake 300gm', price: 150, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Dry-Cake-300/400/300' },
  { id: 75, name: 'Nimki Cookies Biscuits 200gm', price: 50, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Nimki-Cookies/400/300' },
  { id: 76, name: 'Horlicks Cookies Biscuits 200gm', price: 50, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Horlicks-Cookies/400/300' },
  { id: 77, name: 'Le’eten Coconut Biscuits 80gm', price: 20, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Leeten-Coconut/400/300' },
  { id: 78, name: 'Coconut Cookies Biscuits 270gm', price: 60, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Coconut-Cookies-270/400/300' },
  { id: 79, name: 'Delight Coconut Cookies Biscuits 20gm', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Delight-Coconut/400/300' },
  { id: 80, name: 'Le’eten Salted Cookies Biscuits 50/30gm', price: 10, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Leeten-Salted/400/300' },
  { id: 81, name: 'Milk Salt Cookies 300gm', price: 250, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Milk-Salt/400/300' },
  { id: 82, name: 'Butter Salt Cookies Biscuits 300gm', price: 250, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Butter-Salt/400/300' },
  { id: 83, name: 'Tea Coffee Cookies Biscuits', price: 195, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Tea-Coffee/400/300' },
  { id: 84, name: 'Chocolate Chips Cookies Biscuits', price: 250, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Choco-Chips/400/300' },
  { id: 85, name: 'Salted Cookies Biscuits 30 gm', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Salted-Cookies-30/400/300' },
  { id: 86, name: 'Lexus Biscuits 150gm', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Lexus-Biscuits/400/300' },
  { id: 87, name: 'Energy Biscuits', price: 10, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Energy-Biscuits/400/300' },
  { id: 88, name: 'Props Biscuits 16gm', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Props-Biscuits/400/300' },
  { id: 89, name: 'Anbar Lachcha Semai 180gm', price: 50, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Anbar-Lachcha/400/300' },
  { id: 90, name: 'Noodles (Anbar)', price: 20, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Noodles-Anbar/400/300' },
  { id: 91, name: 'Bobo Cup Cake Milk 12gm', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Bobo-Cup-Milk/400/300' },
  { id: 92, name: 'Bobo Cup Cake Vanilla 12gm', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Bobo-Cup-Vanilla/400/300' },
  { id: 93, name: 'Bobo Wafer 15gm Stick Jar', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Bobo-Wafer-Stick/400/300' },
  { id: 94, name: 'Bobo Wafer 15gm Milk Chain', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Bobo-Wafer-Milk/400/300' },
  { id: 95, name: 'Bobo Wafer 15gm Strawberry Chain', price: 5, stock: 50, category: 'Snacks', subCategory: 'Bakery', imageUrl: 'https://picsum.photos/seed/Bobo-Wafer-Strawberry/400/300' },
  
  // --- NEW CHOCOLATE ITEMS & SNACKS ---
  { id: 96, name: 'Dairy Milk Mousse (Big) 116gm', price: 400, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Mousse-Big/400/300' },
  { id: 97, name: 'Dairy Milk Chocolate (Big) 150gm', price: 400, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Chocolate-Big/400/300' },
  { id: 98, name: 'Dairy Milk Bubbly (Big) 120gm', price: 400, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Bubbly-Big/400/300' },
  { id: 99, name: 'Dairy Milk Oreo (Big) 130gm', price: 400, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Oreo-Big/400/300' },
  { id: 100, name: 'Dairy Milk Bubbly (Small) 50gm', price: 190, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Bubbly-Small/400/300' },
  { id: 101, name: 'Dairy Milk Chocolate (Small) 60gm', price: 190, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Chocolate-Small/400/300' },
  { id: 102, name: 'Dairy Milk Almond (Small) 58gm', price: 190, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Almond-Small/400/300' },
  { id: 103, name: 'Dairy Milk Crtspello (Small) 35gm', price: 100, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Crtspello-Small/400/300' },
  { id: 104, name: 'Dairy Milk Chocolate (Mini) 23gm', price: 100, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Chocolate-Mini/400/300' },
  { id: 105, name: 'Dairy Milk Silk Chocolate 144gm', price: 580, stock: 3, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Chocolate-144/400/300' },
  { id: 106, name: 'Dairy Milk Silk Fruit & Nut Chocolate 137gm', price: 580, stock: 3, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Fruit-Nut/400/300' },
  { id: 107, name: 'Dairy Milk Silk Bubbly 120gm', price: 400, stock: 1, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Bubbly-120/400/300' },
  { id: 108, name: 'Dairy Milk Silk Oreo 60gm', price: 230, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Oreo-60/400/300' },
  { id: 109, name: 'Dairy Milk Silk Oreo 58.5gm', price: 230, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Oreo-58-5/400/300' },
  { id: 110, name: 'Dairy Milk Silk Chocolate 58.2gm', price: 240, stock: 4, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Chocolate-58-2/400/300' },
  { id: 111, name: 'Dairy Milk Fruits & Nut 55gm', price: 190, stock: 1, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Fruits-Nut-55/400/300' },
  { id: 112, name: 'Mars Filled Chocolate 51gm', price: 120, stock: 9, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Mars-Filled-Chocolate/400/300' },
  { id: 113, name: 'Snickers 50gm', price: 110, stock: 21, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Snickers-50gm/400/300' },
  { id: 114, name: 'Dairy Milk Silk Mousse 48.5gm', price: 230, stock: 4, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Mousse/400/300' },
  { id: 115, name: 'Dairy Milk Silk Bubbly 46gm', price: 230, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Silk-Bubbly-46/400/300' },
  { id: 116, name: 'Dairy Milk Chocolate 46gm', price: 120, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Chocolate-46/400/300' },
  { id: 117, name: 'Dairy Milk Chocolate 21gm', price: 75, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Chocolate-21-A/400/300' },
  { id: 118, name: 'Dairy Milk Chocolate 21gm', price: 60, stock: 6, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Chocolate-21-B/400/300' },
  { id: 119, name: 'Dairy Milk Chocolate 11gm', price: 45, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Dairy-Milk-Chocolate-11/400/300' },
  { id: 120, name: 'Crispello Chocolate 13gm', price: 30, stock: 11, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Crispello-Chocolate-13/400/300' },
  { id: 121, name: 'KitKat 38.5gm', price: 80, stock: 9, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/KitKat-38-5/400/300' },
  { id: 122, name: 'KitKat 28.5gm', price: 60, stock: 30, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/KitKat-28-5/400/300' },
  { id: 123, name: 'KitKat 19gm (Per Pack 20)', price: 45, stock: 27, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/KitKat-19/400/300' },
  { id: 124, name: 'KitKat 11gm (Per Pack 10)', price: 30, stock: 46, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/KitKat-11/400/300' },
  { id: 125, name: 'Bounty Chaocolate Bar 57gm', price: 160, stock: 3, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Bounty-Chocolate-Bar/400/300' },
  { id: 126, name: 'Crispy & Creamy Chocolate 144gm', price: 475, stock: 2, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Crispy-Creamy-144/400/300' },
  { id: 127, name: 'Crispy & Creamy Chocolate 36gm', price: 195, stock: 4, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Crispy-Creamy-36/400/300' },
  { id: 128, name: 'Crispy & Creamy Chocolate 240gm', price: 775, stock: 4, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Crispy-Creamy-240/400/300' },
  { id: 129, name: 'Schoko Bons Crispy 22.4 gm', price: 120, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Schoko-Bons-Crispy/400/300' },
  { id: 130, name: 'Nutrilife Apple Juice 160gm', price: 45, stock: 6, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Apple-160/400/300' },
  { id: 131, name: 'Nutrilife Guava Juice 160gm', price: 45, stock: 3, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Guava-160/400/300' },
  { id: 132, name: 'Nutrilife Mango Juice 160gm', price: 45, stock: 38, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Mango-160/400/300' },
  { id: 133, name: 'Nutrilife Cranberry Juice 160gm', price: 60, stock: 50, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Cranberry-160/400/300' },
  { id: 134, name: 'Nutrilife Orange Juice 160gm', price: 45, stock: 27, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Orange-160/400/300' },
  { id: 135, name: 'Nutrilife Pomegranate Juice 160gm', price: 45, stock: 6, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Pomegranate-160/400/300' },
  { id: 136, name: 'Nutrilife Lemon Juice160gm (TAAQA)', price: 30, stock: 13, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Lemon-160/400/300' },
  { id: 137, name: 'Nutrilife Orange Juice 160gm (TAAQA)', price: 30, stock: 37, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Orange-160-T/400/300' },
  { id: 138, name: 'Nutrilife Apple Juice 160gm (TAAQA)', price: 30, stock: 32, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Apple-160-T/400/300' },
  { id: 139, name: 'Nutrilife Guava Juice 01 Ltr', price: 295, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Guava-1L/400/300' },
  { id: 140, name: 'Nutrilife Cranberry Juice 01 Ltr', price: 350, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Cranberry-1L/400/300' },
  { id: 141, name: 'Nutrilife Orange Juice 01 Ltr', price: 295, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Orange-1L/400/300' },
  { id: 142, name: 'Nutrilife Pomegranate Juice 01 Ltr', price: 295, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutrilife-Pomegranate-1L/400/300' },
  { id: 143, name: 'Birthday Cap (Normal Paper)', price: 30, stock: 10, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Birthday-Cap-Normal/400/300' },
  { id: 144, name: 'Birthday Cap (Silver Paper)', price: 100, stock: 9, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Birthday-Cap-Silver/400/300' },
  { id: 145, name: 'Birthday Cap (Jikjak Paper)', price: 70, stock: 9, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Birthday-Cap-Jikjak/400/300' },
  { id: 146, name: 'Festival Decoration (13pcs)', price: 200, stock: 8, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Festival-Decoration/400/300' },
  { id: 147, name: 'Foil Fringe Curtin', price: 100, stock: 10, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Foil-Fringe-Curtin/400/300' },
  { id: 148, name: 'Ribbon', price: 50, stock: 18, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Ribbon/400/300' },
  { id: 149, name: 'Balloons (100pcs RSTM)', price: 150, stock: 9, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Balloons-100-RSTM/400/300' },
  { id: 150, name: 'Balloons (100pcs Monty)', price: 300, stock: 9, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Balloons-100-Monty/400/300' },
  { id: 151, name: 'BK Birthday Balloon (20pcs)', price: 150, stock: 5, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/BK-Birthday-Balloon/400/300' },
  { id: 152, name: 'Party Poper (Big)', price: 150, stock: 10, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Party-Poper-Big/400/300' },
  { id: 153, name: 'Party Poper (Small)', price: 100, stock: 7, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Party-Poper-Small/400/300' },
  { id: 154, name: 'Party Spry', price: 60, stock: 16, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Party-Spry/400/300' },
  { id: 155, name: 'Kinder Joy 20gm', price: 100, stock: 38, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Kinder-Joy/400/300' },
  { id: 156, name: 'Mineral Water 400gm', price: 20, stock: 11, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Mineral-Water/400/300' },
  { id: 157, name: 'Nutella 350gm', price: 700, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutella-350/400/300' },
  { id: 158, name: 'Nutella 180gm', price: 480, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Nutella-180/400/300' },
  { id: 159, name: 'Chocos 250gm', price: 370, stock: 2, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Chocos-250/400/300' },
  { id: 160, name: 'Chocos 385gm', price: 470, stock: 3, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Chocos-385/400/300' },
  { id: 161, name: 'Multigrain Chocs', price: 170, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Multigrain-Chocs/400/300' },
  { id: 162, name: 'Corn Flakes 250gm', price: 260, stock: 1, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Corn-Flakes-250/400/300' },
  { id: 163, name: 'Corn Flakes 160gm', price: 150, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Corn-Flakes-160/400/300' },
  { id: 164, name: 'Chocos Moens Stars 127gm', price: 160, stock: 6, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Chocos-Moens-Stars/400/300' },
  { id: 165, name: 'Oats Rolled 400gm', price: 350, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Oats-Rolled-400/400/300' },
  { id: 166, name: 'Puffed Rice 500gm', price: 70, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Puffed-Rice/400/300' },
  { id: 167, name: 'Pop – Tastic Green', price: 320, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pop-Tastic-Green/400/300' },
  { id: 168, name: 'Pop – Tastic Red', price: 320, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pop-Tastic-Red/400/300' },
  { id: 169, name: 'Trio Oats Bar 200gm', price: 295, stock: 10, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Trio-Oats-Bar-200/400/300' },
  { id: 170, name: 'Trio Oats Bar 400gm', price: 550, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Trio-Oats-Bar-400/400/300' },
  { id: 171, name: 'Pringles Green (Big)', price: 350, stock: 8, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pringles-Green-Big/400/300' },
  { id: 172, name: 'Pringles Green (Big)', price: 330, stock: 4, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pringles-Green-Big-2/400/300' },
  { id: 173, name: 'Pringles Green (Small)', price: 150, stock: 5, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pringles-Green-Small/400/300' },
  { id: 174, name: 'Pringles Red (Big)', price: 350, stock: 5, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pringles-Red-Big/400/300' },
  { id: 175, name: 'Pringles Red (Big)', price: 331, stock: 1, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pringles-Red-Big-2/400/300' },
  { id: 176, name: 'Pringles Red (Small)', price: 150, stock: 8, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pringles-Red-Small/400/300' },
  { id: 177, name: 'Pringles Br-BQ', price: 350, stock: 0, category: 'Snacks', subCategory: 'Chocolate Items', imageUrl: 'https://picsum.photos/seed/Pringles-Br-BQ/400/300' },
];


export const MOCK_PURCHASE_ITEMS_SNACKS: PurchaseItem[] = [
  { id: 1, purchaseOrderNo: 'PO-SN-001', name: 'All-Purpose Flour', supplier: 'Bakery Supplies Inc.', quantity: 50, unit: 'kg', unitPrice: 1.20, purchaseDate: '2024-05-20', category: 'Snacks' },
  { id: 2, purchaseOrderNo: 'PO-SN-002', name: 'Salt', supplier: 'Fine Foods Co.', quantity: 10, unit: 'kg', unitPrice: 0.80, purchaseDate: '2024-05-18', category: 'Snacks' },
  { id: 3, purchaseOrderNo: 'PO-SN-001', name: 'Yeast', supplier: 'Bakery Supplies Inc.', quantity: 5, unit: 'kg', unitPrice: 4.50, purchaseDate: '2024-05-20', category: 'Snacks' },
  { id: 4, purchaseOrderNo: 'PO-SN-002', name: 'Vegetable Oil', supplier: 'Fine Foods Co.', quantity: 20, unit: 'liters', unitPrice: 2.10, purchaseDate: '2024-05-18', category: 'Snacks' },
  { id: 5, purchaseOrderNo: 'PO-SN-003', name: 'Testing Salt', supplier: 'Fine Foods Co.', quantity: 2, unit: 'kg', unitPrice: 3.00, purchaseDate: '2024-05-18', category: 'Snacks' },
];

export const MOCK_PURCHASE_ITEMS_SWEETS: PurchaseItem[] = [
    { id: 1, purchaseOrderNo: 'PO-SW-001', name: 'Granulated Sugar', supplier: 'Sweet Treats LLC', quantity: 100, unit: 'kg', unitPrice: 1.50, purchaseDate: '2024-05-21', category: 'Sweets' },
    { id: 2, purchaseOrderNo: 'PO-SW-002', name: 'Dark Chocolate Chips', supplier: 'ChocoWorld', quantity: 25, unit: 'kg', unitPrice: 8.00, purchaseDate: '2024-05-19', category: 'Sweets' },
    { id: 3, purchaseOrderNo: 'PO-SW-003', name: 'Honey', supplier: 'Local Bee Farms', quantity: 10, unit: 'liters', unitPrice: 12.00, purchaseDate: '2024-05-22', category: 'Sweets' },
    { id: 4, purchaseOrderNo: 'PO-SW-001', name: 'Unsalted Butter', supplier: 'Dairy Best', quantity: 30, unit: 'kg', unitPrice: 6.50, purchaseDate: '2024-05-21', category: 'Sweets' },
    { id: 5, purchaseOrderNo: 'PO-SW-002', name: 'Vanilla Extract', supplier: 'Sweet Treats LLC', quantity: 5, unit: 'liters', unitPrice: 25.00, purchaseDate: '2024-05-19', category: 'Sweets' },
];
