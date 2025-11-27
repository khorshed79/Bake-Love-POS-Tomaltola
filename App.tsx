
import React, { useState, useEffect, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Page, Product, PurchaseItem, SavedSale, SavedReturn, CartItem, Toast, Role, SavedReceive, User } from './types';
import ProductListSnacks from './pages/ProductListSnacks';
import ProductListSweets from './pages/ProductListSweets';
import PurchaseRowSnacks from './pages/PurchaseRowSnacks';
import PurchaseRowSweets from './pages/PurchaseRowSweets';
import SalesSnacks from './pages/SalesSnacks';
import SalesSweets from './pages/SalesSweets';
import ReceiveSnacks from './pages/ReceiveSnacks'; 
import ReceiveSweets from './pages/ReceiveSweets'; 
import ReturnSnacks from './pages/ReturnSnacks';
import ReturnSweets from './pages/ReturnSweets';
import InventorySnacks from './pages/InventorySnacks';
import InventorySweets from './pages/InventorySweets';
import SalesSnacksDetails from './pages/SalesSnacksDetails';
import SalesSweetsDetails from './pages/SalesSweetsDetails';
import ReturnSnacksDetails from './pages/ReturnSnacksDetails';
import ReturnSweetsDetails from './pages/ReturnSweetsDetails';
import ReceiveSnacksDetails from './pages/ReceiveSnacksDetails'; 
import ReceiveSweetsDetails from './pages/ReceiveSweetsDetails'; 
import BackupDataPage from './components/BackupDataPage'; // New Import
import CategoryManagement from './pages/CategoryManagement';
import DataManagement from './pages/DataManagement';
import Settings from './pages/Settings';
import AdminRoles from './pages/AdminRoles';
import { MOCK_PRODUCTS, MOCK_PURCHASE_ITEMS_SNACKS, MOCK_PURCHASE_ITEMS_SWEETS, SIDEBAR_LINKS } from './constants';
import ToastContainer from './components/ToastContainer';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

const ThemeToggler: React.FC<{ theme: string; toggleTheme: () => void }> = ({ theme, toggleTheme }) => (
    <button
        onClick={toggleTheme}
        className="flex items-center justify-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 text-gray-600 dark:text-gray-300 hover:bg-pink-100 dark:hover:bg-gray-700 hover:text-pink-700 dark:hover:text-white"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
        {theme === 'light' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
        ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        )}
        <span className="ml-2">
            {theme === 'light' ? 'Dark' : 'Light'} Mode
        </span>
    </button>
);


const GoogleSheetsExportPage: React.FC<{ addToast: (message: string, type?: 'success' | 'error' | 'info') => void }> = ({ addToast }) => {
    const [url, setUrl] = useState(localStorage.getItem('googleSheetsUrl') || '');
    const [generatedCode, setGeneratedCode] = useState('');
    const [isTesting, setIsTesting] = useState(false);
    const [testResult, setTestResult] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const appsScriptCode = `
function createJsonResponse(data) {
  var jsonString = JSON.stringify(data);
  var output = ContentService.createTextOutput(jsonString).setMimeType(ContentService.MimeType.JSON);
  output.addHeader('Access-Control-Allow-Origin', '*');
  output.addHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  output.addHeader('Access-Control-Allow-Headers', 'Content-Type');
  return output;
}
function hashPassword(password) {
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, password, Utilities.Charset.UTF_8);
  return Utilities.base64Encode(digest);
}
function doPost(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return createJsonResponse({ status: 'error', message: 'Server busy.' });
  try {
    if (!e || !e.postData || !e.postData.contents) return createJsonResponse({ status: 'error', message: 'No data.' });
    var data = JSON.parse(e.postData.contents);
    
    if (data.command === 'registerUser') return registerUser(data.username, data.password);
    if (data.command === 'verifyLogin') return verifyLogin(data.username, data.password);
    if (data.type === 'test') return createJsonResponse({ status: 'success', message: 'Connected!' });
    
    // CRUD Actions
    if (data.action === 'read') return handleRead(data);
    if (data.action === 'update') return handleUpdate(data);
    if (data.action === 'delete') return handleDelete(data);
    
    // Default: Save new record
    return handleDataSave(data);
  } catch (err) { return createJsonResponse({ status: 'error', message: err.message }); }
  finally { lock.releaseLock(); }
}

function handleRead(data) {
  var sheet = getOrCreateSheet(getOrCreateSpreadsheet('Bake Love POS Data'), data.sheetName);
  var rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return createJsonResponse({ status: 'success', data: [] });
  var headers = rows[0];
  var result = [];
  for (var i = 1; i < rows.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) obj[headers[j]] = rows[i][j];
    result.push(obj);
  }
  return createJsonResponse({ status: 'success', data: result });
}

function handleUpdate(data) {
  var sheet = getOrCreateSheet(getOrCreateSpreadsheet('Bake Love POS Data'), data.sheetName);
  var rows = sheet.getDataRange().getValues();
  var headers = rows[0];
  var serialColIndex = headers.indexOf('Serial');
  if (serialColIndex === -1) return createJsonResponse({ status: 'error', message: 'Serial column not found' });
  
  var rowIndex = -1;
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][serialColIndex]) === String(data.serial)) { rowIndex = i + 1; break; }
  }
  
  if (rowIndex === -1) return createJsonResponse({ status: 'error', message: 'Record not found' });
  
  var updateData = data.data;
  var rowValues = [];
  for (var j = 0; j < headers.length; j++) {
    var header = headers[j];
    // Prefer new data, fallback to existing
    rowValues.push(updateData[header] !== undefined ? updateData[header] : rows[rowIndex-1][j]);
  }
  sheet.getRange(rowIndex, 1, 1, headers.length).setValues([rowValues]);
  return createJsonResponse({ status: 'success', message: 'Updated' });
}

function handleDelete(data) {
  var sheet = getOrCreateSheet(getOrCreateSpreadsheet('Bake Love POS Data'), data.sheetName);
  var rows = sheet.getDataRange().getValues();
  var serialColIndex = rows[0].indexOf('Serial');
  if (serialColIndex === -1) return createJsonResponse({ status: 'error', message: 'Serial column not found' });
  
  var rowIndex = -1;
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][serialColIndex]) === String(data.serial)) { rowIndex = i + 1; break; }
  }
  
  if (rowIndex === -1) return createJsonResponse({ status: 'error', message: 'Record not found' });
  
  sheet.deleteRow(rowIndex);
  
  // Re-serialize
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
      var serials = [];
      for(var k=1; k < lastRow; k++) serials.push([k]);
      sheet.getRange(2, serialColIndex + 1, serials.length, 1).setValues(serials);
  }
  
  return createJsonResponse({ status: 'success', message: 'Deleted and Re-serialized' });
}

function registerUser(username, password) {
  var sheet = getOrCreateSheet(getOrCreateSpreadsheet('Bake Love POS User Accounts'), 'Users'); 
  ensureHeader(sheet, ['Timestamp', 'Username', 'HashedPassword', 'Role']);
  var users = sheet.getDataRange().getValues();
  for(var i=1; i<users.length; i++) if(users[i][1] === username) return createJsonResponse({ status: 'error', message: 'Username exists.' });
  sheet.appendRow([new Date(), username, hashPassword(password), 'user']);
  return createJsonResponse({ status: 'success', message: 'Registered.' });
}
function verifyLogin(username, password) {
  var sheet = getOrCreateSheet(getOrCreateSpreadsheet('Bake Love POS User Accounts'), 'Users'); 
  var users = sheet.getDataRange().getValues();
  var hp = hashPassword(password);
  for(var i=1; i<users.length; i++) {
      if(users[i][1] === username && users[i][2] === hp) return createJsonResponse({ status: 'success', user: { username: username, role: users[i][3] } });
  }
  return createJsonResponse({ status: 'error', message: 'Invalid credentials.' });
}
function handleDataSave(data) {
  var sheetName = data.type === 'inventory' ? 'Inventories-' + data.category : (data.type.charAt(0).toUpperCase() + data.type.slice(1)) + 's-' + data.category;
  var sheet = getOrCreateSheet(getOrCreateSpreadsheet('Bake Love POS Data'), sheetName);
  var headers = [];
  if (data.type === 'sale') headers = ['Serial', 'Sale ID', 'Date', 'Sales Point', 'Product Name', 'Quantity', 'Unit Price', 'Item Total', 'Sale Subtotal', 'Sale Discount', 'Sale Grand Total'];
  else if (data.type === 'return') headers = ['Serial', 'Return ID', 'Date', 'Sales Point', 'Product Name', 'Quantity', 'Unit Price', 'Item Total', 'Total Refund'];
  else if (data.type === 'receive') headers = ['Serial', 'Receive ID', 'Date', 'Receive Point', 'Product Name', 'Quantity', 'Unit Price', 'Item Total', 'Total Received Value'];
  else if (data.type === 'inventory') headers = ['Serial', 'Export Date', 'Filter Start Date', 'Filter End Date', 'Product ID', 'Product Name', 'Category', 'Sold Qty', 'Sold Value', 'Returned Qty', 'Returned Value', 'Net Qty', 'Net Value', 'Balance Qty', 'Balance Value'];
  ensureHeader(sheet, headers);
  
  var lastSerial = 0;
  if (sheet.getLastRow() > 1) {
     lastSerial = sheet.getLastRow() - 1; // Simple serial based on row count
  }
  var rows = data.items.map(function(item, i) {
      var sn = lastSerial + 1 + i; // Sequential serial
      if (data.type === 'inventory') return [sn, new Date().toISOString().split('T')[0], i===0?data.startDate:'', i===0?data.endDate:'', item.productId, item.productName, item.subCategory, item.soldQty, item.soldValue, item.returnedQty, item.returnedValue, item.netQty, item.netValue, item.balanceQty, item.balanceValue];
      var p = item.product || {}, q = item.quantity || 0, pr = p.price || 0, it = pr * q;
      if (data.type === 'sale') return [sn, data.saleNumber, data.date, data.salesPoint, p.name, q, pr, it, i===0?data.subtotal:'', i===0?data.discount:'', i===0?data.grandTotal:''];
      if (data.type === 'return') return [sn, data.returnNumber, data.date, data.salesPoint, p.name, q, pr, it, i===0?data.totalRefund:''];
      return [sn, data.receiveNumber, data.date, data.salesPoint, p.name, q, pr, it, i===0?data.totalReceivedValue:''];
  });
  sheet.insertRowsAfter(sheet.getLastRow(), rows.length);
  sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
  return createJsonResponse({ status: 'success', message: 'Saved to ' + sheetName });
}
function getOrCreateSpreadsheet(name) {
  var files = DriveApp.getFilesByName(name);
  if (files.hasNext()) return SpreadsheetApp.openById(files.next().getId());
  return SpreadsheetApp.create(name);
}
function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  return sheet ? sheet : ss.insertSheet(name);
}
function ensureHeader(sheet, headers) {
  if (sheet.getLastRow() < 1) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
}
`.trim();

    const handleSaveUrl = () => {
        localStorage.setItem('googleSheetsUrl', url);
        addToast('Webhook URL saved successfully!');
    };

    const handleShowAndCopyCode = () => {
        setGeneratedCode(appsScriptCode);
        navigator.clipboard.writeText(appsScriptCode);
        addToast('Apps Script code copied to clipboard!');
    };
    
    const handleTestConnection = async () => {
        if (!url) {
            addToast('Please save a Web App URL first.', 'error');
            return;
        }
        setIsTesting(true);
        setTestResult(null);
        try {
            const response = await fetch(url, {
                method: 'POST',
                body: JSON.stringify({ type: 'test' }),
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                mode: 'cors'
            });
            if (!response.ok) throw new Error(response.statusText);
            const result = await response.json();
            if (result.status === 'success') setTestResult({ type: 'success', message: result.message });
            else throw new Error(result.message);
        } catch (error: any) {
            setTestResult({ type: 'error', message: error.message });
        } finally {
            setIsTesting(false);
        }
    };
    
    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <header>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Google Sheets Export Setup</h2>
            </header>
            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Step 1: Get Script</h3>
                <button onClick={handleShowAndCopyCode} className="bg-pink-600 text-white px-4 py-2 rounded-md shadow hover:bg-pink-700">Show & Copy Script</button>
                {generatedCode && <textarea readOnly value={generatedCode} className="w-full h-48 p-2 border rounded-md font-mono text-xs" />}
            </div>
            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Step 2: Connect</h3>
                <div className="flex gap-2">
                    <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Paste Web app URL" className="flex-grow p-2 border rounded-md" />
                    <button onClick={handleSaveUrl} className="bg-green-600 text-white px-4 py-2 rounded-md shadow hover:bg-green-700">Save URL</button>
                    <button onClick={handleTestConnection} disabled={isTesting} className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 disabled:bg-blue-300">Test</button>
                </div>
                {testResult && <div className={`mt-2 p-3 rounded-md text-sm ${testResult.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{testResult.message}</div>}
            </div>
        </div>
    );
};


const App: React.FC = () => {
  // ... (Existing state and hooks)
  const [activePage, setActivePage] = useState<Page>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [purchaseSnacks, setPurchaseSnacks] = useState<PurchaseItem[]>(MOCK_PURCHASE_ITEMS_SNACKS);
  const [purchaseSweets, setPurchaseSweets] = useState<PurchaseItem[]>(MOCK_PURCHASE_ITEMS_SWEETS);
  const [savedSalesSnacks, setSavedSalesSnacks] = useState<SavedSale[]>([]);
  const [savedSalesSweets, setSavedSalesSweets] = useState<SavedSale[]>([]);
  const [savedReturnsSnacks, setSavedReturnsSnacks] = useState<SavedReturn[]>([]);
  const [savedReturnsSweets, setSavedReturnsSweets] = useState<SavedReturn[]>([]);
  const [savedReceivedSnacks, setSavedReceivedSnacks] = useState<SavedReceive[]>([]);
  const [savedReceivedSweets, setSavedReceivedSweets] = useState<SavedReceive[]>([]);
  const [salesPoints, setSalesPoints] = useState<string[]>(['Bake Love Showroom']);
  const [snackCategories, setSnackCategories] = useState<string[]>(['Snacks', 'Bakery', 'Pastry', 'Celebration Cake', 'Chocolate Items', 'Others']);
  const [sweetCategories, setSweetCategories] = useState<string[]>(['Traditional Sweets', 'Doi', 'Rasmalai', 'Dudmalai', 'Whole Sale Sweets', 'Pastry', 'Bakery', 'Celebration Cake', 'Chocolate Items', 'Others']);
  const [appLogo, setAppLogo] = useState<string | null>(null);
  const [snacksDiscountSettings, setSnacksDiscountSettings] = useState<{ discount: number; includedProductIds: number[] }>({ discount: 0, includedProductIds: [] });
  const [sweetsDiscountSettings, setSweetsDiscountSettings] = useState<{ discount: number; includedProductIds: number[] }>({ discount: 0, includedProductIds: [] });
  const [roles, setRoles] = useState<Role[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToasts(prevToasts => [...prevToasts, { id, message, type }]);
    setTimeout(() => removeToast(id), 5000);
  };
  const removeToast = (id: number) => setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);
  const toggleTheme = () => setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');

  useEffect(() => {
    try {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) { setCurrentUser(JSON.parse(storedUser)); setIsAuthenticated(true); setActivePage('dashboard'); }
        else setActivePage('login');
    } catch (e) { setIsAuthenticated(false); setCurrentUser(null); setActivePage('login'); }

    try { setProducts(JSON.parse(localStorage.getItem('products') || 'null') || MOCK_PRODUCTS); } catch (e) { setProducts(MOCK_PRODUCTS); }
    try { const sp = JSON.parse(localStorage.getItem('salesPoints') || 'null'); if (Array.isArray(sp)) setSalesPoints(sp); } catch(e) {}
    try { const sc = JSON.parse(localStorage.getItem('snackCategories') || 'null'); if (Array.isArray(sc)) setSnackCategories(sc); } catch(e) {}
    try { const swc = JSON.parse(localStorage.getItem('sweetCategories') || 'null'); if (Array.isArray(swc)) setSweetCategories(swc); } catch(e) {}
    try { const logo = localStorage.getItem('appLogo'); if (logo) setAppLogo(logo); } catch(e) {}
    try { setSnacksDiscountSettings(JSON.parse(localStorage.getItem('snacksDiscountSettings') || '{"discount":0,"includedProductIds":[]}')); } catch(e) {}
    try { setSweetsDiscountSettings(JSON.parse(localStorage.getItem('sweetsDiscountSettings') || '{"discount":0,"includedProductIds":[]}')); } catch(e) {}
    
    try {
        const storedRoles = localStorage.getItem('roles');
        const allPageIds = SIDEBAR_LINKS.flatMap(c => c.links.map(l => l.id as Page)).filter(id => id !== 'login' && id !== 'signup');
        if (!allPageIds.includes('dashboard')) allPageIds.push('dashboard');
        const defaultAdminRole: Role = { id: 'admin', name: 'Admin', permissions: [...new Set(allPageIds)] as Page[] };
        if (storedRoles) {
            const parsedRoles: Role[] = JSON.parse(storedRoles);
            const adminRoleIndex = parsedRoles.findIndex(r => r.id === 'admin');
            if (adminRoleIndex > -1) parsedRoles[adminRoleIndex].permissions = [...new Set(allPageIds)] as Page[];
            else parsedRoles.unshift(defaultAdminRole);
            setRoles(parsedRoles);
        } else setRoles([defaultAdminRole]);
    } catch(e) { setRoles([{ id: 'admin', name: 'Admin', permissions: [] }]); }

    const loadData = (key: string, setter: React.Dispatch<React.SetStateAction<any[]>>) => {
      try {
        const storedData = localStorage.getItem(key);
        if (storedData) {
          let parsedData = JSON.parse(storedData);
          if (Array.isArray(parsedData)) setter(parsedData);
        }
      } catch (e) {}
    };
    loadData('savedSalesSnacks', setSavedSalesSnacks);
    loadData('savedSalesSweets', setSavedSalesSweets);
    loadData('savedReturnsSnacks', setSavedReturnsSnacks);
    loadData('savedReturnsSweets', setSavedReturnsSweets);
    loadData('savedReceivedSnacks', setSavedReceivedSnacks);
    loadData('savedReceivedSweets', setSavedReceivedSweets);
    setIsDataLoaded(true);
  }, []);

  useEffect(() => {
    if (!isDataLoaded) return;
    try {
        localStorage.setItem('products', JSON.stringify(products));
        localStorage.setItem('savedSalesSnacks', JSON.stringify(savedSalesSnacks));
        localStorage.setItem('savedSalesSweets', JSON.stringify(savedSalesSweets));
        localStorage.setItem('savedReturnsSnacks', JSON.stringify(savedReturnsSnacks));
        localStorage.setItem('savedReturnsSweets', JSON.stringify(savedReturnsSweets));
        localStorage.setItem('savedReceivedSnacks', JSON.stringify(savedReceivedSnacks));
        localStorage.setItem('savedReceivedSweets', JSON.stringify(savedReceivedSweets));
        localStorage.setItem('salesPoints', JSON.stringify(salesPoints));
        localStorage.setItem('snackCategories', JSON.stringify(snackCategories));
        localStorage.setItem('sweetCategories', JSON.stringify(sweetCategories));
        localStorage.setItem('appLogo', appLogo || '');
        localStorage.setItem('snacksDiscountSettings', JSON.stringify(snacksDiscountSettings));
        localStorage.setItem('sweetsDiscountSettings', JSON.stringify(sweetsDiscountSettings));
        localStorage.setItem('roles', JSON.stringify(roles));
        if (currentUser) localStorage.setItem('currentUser', JSON.stringify(currentUser));
        else localStorage.removeItem('currentUser');
    } catch (e) {}
  }, [products, savedSalesSnacks, savedSalesSweets, savedReturnsSnacks, savedReturnsSweets, savedReceivedSnacks, savedReceivedSweets, salesPoints, snackCategories, sweetCategories, appLogo, snacksDiscountSettings, sweetsDiscountSettings, roles, currentUser, isDataLoaded]);

  const sendToGoogleSheets = async (data: any) => {
    const url = localStorage.getItem('googleSheetsUrl');
    if (!url) return false;
    try {
      const response = await fetch(url, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, mode: 'cors' });
      if (!response.ok) throw new Error(`Server responded with status ${response.status}`);
      const result = await response.json();
      if (result.status !== 'success') throw new Error(result.message);
      addToast(`Data sent to Google Sheets: ${result.message}`, 'info');
      return true;
    } catch (error: any) { return false; }
  };

  const handleLogin = async (username: string, password: string) => {
    const url = localStorage.getItem('googleSheetsUrl');
    if (!url) { addToast("Google Sheets URL missing.", "error"); return false; }
    try {
        const response = await fetch(url, { method: 'POST', body: JSON.stringify({ command: 'verifyLogin', username, password }), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, mode: 'cors' });
        if (!response.ok) throw new Error('Network error');
        const result = await response.json();
        if (result.status === 'success' && result.user) {
            setCurrentUser(result.user); setIsAuthenticated(true); setActivePage('dashboard'); addToast(`Welcome, ${result.user.username}.`, 'success'); return true;
        } else { addToast(result.message || 'Login failed.', 'error'); return false; }
    } catch (error: any) { addToast(`Login failed: ${error.message}`, 'error'); return false; }
  };

  const handleSignup = async (username: string, password: string) => {
    const url = localStorage.getItem('googleSheetsUrl');
    if (!url) { addToast("Google Sheets URL missing.", "error"); return false; }
    try {
        const response = await fetch(url, { method: 'POST', body: JSON.stringify({ command: 'registerUser', username, password }), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, mode: 'cors' });
        if (!response.ok) throw new Error('Network error');
        const result = await response.json();
        if (result.status === 'success') { addToast('Registered! Please log in.', 'success'); setActivePage('login'); return true; } 
        else { addToast(result.message || 'Failed.', 'error'); return false; }
    } catch (error: any) { addToast(`Error: ${error.message}`, 'error'); return false; }
  };

  const handleDemoLogin = () => { setCurrentUser({ username: 'demo', role: 'admin' }); setIsAuthenticated(true); setActivePage('dashboard'); addToast('Demo Login successful!', 'info'); };
  const handleLogout = () => { setIsAuthenticated(false); setCurrentUser(null); localStorage.removeItem('currentUser'); setActivePage('login'); addToast('Logged out.', 'info'); };

  // ... (Product, Purchase, Sale, Return, Receive Handlers remain unchanged)
  const handleAddProduct = (productData: Omit<Product, 'id'>) => {
    setProducts(prev => { const maxId = prev.reduce((max, p) => Math.max(p.id, max), 0); return [...prev, { ...productData, id: maxId + 1 }]; }); addToast('Product added!');
  };
  const handleAddBulkProducts = (productsData: Omit<Product, 'id'>[]) => {
      setProducts(prev => { let maxId = prev.reduce((max, p) => Math.max(p.id, max), 0); return [...prev, ...productsData.map(p => ({ ...p, id: ++maxId }))]; }); addToast(`${productsData.length} products added!`, 'success');
  };
  const handleUpdateProduct = (updatedProduct: Product) => { setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p)); addToast('Product updated!'); };
  const handleDeleteProduct = (productId: number) => { setProducts(prev => prev.filter(p => p.id !== productId)); addToast('Product deleted!', 'info'); };

  const handleAddPurchaseItem = (itemData: Omit<PurchaseItem, 'id'>) => {
      const setter = itemData.category === 'Snacks' ? setPurchaseSnacks : setPurchaseSweets;
      setter(prev => { const maxId = prev.reduce((max, i) => Math.max(i.id, max), 0); return [...prev, { ...itemData, id: maxId + 1 }]; }); addToast('Purchase item added.');
  };
  const handleUpdatePurchaseItem = (updatedItem: PurchaseItem) => {
      const setter = updatedItem.category === 'Snacks' ? setPurchaseSnacks : setPurchaseSweets;
      setter(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i)); addToast('Purchase item updated.');
  };
  const handleDeletePurchaseItem = (itemId: number, category: 'Snacks' | 'Sweets') => {
      const setter = category === 'Snacks' ? setPurchaseSnacks : setPurchaseSweets;
      setter(prev => prev.filter(i => i.id !== itemId)); addToast('Purchase item deleted.', 'info');
  };

  const handleSaveSale = (saleData: Omit<SavedSale, 'id' | 'saleNumber'>, category: 'Snacks' | 'Sweets') => {
    if (saleData.items.length === 0) { addToast("Cannot save empty sale.", "error"); return false; }
    const setter = category === 'Snacks' ? setSavedSalesSnacks : setSavedSalesSweets;
    const currentSales = category === 'Snacks' ? savedSalesSnacks : savedSalesSweets;
    const maxSaleNumber = currentSales.reduce((max, s) => Math.max(s.saleNumber || 0, max), 0);
    const newSale: SavedSale = { ...saleData, id: `${category.toLowerCase()}-${Date.now()}`, saleNumber: maxSaleNumber + 1 };
    const updatedProducts = [...products];
    newSale.items.forEach(item => { const idx = updatedProducts.findIndex(p => p.id === item.product.id); if (idx > -1) updatedProducts[idx] = { ...updatedProducts[idx], stock: updatedProducts[idx].stock + item.quantity }; }); 
    setProducts(updatedProducts); setter(prev => [newSale, ...prev]); addToast('Sale saved!'); sendToGoogleSheets({ type: 'sale', category: category, ...newSale }); return true;
  };
  
  const handleSaveReturn = (returnData: Omit<SavedReturn, 'id' | 'returnNumber'>, category: 'Snacks' | 'Sweets') => {
    if (returnData.items.length === 0) { addToast("Cannot save empty return.", "error"); return false; }
    for (const item of returnData.items) { const p = products.find(p => p.id === item.product.id); if (!p || p.stock < item.quantity) { addToast(`Not enough stock for ${item.product.name}.`, 'error'); return false; } }
    const setter = category === 'Snacks' ? setSavedReturnsSnacks : setSavedReturnsSweets;
    const currentReturns = category === 'Snacks' ? savedReturnsSnacks : savedReturnsSweets;
    const maxReturnNumber = currentReturns.reduce((max, r) => Math.max(r.returnNumber || 0, max), 0);
    const newReturn: SavedReturn = { ...returnData, id: `${category.toLowerCase()}-return-${Date.now()}`, returnNumber: maxReturnNumber + 1 };
    const updatedProducts = [...products];
    newReturn.items.forEach(item => { const idx = updatedProducts.findIndex(p => p.id === item.product.id); if (idx > -1) updatedProducts[idx] = { ...updatedProducts[idx], stock: updatedProducts[idx].stock - item.quantity }; }); 
    setProducts(updatedProducts); setter(prev => [newReturn, ...prev]); addToast('Return processed!'); sendToGoogleSheets({ type: 'return', category: category, ...newReturn }); return true;
  };
  
  const handleSaveReceive = (receiveData: Omit<SavedReceive, 'id' | 'receiveNumber'>, category: 'Snacks' | 'Sweets') => {
    if (receiveData.items.length === 0) { addToast("Empty receive.", "error"); return false; }
    const setter = category === 'Snacks' ? setSavedReceivedSnacks : setSavedReceivedSweets;
    const currentReceives = category === 'Snacks' ? savedReceivedSnacks : savedReceivedSweets;
    const maxReceiveNumber = currentReceives.reduce((max, r) => Math.max(r.receiveNumber || 0, max), 0);
    const newReceive: SavedReceive = { ...receiveData, id: `${category.toLowerCase()}-receive-${Date.now()}`, receiveNumber: maxReceiveNumber + 1 };
    const updatedProducts = [...products];
    newReceive.items.forEach(item => { const idx = updatedProducts.findIndex(p => p.id === item.product.id); if (idx > -1) updatedProducts[idx] = { ...updatedProducts[idx], stock: updatedProducts[idx].stock + item.quantity }; });
    setProducts(updatedProducts); setter(prev => [newReceive, ...prev]); addToast('Received!'); sendToGoogleSheets({ type: 'receive', category: category, ...newReceive }); return true;
  };

  const handleUpdateTransactionItem = (id: string, productId: number, updates: any, type: 'sale'|'return'|'receive', category: 'Snacks'|'Sweets') => {
    const setters = { sale: category === 'Snacks' ? setSavedSalesSnacks : setSavedSalesSweets, return: category === 'Snacks' ? setSavedReturnsSnacks : setSavedReturnsSweets, receive: category === 'Snacks' ? setSavedReceivedSnacks : setSavedReceivedSweets };
    const setter = setters[type];
    setter(prev => {
        const idx = prev.findIndex(t => t.id === id); if (idx === -1) return prev;
        const updatedTx = { ...prev[idx] }; const itemIdx = updatedTx.items.findIndex(i => i.product.id === productId); if (itemIdx === -1) return prev;
        const originalItem = updatedTx.items[itemIdx]; const updatedItem = { ...originalItem };
        if (updates.quantity !== undefined) {
            const qtyChange = updates.quantity - originalItem.quantity;
            if (type === 'return' && qtyChange > 0) { const p = products.find(p => p.id === productId); if (p && p.stock < qtyChange) { addToast('Insufficient stock.', 'error'); return prev; } }
            let stockAdj = type === 'sale' ? qtyChange : (type === 'return' ? -qtyChange : qtyChange);
            updatedItem.quantity = updates.quantity;
            if (stockAdj !== 0) setProducts(curr => { const c = [...curr]; const pIdx = c.findIndex(p => p.id === productId); if (pIdx > -1) c[pIdx] = { ...c[pIdx], stock: c[pIdx].stock + stockAdj }; return c; });
        }
        updatedTx.items = [...updatedTx.items]; updatedTx.items[itemIdx] = updatedItem;
        if (updates.date) updatedTx.date = updates.date; if (updates.salesPoint) updatedTx.salesPoint = updates.salesPoint;
        if (type === 'sale') { updatedTx.subtotal = updatedTx.items.reduce((s, i) => s + i.product.price * i.quantity, 0); updatedTx.grandTotal = updatedTx.subtotal - updatedTx.discount; }
        else if (type === 'return') updatedTx.totalRefund = updatedTx.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
        else updatedTx.totalReceivedValue = updatedTx.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
        const next = [...prev]; next[idx] = updatedTx; addToast('Updated!'); return next;
    });
  };

  const handleDeleteTransactionItem = (id: string, productId: number, type: 'sale'|'return'|'receive', category: 'Snacks'|'Sweets') => {
      const setters = { sale: category === 'Snacks' ? setSavedSalesSnacks : setSavedSalesSweets, return: category === 'Snacks' ? setSavedReturnsSnacks : setSavedReturnsSweets, receive: category === 'Snacks' ? setSavedReceivedSnacks : setSavedReceivedSweets };
      const setter = setters[type];
      setter(prev => {
          const idx = prev.findIndex(t => t.id === id); if (idx === -1) return prev;
          const tx = prev[idx]; const item = tx.items.find(i => i.product.id === productId); if (!item) return prev;
          let stockAdj = type === 'sale' ? -item.quantity : (type === 'return' ? item.quantity : -item.quantity);
          if (stockAdj < 0) { const p = products.find(p => p.id === productId); if (!p || p.stock < Math.abs(stockAdj)) { addToast('Insufficient stock to reverse.', 'error'); return prev; } }
          setProducts(curr => { const c = [...curr]; const pIdx = c.findIndex(p => p.id === productId); if (pIdx > -1) c[pIdx] = { ...c[pIdx], stock: c[pIdx].stock + stockAdj }; return c; });
          const newItems = tx.items.filter(i => i.product.id !== productId);
          if (newItems.length === 0) { addToast('Transaction deleted.', 'info'); return prev.filter(t => t.id !== id); }
          const updatedTx = { ...tx, items: newItems };
          if (type === 'sale') { updatedTx.subtotal = newItems.reduce((s, i) => s + i.product.price * i.quantity, 0); updatedTx.grandTotal = updatedTx.subtotal - updatedTx.discount; }
          else if (type === 'return') updatedTx.totalRefund = newItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
          else updatedTx.totalReceivedValue = newItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
          const next = [...prev]; next[idx] = updatedTx; addToast('Item deleted!'); return next;
      });
  };

  const handleAddSalesPoint = (point: string) => { if (!salesPoints.includes(point)) { setSalesPoints(p => [...p, point]); addToast('Sales point added!', 'success'); } };
  const handleAddCategory = (cat: 'Snacks'|'Sweets', newCat: string) => {
      const set = cat === 'Snacks' ? setSnackCategories : setSweetCategories;
      const list = cat === 'Snacks' ? snackCategories : sweetCategories;
      if (!list.includes(newCat)) { set(prev => [...prev, newCat]); addToast(`Category "${newCat}" added.`); }
  };
  const handleDeleteCategory = (cat: 'Snacks'|'Sweets', catToDelete: string) => {
      if (products.some(p => p.category === cat && p.subCategory === catToDelete)) { addToast("Category has products.", 'error'); return; }
      const set = cat === 'Snacks' ? setSnackCategories : setSweetCategories; set(prev => prev.filter(c => c !== catToDelete)); addToast('Deleted.', 'info');
  };
  const handleReorderCategories = (cat: 'Snacks'|'Sweets', reordered: string[]) => { (cat === 'Snacks' ? setSnackCategories : setSweetCategories)(reordered); };

  const handleExportData = () => {
      const data = { products, savedSalesSnacks, savedSalesSweets, savedReturnsSnacks, savedReturnsSweets, savedReceivedSnacks, savedReceivedSweets, salesPoints, snackCategories, sweetCategories, appLogo, snacksDiscountSettings, sweetsDiscountSettings, roles };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `backup-${new Date().toISOString().split('T')[0]}.json`; document.body.appendChild(link); link.click(); document.body.removeChild(link); addToast('Exported!', 'success');
  };
  const handleImportData = (json: string) => {
      try { const data = JSON.parse(json); if (!data.products) throw new Error('Invalid data');
      setProducts(data.products || []); setSavedSalesSnacks(data.savedSalesSnacks || []); setSavedSalesSweets(data.savedSalesSweets || []); setSavedReturnsSnacks(data.savedReturnsSnacks || []); setSavedReturnsSweets(data.savedReturnsSweets || []); setSavedReceivedSnacks(data.savedReceivedSnacks || []); setSavedReceivedSweets(data.savedReceivedSweets || []); setSalesPoints(data.salesPoints || []); setSnackCategories(data.snackCategories || []); setSweetCategories(data.sweetCategories || []); setAppLogo(data.appLogo); setSnacksDiscountSettings(data.snacksDiscountSettings); setSweetsDiscountSettings(data.sweetsDiscountSettings); setRoles(data.roles || []);
      addToast('Imported!', 'success'); } catch (e: any) { addToast(e.message, 'error'); }
  };
  const handleResetData = () => { localStorage.clear(); window.location.reload(); };
  
  const handleUpdateLogo = (logo: string | null) => setAppLogo(logo);
  const handleUpdateDiscountSettings = (sn: any, sw: any) => { setSnacksDiscountSettings(sn); setSweetsDiscountSettings(sw); };
  const handleAddRole = (name: string) => setRoles(prev => [...prev, { id: name.toLowerCase().replace(/\s/g, '-'), name, permissions: [] }]);
  const handleUpdateRole = (role: Role) => setRoles(prev => prev.map(r => r.id === role.id ? role : r));
  const handleDeleteRole = (id: string) => setRoles(prev => prev.filter(r => r.id !== id));

  const canAccessPage = (pageId: Page): boolean => {
    if (currentUser?.role === 'admin') return true;
    const r = roles.find(r => r.id === currentUser?.role); return r ? r.permissions.includes(pageId) : false;
  };

  const renderContent = () => {
    if (!isAuthenticated) {
        if (activePage === 'signup') return <SignupPage onSignup={handleSignup} onNavigateToLogin={() => setActivePage('login')} addToast={addToast} />;
        return <LoginPage onLogin={handleLogin} onNavigateToSignup={() => setActivePage('signup')} onDemoLogin={handleDemoLogin} addToast={addToast} />;
    }
    if (!canAccessPage(activePage)) { setActivePage('dashboard'); addToast("Access denied.", "error"); return <Dashboard products={products} sales={[...savedSalesSnacks, ...savedSalesSweets]} returns={[...savedReturnsSnacks, ...savedReturnsSweets]} />; }
    
    switch (activePage) {
      case 'dashboard': return <Dashboard products={products} sales={[...savedSalesSnacks, ...savedSalesSweets]} returns={[...savedReturnsSnacks, ...savedReturnsSweets]} />;
      case 'productListSnacks': return <ProductListSnacks products={products.filter(p => p.category === 'Snacks')} onAddProduct={handleAddProduct} onUpdateProduct={handleUpdateProduct} onDeleteProduct={handleDeleteProduct} onAddBulkProducts={handleAddBulkProducts} snackCategories={snackCategories} />;
      case 'productListSweets': return <ProductListSweets products={products.filter(p => p.category === 'Sweets')} onAddProduct={handleAddProduct} onUpdateProduct={handleUpdateProduct} onDeleteProduct={handleDeleteProduct} onAddBulkProducts={handleAddBulkProducts} sweetCategories={sweetCategories} />;
      case 'purchaseRowSnacks': return <PurchaseRowSnacks purchaseItems={purchaseSnacks} products={products} onAddItem={(item) => handleAddPurchaseItem({...item, category: 'Snacks'})} onUpdateItem={handleUpdatePurchaseItem} onDeleteItem={(id) => handleDeletePurchaseItem(id, 'Snacks')} />;
      case 'purchaseRowSweets': return <PurchaseRowSweets purchaseItems={purchaseSweets} products={products} onAddItem={(item) => handleAddPurchaseItem({...item, category: 'Sweets'})} onUpdateItem={handleUpdatePurchaseItem} onDeleteItem={(id) => handleDeletePurchaseItem(id, 'Sweets')} />;
      case 'salesSnacks': return <SalesSnacks products={products.filter(p => p.category === 'Snacks')} onSaveSale={(data) => handleSaveSale(data, 'Snacks')} savedSales={savedSalesSnacks} salesPoints={salesPoints} onAddSalesPoint={handleAddSalesPoint} snackCategories={snackCategories} discountSettings={snacksDiscountSettings} />;
      case 'salesSweets': return <SalesSweets products={products.filter(p => p.category === 'Sweets')} onSaveSale={(data) => handleSaveSale(data, 'Sweets')} savedSales={savedSalesSweets} salesPoints={salesPoints} onAddSalesPoint={handleAddSalesPoint} sweetCategories={sweetCategories} discountSettings={sweetsDiscountSettings} />;
      case 'receiveSnacks': return <ReceiveSnacks products={products.filter(p => p.category === 'Snacks')} onSaveReceive={(data) => handleSaveReceive(data, 'Snacks')} savedReceives={savedReceivedSnacks} salesPoints={salesPoints} onAddSalesPoint={handleAddSalesPoint} snackCategories={snackCategories} />;
      case 'receiveSweets': return <ReceiveSweets products={products.filter(p => p.category === 'Sweets')} onSaveReceive={(data) => handleSaveReceive(data, 'Sweets')} savedReceives={savedReceivedSweets} salesPoints={salesPoints} onAddSalesPoint={handleAddSalesPoint} sweetCategories={sweetCategories} />;
      case 'returnSnacks': return <ReturnSnacks products={products.filter(p => p.category === 'Snacks')} onSaveReturn={(data) => handleSaveReturn(data, 'Snacks')} savedReturns={savedReturnsSnacks} salesPoints={salesPoints} onAddSalesPoint={handleAddSalesPoint} snackCategories={snackCategories} />;
      case 'returnSweets': return <ReturnSweets products={products.filter(p => p.category === 'Sweets')} onSaveReturn={(data) => handleSaveReturn(data, 'Sweets')} savedReturns={savedReturnsSweets} salesPoints={salesPoints} onAddSalesPoint={handleAddSalesPoint} sweetCategories={sweetCategories} />;
      case 'inventorySnacks': return <InventorySnacks products={products.filter(p => p.category === 'Snacks')} sales={savedSalesSnacks} returns={savedReturnsSnacks} onUpdateProduct={handleUpdateProduct} onDeleteProduct={handleDeleteProduct} snackCategories={snackCategories} onSaveToSheets={sendToGoogleSheets} />;
      case 'inventorySweets': return <InventorySweets products={products.filter(p => p.category === 'Sweets')} sales={savedSalesSweets} returns={savedReturnsSweets} onUpdateProduct={handleUpdateProduct} onDeleteProduct={handleDeleteProduct} sweetCategories={sweetCategories} onSaveToSheets={sendToGoogleSheets} />;
      case 'salesSnacksDetails': return <SalesSnacksDetails sales={savedSalesSnacks} onUpdateItem={(id, pId, u) => handleUpdateTransactionItem(id, pId, u, 'sale', 'Snacks')} onDeleteItem={(id, pId) => handleDeleteTransactionItem(id, pId, 'sale', 'Snacks')} salesPoints={salesPoints} />;
      case 'salesSweetsDetails': return <SalesSweetsDetails sales={savedSalesSweets} onUpdateItem={(id, pId, u) => handleUpdateTransactionItem(id, pId, u, 'sale', 'Sweets')} onDeleteItem={(id, pId) => handleDeleteTransactionItem(id, pId, 'sale', 'Sweets')} salesPoints={salesPoints} />;
      case 'returnSnacksDetails': return <ReturnSnacksDetails returns={savedReturnsSnacks} onUpdateItem={(id, pId, u) => handleUpdateTransactionItem(id, pId, u, 'return', 'Snacks')} onDeleteItem={(id, pId) => handleDeleteTransactionItem(id, pId, 'return', 'Snacks')} salesPoints={salesPoints} />;
      case 'returnSweetsDetails': return <ReturnSweetsDetails returns={savedReturnsSweets} onUpdateItem={(id, pId, u) => handleUpdateTransactionItem(id, pId, u, 'return', 'Sweets')} onDeleteItem={(id, pId) => handleDeleteTransactionItem(id, pId, 'return', 'Sweets')} salesPoints={salesPoints} />;
      case 'receiveSnacksDetails': return <ReceiveSnacksDetails receives={savedReceivedSnacks} onUpdateItem={(id, pId, u) => handleUpdateTransactionItem(id, pId, u, 'receive', 'Snacks')} onDeleteItem={(id, pId) => handleDeleteTransactionItem(id, pId, 'receive', 'Snacks')} salesPoints={salesPoints} />;
      case 'receiveSweetsDetails': return <ReceiveSweetsDetails receives={savedReceivedSweets} onUpdateItem={(id, pId, u) => handleUpdateTransactionItem(id, pId, u, 'receive', 'Sweets')} onDeleteItem={(id, pId) => handleDeleteTransactionItem(id, pId, 'receive', 'Sweets')} salesPoints={salesPoints} />;
      
      // Backup Pages
      case 'backupSalesSnacks': return <BackupDataPage title="Backup Sales: Snacks" sheetType="sale" category="Snacks" />;
      case 'backupSalesSweets': return <BackupDataPage title="Backup Sales: Sweets" sheetType="sale" category="Sweets" />;
      case 'backupReturnSnacks': return <BackupDataPage title="Backup Return: Snacks" sheetType="return" category="Snacks" />;
      case 'backupReturnSweets': return <BackupDataPage title="Backup Return: Sweets" sheetType="return" category="Sweets" />;
      case 'backupReceiveSnacks': return <BackupDataPage title="Backup Receive: Snacks" sheetType="receive" category="Snacks" />;
      case 'backupReceiveSweets': return <BackupDataPage title="Backup Receive: Sweets" sheetType="receive" category="Sweets" />;
      case 'backupInventorySnacks': return <BackupDataPage title="Backup Inventory: Snacks" sheetType="inventory" category="Snacks" />;
      case 'backupInventorySweets': return <BackupDataPage title="Backup Inventory: Sweets" sheetType="inventory" category="Sweets" />;

      case 'googleSheetsExport': return <GoogleSheetsExportPage addToast={addToast} />;
      case 'categoryManagement': return <CategoryManagement products={products} snackCategories={snackCategories} sweetCategories={sweetCategories} onAddSnackCategory={(c) => handleAddCategory('Snacks', c)} onDeleteSnackCategory={(c) => handleDeleteCategory('Snacks', c)} onAddSweetCategory={(c) => handleAddCategory('Sweets', c)} onDeleteSweetCategory={(c) => handleDeleteCategory('Sweets', c)} onAddProduct={handleAddProduct} onUpdateProduct={handleUpdateProduct} onDeleteProduct={handleDeleteProduct} onAddBulkProducts={handleAddBulkProducts} onReorderSnackCategories={(c) => handleReorderCategories('Snacks', c)} onReorderSweetCategories={(c) => handleReorderCategories('Sweets', c)} />;
      case 'dataManagement': return <DataManagement onExport={handleExportData} onImport={handleImportData} onReset={handleResetData} />;
      case 'settings': return <Settings products={products} appLogo={appLogo} snacksDiscountSettings={snacksDiscountSettings} sweetsDiscountSettings={sweetsDiscountSettings} onUpdateLogo={handleUpdateLogo} onUpdateDiscountSettings={handleUpdateDiscountSettings} snackCategories={snackCategories} sweetCategories={sweetCategories} />;
      case 'adminRoles': return <AdminRoles roles={roles} onAddRole={handleAddRole} onUpdateRole={handleUpdateRole} onDeleteRole={handleDeleteRole} />;
      default: return <Dashboard products={[...products]} sales={[...savedSalesSnacks, ...savedSalesSweets]} returns={[...savedReturnsSnacks, ...savedReturnsSweets]} />;
    }
  };

  return (
    <>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className={`flex h-screen font-sans ${theme}`}>
        {isAuthenticated && (
            <Sidebar 
                activePage={activePage} 
                setActivePage={setActivePage} 
                logoUrl={appLogo} 
                isCollapsed={isSidebarCollapsed}
                toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />
        )}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-100 dark:bg-gray-900 transition-all duration-300">
            {isAuthenticated && (
                <header className="no-print flex justify-end items-center mb-4 space-x-4">
                    <div className="text-right">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Welcome, {currentUser?.username}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 block">({currentUser?.role})</span>
                    </div>
                    <ThemeToggler theme={theme} toggleTheme={toggleTheme} />
                    <button onClick={handleLogout} className="flex items-center justify-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 text-gray-600 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-700 dark:hover:text-red-300">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" /></svg>
                        <span className="ml-2">Logout</span>
                    </button>
                </header>
            )}
          {renderContent()}
        </main>
      </div>
    </>
  );
};

export default App;
