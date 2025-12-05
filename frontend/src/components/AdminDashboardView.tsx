import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import { Plus, Trash2, UserCog, Building2, LogOut, ShieldAlert } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const { doctors, departments, setActiveTab, refreshData } = useClinic();

  // State for new Doctor
  const [newDocName, setNewDocName] = useState('');
  const [newDocTitle, setNewDocTitle] = useState('');

  // State for new Department
  const [newDeptName, setNewDeptName] = useState('');

  const token = localStorage.getItem('mau_admin_token');

  const handleLogout = () => {
    localStorage.removeItem('mau_admin_token');
    setActiveTab('DASHBOARD');
  };

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName) return;

    await fetch('/api/admin/doctors/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: `doc-${Date.now()}`, name: newDocName, title: newDocTitle })
    });
    setNewDocName('');
    setNewDocTitle('');
    refreshData(); // Reload data to show the new doctor
  };

  const handleDeleteDoctor = async (id: string) => {
    await fetch(`/api/admin/doctors/${id}/`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    refreshData();
  };

  const handleAddDept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptName) return;

    await fetch('/api/admin/departments/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: `dept-${Date.now()}`, name: newDeptName })
    });
    setNewDeptName('');
    refreshData();
  };

  const handleDeleteDept = async (id: string) => {
    await fetch(`/api/admin/departments/${id}/`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    refreshData();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-teal-800" />
            System Administration
          </h1>
          <p className="text-xs text-slate-500 mt-1">Dynamically manage doctors and departments without touching code.</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-md transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* DOCTORS MANAGER */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
            <UserCog className="w-4 h-4 text-teal-700" />
            Manage Doctors
          </h2>

          <form onSubmit={handleAddDoctor} className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Dr. Name"
              required
              value={newDocName}
              onChange={(e) => setNewDocName(e.target.value)}
              className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
            />
            <input
              type="text"
              placeholder="Title (e.g. MD)"
              value={newDocTitle}
              onChange={(e) => setNewDocTitle(e.target.value)}
              className="w-24 rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
            />
            <button type="submit" className="bg-teal-800 text-white p-1.5 rounded hover:bg-teal-900">
              <Plus className="w-4 h-4" />
            </button>
          </form>

          <div className="space-y-2">
            {doctors.map(doc => (
              <div key={doc.id} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                <div>
                  <span className="font-bold text-slate-800">{doc.name}</span>
                  <span className="text-slate-500 ml-1">({doc.title})</span>
                </div>
                <button onClick={() => handleDeleteDoctor(doc.id)} className="text-rose-500 hover:text-rose-700">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* DEPARTMENTS MANAGER */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Building2 className="w-4 h-4 text-teal-700" />
            Manage Departments
          </h2>

          <form onSubmit={handleAddDept} className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Department Name"
              required
              value={newDeptName}
              onChange={(e) => setNewDeptName(e.target.value)}
              className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
            />
            <button type="submit" className="bg-teal-800 text-white p-1.5 rounded hover:bg-teal-900">
              <Plus className="w-4 h-4" />
            </button>
          </form>

          <div className="space-y-2">
            {departments.map(dept => (
              <div key={dept.id} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                <span className="font-bold text-slate-800">{dept.name}</span>
                <button onClick={() => handleDeleteDept(dept.id)} className="text-rose-500 hover:text-rose-700">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
