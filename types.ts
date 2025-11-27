
import React from 'react';

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: 'Snacks' | 'Sweets';
  subCategory: 'Snacks' | 'Bakery' | 'Pastry' | 'Celebration Cake' | 'Chocolate Items' | 'Others' | 'Traditional Sweets' | 'Doi' | 'Rasmalai' | 'Dudmalai' | 'Whole Sale Sweets';
  imageUrl: string;
}

export interface PurchaseItem {
  id: number;
  purchaseOrderNo: string;
  name: string;
  supplier: string;
  quantity: number;
  unit: string; // e.g., 'kg', 'liters', 'pcs'
  unitPrice: number;
  purchaseDate: string; // YYYY-MM-DD
  category: 'Snacks' | 'Sweets';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SavedSale {
  id: string;
  saleNumber: number;
  salesPoint: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  grandTotal: number;
}

export interface SavedReturn {
  id: string;
  returnNumber: number;
  salesPoint: string;
  date: string;
  items: CartItem[];
  totalRefund: number;
}

export interface SavedReceive {
  id: string;
  receiveNumber: number;
  salesPoint: string;
  date: string;
  items: CartItem[];
  totalReceivedValue: number;
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface User {
  username: string;
  role: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: Page[];
}


export type Page = 
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'productListSnacks'
  | 'productListSweets'
  | 'purchaseRowSnacks'
  | 'purchaseRowSweets'
  | 'salesSnacks'
  | 'salesSweets'
  | 'returnSnacks'
  | 'returnSweets'
  | 'receiveSnacks'
  | 'receiveSweets'
  | 'inventorySnacks'
  | 'inventorySweets'
  | 'salesSnacksDetails'
  | 'salesSweetsDetails'
  | 'returnSnacksDetails'
  | 'returnSweetsDetails'
  | 'receiveSnacksDetails'
  | 'receiveSweetsDetails'
  | 'backupSalesSnacks'
  | 'backupSalesSweets'
  | 'backupReturnSnacks'
  | 'backupReturnSweets'
  | 'backupReceiveSnacks'
  | 'backupReceiveSweets'
  | 'backupInventorySnacks'
  | 'backupInventorySweets'
  | 'googleSheetsExport'
  | 'categoryManagement'
  | 'dataManagement'
  | 'settings'
  | 'adminRoles';

export interface SidebarLink {
    id: Page;
    title: string;
    icon: React.ReactElement;
}

export interface SidebarCategory {
    category: string;
    icon?: React.ReactElement;
    links: SidebarLink[];
}

export interface ProductHandlers {
    onAddProduct: (productData: Omit<Product, 'id'>) => void;
    onUpdateProduct: (product: Product) => void;
    onDeleteProduct: (productId: number) => void;
}

export interface PurchaseItemHandlers {
    onAddItem: (itemData: Omit<PurchaseItem, 'id'>) => void;
    onUpdateItem: (item: PurchaseItem) => void;
    onDeleteItem: (itemId: number) => void;
}
