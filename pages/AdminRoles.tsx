import React, { useState, useMemo } from 'react';
import { Role, Page } from '../types';
import { SIDEBAR_LINKS } from '../constants';

interface AdminRolesProps {
  roles: Role[];
  onAddRole: (name: string) => void;
  onUpdateRole: (role: Role) => void;
  onDeleteRole: (roleId: string) => void;
}

const AdminRoles: React.FC<AdminRolesProps> = ({ roles, onAddRole, onUpdateRole, onDeleteRole }) => {
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(roles[0]?.id || null);
  const [roleName, setRoleName] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const selectedRole = useMemo(() => roles.find(r => r.id === selectedRoleId), [roles, selectedRoleId]);

  const handlePermissionChange = (pageId: Page, isChecked: boolean) => {
    if (!selectedRole || selectedRole.id === 'admin') return;

    const newPermissions = isChecked
      ? [...selectedRole.permissions, pageId]
      : selectedRole.permissions.filter(p => p !== pageId);
    
    onUpdateRole({ ...selectedRole, permissions: newPermissions });
  };
  
  const handleAddOrEditRole = () => {
      if (roleName.trim()) {
          onAddRole(roleName.trim());
          setRoleName('');
          setIsModalOpen(false);
      }
  };

  return (
    <div className="flex h-full gap-6">
      {/* Left: Role List */}
      <div className="w-1/3 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-5 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">User Roles</h3>
          <button onClick={() => setIsModalOpen(true)} className="bg-pink-600 text-white px-3 py-1 rounded-md shadow hover:bg-pink-700 text-sm font-medium">
            + New Role
          </button>
        </div>
        <ul className="space-y-2 overflow-y-auto">
          {roles.map(role => (
            <li key={role.id}>
              <button
                onClick={() => setSelectedRoleId(role.id)}
                className={`w-full p-3 rounded-md text-left transition-colors text-sm font-medium flex justify-between items-center ${
                  selectedRoleId === role.id
                    ? 'bg-pink-600 text-white shadow'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-pink-100 dark:hover:bg-gray-600'
                }`}
              >
                <span>{role.name}</span>
                {role.id !== 'admin' && (
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onDeleteRole(role.id);
                            if (selectedRoleId === role.id) {
                                setSelectedRoleId(roles[0]?.id || null);
                            }
                        }} 
                        className="text-current opacity-60 hover:opacity-100"
                    >
                        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                    </button>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Permissions */}
      <div className="w-2/3 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-5 flex flex-col">
        {selectedRole ? (
          <>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              Permissions for "{selectedRole.name}"
            </h3>
            {selectedRole.id === 'admin' && (
                <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-3 rounded-md text-sm mb-4">
                    The Admin role always has full access to all pages. Permissions cannot be changed.
                </div>
            )}
            <div className="flex-grow overflow-y-auto space-y-6 pr-2">
              {SIDEBAR_LINKS.map((category) => (
                <div key={category.category}>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 border-b dark:border-gray-600 pb-1 mb-2">{category.category}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {category.links
                      .filter(page => page.id !== 'adminRoles') // A role cannot grant permission to the roles page itself
                      .map(page => (
                        <label key={page.id} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            checked={selectedRole.permissions.includes(page.id)}
                            onChange={(e) => handlePermissionChange(page.id, e.target.checked)}
                            disabled={selectedRole.id === 'admin'}
                            className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500 disabled:opacity-50 dark:bg-gray-900 dark:border-gray-600 dark:checked:bg-pink-600 dark:checked:border-pink-600"
                          />
                          <span className="text-sm text-gray-800 dark:text-gray-200">{page.title}</span>
                        </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 dark:text-gray-400">Select a role to manage permissions.</p>
          </div>
        )}
      </div>

      {/* Add Role Modal */}
      {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" aria-modal="true" role="dialog">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-sm">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Create New Role</h2>
                <div>
                    <label htmlFor="role-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Role Name</label>
                    <input
                        type="text"
                        id="role-name"
                        value={roleName}
                        onChange={(e) => setRoleName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddOrEditRole()}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        autoFocus
                    />
                </div>
                <div className="flex justify-end pt-6 space-x-2">
                    <button type="button" onClick={() => { setIsModalOpen(false); setRoleName(''); }} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500">Cancel</button>
                    <button type="button" onClick={handleAddOrEditRole} className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 shadow">Create</button>
                </div>
            </div>
          </div>
      )}
    </div>
  );
};

export default AdminRoles;
