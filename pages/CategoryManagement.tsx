
import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import ProductFormModal from '../components/ProductFormModal';
import BulkUploadModal from '../components/BulkUploadModal';

// Local Modal Component for adding a new category
interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newCategory: string) => void;
  categoryType: 'Snacks' | 'Sweets';
}

const AddCategoryModal: React.FC<AddCategoryModalProps> = ({ isOpen, onClose, onSave, categoryType }) => {
  const [newCategory, setNewCategory] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (newCategory.trim() !== '') {
      onSave(newCategory.trim());
      setNewCategory('');
      onClose();
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" aria-modal="true" role="dialog">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-sm">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Add New {categoryType} Category</h2>
        <div>
          <label htmlFor="category-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category Name</label>
          <input
            type="text"
            id="category-name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyDown={handleKeyDown}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            autoFocus
          />
        </div>
        <div className="flex justify-end pt-6 space-x-2">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500">Cancel</button>
          <button type="button" onClick={handleSave} className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 shadow">Save</button>
        </div>
      </div>
    </div>
  );
};

interface CategoryManagementProps {
  products: Product[];
  snackCategories: string[];
  sweetCategories: string[];
  onAddSnackCategory: (category: string) => void;
  onDeleteSnackCategory: (category: string) => void;
  onAddSweetCategory: (category: string) => void;
  onDeleteSweetCategory: (category: string) => void;
  onAddProduct: (productData: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: number) => void;
  onAddBulkProducts: (productsData: Omit<Product, 'id'>[]) => void;
  onReorderSnackCategories: (categories: string[]) => void;
  onReorderSweetCategories: (categories: string[]) => void;
}

const CategoryManagement: React.FC<CategoryManagementProps> = ({ 
    products, 
    snackCategories, 
    sweetCategories,
    onAddSnackCategory,
    onDeleteSnackCategory,
    onAddSweetCategory,
    onDeleteSweetCategory,
    onAddProduct,
    onUpdateProduct,
    onDeleteProduct,
    onAddBulkProducts,
    onReorderSnackCategories,
    onReorderSweetCategories
}) => {
  const [activeTab, setActiveTab] = useState<'Snacks' | 'Sweets'>('Snacks');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All');

  const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [isBulkUploadModalOpen, setIsBulkUploadModalOpen] = useState(false);
  
  const [draggedCategory, setDraggedCategory] = useState<string | null>(null);

  const currentCategories = activeTab === 'Snacks' ? snackCategories : sweetCategories;
  const currentCategoryHandlers = activeTab === 'Snacks'
    ? { onAdd: onAddSnackCategory, onDelete: onDeleteSnackCategory, onReorder: onReorderSnackCategories }
    : { onAdd: onAddSweetCategory, onDelete: onDeleteSweetCategory, onReorder: onReorderSweetCategories };
  
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const categoryMatch = p.category === activeTab;
      const subCategoryMatch = selectedSubCategory === 'All' || p.subCategory === selectedSubCategory;
      return categoryMatch && subCategoryMatch;
    });
  }, [products, activeTab, selectedSubCategory]);

  const handleTabClick = (tab: 'Snacks' | 'Sweets') => {
    setActiveTab(tab);
    setSelectedSubCategory('All');
  };
  
  // Drag and Drop Handlers
    const handleDragStart = (e: React.DragEvent<HTMLLIElement>, category: string) => {
        setDraggedCategory(category);
        e.dataTransfer.effectAllowed = 'move';
        // Add a slight delay to allow the browser to capture the drag image as is, not the modified one
        setTimeout(() => {
            e.currentTarget.classList.add('opacity-50');
        }, 0);
    };

    const handleDragEnd = (e: React.DragEvent<HTMLLIElement>) => {
        e.currentTarget.classList.remove('opacity-50');
        document.querySelectorAll('.category-list-item').forEach(el => el.classList.remove('border-t-2', 'border-pink-500'));
        setDraggedCategory(null);
    };

    const handleDragOver = (e: React.DragEvent<HTMLLIElement>) => {
        e.preventDefault();
        const targetElement = e.currentTarget;
        if (targetElement.dataset.category !== draggedCategory && !targetElement.classList.contains('border-t-2')) {
            document.querySelectorAll('.category-list-item').forEach(el => el.classList.remove('border-t-2', 'border-pink-500'));
            targetElement.classList.add('border-t-2', 'border-pink-500');
        }
    };
    
    const handleDragLeave = (e: React.DragEvent<HTMLLIElement>) => {
        e.currentTarget.classList.remove('border-t-2', 'border-pink-500');
    };

    const handleDrop = (e: React.DragEvent<HTMLLIElement>, targetCategory: string) => {
        e.preventDefault();
        e.currentTarget.classList.remove('border-t-2', 'border-pink-500');
        if (!draggedCategory || draggedCategory === targetCategory) {
            return;
        }

        const fromIndex = currentCategories.indexOf(draggedCategory);
        const toIndex = currentCategories.indexOf(targetCategory);

        if (fromIndex === -1 || toIndex === -1) return;

        const reordered = [...currentCategories];
        const [movedItem] = reordered.splice(fromIndex, 1);
        reordered.splice(toIndex, 0, movedItem);

        currentCategoryHandlers.onReorder(reordered);
    };
    
  // Product Modal Handlers
  const handleOpenProductModalForAdd = () => {
    if (selectedSubCategory === 'All') {
        alert('Please select a specific sub-category before adding a new product.');
        return;
    }
    setProductToEdit(null);
    setIsProductModalOpen(true);
  };
  
  const handleOpenProductModalForEdit = (product: Product) => {
      setProductToEdit(product);
      setIsProductModalOpen(true);
  };

  const handleCloseProductModal = () => {
      setProductToEdit(null);
      setIsProductModalOpen(false);
  };
  
  const handleSaveProduct = (productData: Product | Omit<Product, 'id'>) => {
    const dataWithCategory = {
        ...productData,
        category: activeTab,
        subCategory: 'id' in productData ? productData.subCategory : selectedSubCategory as Product['subCategory']
    };

    if ('id' in dataWithCategory) {
      onUpdateProduct(dataWithCategory);
    } else {
      onAddProduct(dataWithCategory);
    }
  };
  
  const handleExportCSV = () => {
    if (filteredProducts.length === 0) {
        alert("No products to export.");
        return;
    }

    const headers = ['id', 'name', 'price', 'stock', 'category', 'subCategory'];
    const csvRows = [
        headers.join(','),
        ...filteredProducts.map(p => 
            [
                p.id,
                `"${p.name.replace(/"/g, '""')}"`, // Handle quotes in names
                p.price,
                p.stock,
                p.category,
                p.subCategory
            ].join(',')
        )
    ].join('\n');

    const blob = new Blob([csvRows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `${activeTab}_${selectedSubCategory}_products.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="flex h-full gap-6">
      {/* Left Column: Category List */}
      <div className="w-1/3 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-5 flex flex-col">
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-4">
          <button
            onClick={() => handleTabClick('Snacks')}
            className={`flex-1 py-2 text-sm font-semibold text-center ${activeTab === 'Snacks' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Snacks
          </button>
          <button
            onClick={() => handleTabClick('Sweets')}
            className={`flex-1 py-2 text-sm font-semibold text-center ${activeTab === 'Sweets' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Sweets
          </button>
        </div>
        
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{activeTab} Categories</h3>
            <button onClick={() => setIsAddCategoryModalOpen(true)} className="text-pink-600 hover:text-pink-800 text-sm font-semibold">
                + Add New
            </button>
        </div>

        <ul className="flex-grow space-y-2 overflow-y-auto pr-2">
            <li
                key="All"
                onClick={() => setSelectedSubCategory('All')}
                className={`p-3 rounded-md cursor-pointer transition-colors text-sm font-medium flex justify-between items-center ${
                    selectedSubCategory === 'All'
                    ? 'bg-pink-600 text-white shadow'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-pink-100 dark:hover:bg-gray-600'
                }`}
            >
                <span>All {activeTab}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-black/10">
                    {products.filter(p => p.category === activeTab).length}
                </span>
            </li>
            {currentCategories.map(category => (
                <li
                    key={category}
                    data-category={category}
                    onClick={() => setSelectedSubCategory(category)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, category)}
                    onDragEnd={handleDragEnd}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, category)}
                    className={`category-list-item p-3 rounded-md cursor-grab transition-colors text-sm font-medium flex justify-between items-center ${
                    selectedSubCategory === category
                        ? 'bg-pink-600 text-white shadow'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-pink-100 dark:hover:bg-gray-600'
                    }`}
                >
                    <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
                        <span>{category}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-black/10">
                            {products.filter(p => p.category === activeTab && p.subCategory === category).length}
                        </span>
                        <button
                            onClick={(e) => { e.stopPropagation(); currentCategoryHandlers.onDelete(category); }}
                            className="text-gray-400 hover:text-red-500"
                            aria-label={`Delete category ${category}`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                        </button>
                    </div>
                </li>
            ))}
        </ul>
      </div>

      {/* Right Column: Product List */}
      <div className="w-2/3 flex flex-col">
        <header className="flex justify-between items-center mb-4 flex-wrap gap-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Products in "{selectedSubCategory}"
            </h2>
            <div className="flex space-x-2">
                <button 
                    onClick={handleOpenProductModalForAdd}
                    disabled={selectedSubCategory === 'All'}
                    className="bg-pink-600 text-white px-4 py-2 rounded-md shadow hover:bg-pink-700 transition-colors flex items-center disabled:bg-pink-300 disabled:cursor-not-allowed"
                >
                    Add Product
                </button>
                <button 
                    onClick={() => setIsBulkUploadModalOpen(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md shadow hover:bg-green-700 transition-colors flex items-center"
                >
                    Bulk Upload
                </button>
                 <button 
                    onClick={handleExportCSV}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition-colors flex items-center"
                >
                    Export CSV
                </button>
            </div>
        </header>
        
        <div className="flex-grow bg-white dark:bg-gray-800 rounded-lg shadow-lg p-5 overflow-y-auto">
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="relative group">
                            <ProductCard product={product} />
                            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                                <button onClick={() => handleOpenProductModalForEdit(product)} className="text-white bg-blue-500/80 hover:bg-blue-600 rounded-full p-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                                </button>
                                <button onClick={() => onDeleteProduct(product.id)} className="text-white bg-red-500/80 hover:bg-red-600 rounded-full p-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 h-full flex flex-col justify-center">
                    <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300">No products in this category</h3>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">Select another category or add new products.</p>
                </div>
            )}
        </div>
      </div>

      <AddCategoryModal 
        isOpen={isAddCategoryModalOpen}
        onClose={() => setIsAddCategoryModalOpen(false)}
        onSave={currentCategoryHandlers.onAdd}
        categoryType={activeTab}
      />

      <ProductFormModal 
        isOpen={isProductModalOpen}
        onClose={handleCloseProductModal}
        onSave={handleSaveProduct}
        productToEdit={productToEdit}
        categories={currentCategories}
        productType={activeTab}
      />
      
      <BulkUploadModal
        isOpen={isBulkUploadModalOpen}
        onClose={() => setIsBulkUploadModalOpen(false)}
        onUpload={(newProducts) => {
            onAddBulkProducts(newProducts);
        }}
        productType={activeTab}
        categories={currentCategories}
      />
    </div>
  );
};

export default CategoryManagement;
