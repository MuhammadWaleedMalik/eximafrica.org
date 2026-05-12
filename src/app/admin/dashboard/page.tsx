'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { Trash2, Edit, Save, X, Users, Settings, Mail, Phone, MapPin } from 'lucide-react';

const AdminDashboard = () => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [config, setConfig] = useState<any>({});
  const [editConfig, setEditConfig] = useState(false);
  const [configForm, setConfigForm] = useState({
    contactEmail: '',
    contactPhone: '',
    address: '',
    siteName: '',
  });

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') {
        router.push('/login');
      } else {
        fetchUsers();
        fetchConfig();
      }
    }
  }, [user, loading, router]);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (res.ok) {
        setUsers(data);
      }
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const fetchConfig = async () => {
    try {
      const res = await fetch('/api/admin/config');
      const data = await res.json();
      if (res.ok) {
        setConfig(data);
        setConfigForm({
          contactEmail: data.contactEmail || '',
          contactPhone: data.contactPhone || '',
          address: data.address || '',
          siteName: data.siteName || '',
        });
      }
    } catch (error) {
      toast.error('Failed to fetch config');
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        toast.success('User deleted');
        fetchUsers();
      } else {
        toast.error('Delete failed');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleUpdateConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(configForm),
      });
      if (res.ok) {
        toast.success('Settings updated');
        setEditConfig(false);
        fetchConfig();
      } else {
        toast.error('Update failed');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 uppercase tracking-widest border-b-4 border-red-700 inline-block pb-2">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Management Section */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-100">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800 flex items-center uppercase tracking-wide">
                  <Users className="w-5 h-5 mr-2 text-red-700" /> User Management
                </h2>
                <span className="bg-red-100 text-red-800 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {users.length} Users
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Experience</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.experience || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleDeleteUser(u._id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {users.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-10 text-center text-gray-500 italic">No users found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Website Config Section */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-100">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800 flex items-center uppercase tracking-wide">
                  <Settings className="w-5 h-5 mr-2 text-red-700" /> Website Config
                </h2>
                {!editConfig ? (
                  <button
                    onClick={() => setEditConfig(true)}
                    className="text-red-700 hover:text-red-900 transition-colors"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setEditConfig(false)}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="p-6">
                {editConfig ? (
                  <form onSubmit={handleUpdateConfig} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Site Name</label>
                      <input
                        type="text"
                        value={configForm.siteName}
                        onChange={(e) => setConfigForm({ ...configForm, siteName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Contact Email</label>
                      <input
                        type="email"
                        value={configForm.contactEmail}
                        onChange={(e) => setConfigForm({ ...configForm, contactEmail: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Contact Phone</label>
                      <input
                        type="text"
                        value={configForm.contactPhone}
                        onChange={(e) => setConfigForm({ ...configForm, contactPhone: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Address</label>
                      <textarea
                        value={configForm.address}
                        onChange={(e) => setConfigForm({ ...configForm, address: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-red-700 text-white font-bold py-2 rounded-md hover:bg-red-800 transition-colors uppercase text-xs tracking-widest flex items-center justify-center"
                    >
                      <Save className="w-4 h-4 mr-2" /> Save Changes
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 text-red-700 mr-3 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Contact Email</p>
                        <p className="text-sm font-medium text-gray-900">{config.contactEmail || 'Not set'}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-red-700 mr-3 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Contact Phone</p>
                        <p className="text-sm font-medium text-gray-900">{config.contactPhone || 'Not set'}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-red-700 mr-3 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Office Address</p>
                        <p className="text-sm font-medium text-gray-900">{config.address || 'Not set'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
