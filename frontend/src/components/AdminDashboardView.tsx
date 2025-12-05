import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Plus, Trash2, UserCog, Building2, FlaskConical,
  Hospital as HospitalIcon, Stethoscope, LogOut, ShieldAlert
} from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const {
    doctors, departments, labTests, hospitals, diagnoses,
    setActiveTab, refreshData
  } = useClinic();

  // Generic form states
  const [docName, setDocName] = useState('');
  const [docTitle, setDocTitle] = useState('');

  const [deptName, setDeptName] = useState('');

  const [labName, setLabName] = useState('');
  const [labCode, setLabCode] = useState('');

  const [hospName, setHospName] = useState('');

  const [diagEn, setDiagEn] = useState('');
  const [diagAm, setDiagAm] = useState('');

  const token = localStorage.getItem('mau_admin_token');

  const handleLogout = () => {
    localStorage.removeItem('mau_admin_token');
    setActiveTab('DASHBOARD');
  };

  // Generic Add Function
  const handleAdd = async (modelName: string, payload: any, resetForm: () => void) => {
    await fetch(`/api/admin/generic/${modelName}/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: `${modelName}-${Date.now()}`, ...payload })
    });
    resetForm();
    refreshData(); // Reload data to show the new item
  };

  // Generic Delete Function
  const handleDelete = async (modelName: string, id: string) => {
    await fetch(`/api/admin/generic/${modelName}/${id}/`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    refreshData();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-teal-800" />
            System Administration
          </h1>
          <p className="text-xs text-slate-500 mt-1">Dynamically manage system lists without touching any code.</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-md transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout
        </button>
      </div>

      {/* Grid Layout for all managers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* DOCTORS MANAGER */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <UserCog className="w-4 h-4 text-teal-700" /> Manage Doctors
          </h2>
          <form
            onSubmit={(e) => { e.preventDefault(); handleAdd('doctors', { name: docName, title: docTitle }, () => { setDocName(''); setDocTitle(''); }); }}
            className="flex flex-col gap-2"
          >
            <input type="text" required placeholder="Dr. Name" value={docName} onChange={(e) => setDocName(e.target.value)} className="rounded border border-slate-200 px-2.5 py-1.5 text-xs" />
            <div className="flex gap-2">
              <input type="text" placeholder="Title (e.g. MD)" value={docTitle} onChange={(e) => setDocTitle(e.target.value)} className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs" />
              <button type="submit" className="bg-teal-800 text-white p-1.5 rounded hover:bg-teal-900"><Plus className="w-4 h-4" /></button>
            </div>
          </form>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {doctors.map(doc => (
              <div key={doc.id} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                <div><span className="font-bold text-slate-800">{doc.name}</span> <span className="text-slate-500">({doc.title})</span></div>
                <button onClick={() => handleDelete('doctors', doc.id)} className="text-rose-500 hover:text-rose-700"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>

        {/* DEPARTMENTS MANAGER */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <Building2 className="w-4 h-4 text-teal-700" /> Manage Departments
          </h2>
          <form
            onSubmit={(e) => { e.preventDefault(); handleAdd('departments', { name: deptName }, () => setDeptName('')); }}
            className="flex gap-2"
          >
            <input type="text" required placeholder="Department Name" value={deptName} onChange={(e) => setDeptName(e.target.value)} className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs" />
            <button type="submit" className="bg-teal-800 text-white p-1.5 rounded hover:bg-teal-900"><Plus className="w-4 h-4" /></button>
          </form>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {departments.map(dept => (
              <div key={dept.id} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                <span className="font-bold text-slate-800">{dept.name}</span>
                <button onClick={() => handleDelete('departments', dept.id)} className="text-rose-500 hover:text-rose-700"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>

        {/* LAB TESTS MANAGER */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <FlaskConical className="w-4 h-4 text-purple-700" /> Lab Tests
          </h2>
          <form
            onSubmit={(e) => { e.preventDefault(); handleAdd('labtests', { name: labName, code: labCode }, () => { setLabName(''); setLabCode(''); }); }}
            className="flex flex-col gap-2"
          >
            <input type="text" required placeholder="Test Name (e.g. Widal Slide)" value={labName} onChange={(e) => setLabName(e.target.value)} className="rounded border border-slate-200 px-2.5 py-1.5 text-xs" />
            <div className="flex gap-2">
              <input type="text" required placeholder="Code (e.g. WIDAL)" value={labCode} onChange={(e) => setLabCode(e.target.value)} className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs font-mono" />
              <button type="submit" className="bg-purple-700 text-white p-1.5 rounded hover:bg-purple-800"><Plus className="w-4 h-4" /></button>
            </div>
          </form>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {labTests.map(test => (
              <div key={test.id} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                <div><span className="font-bold text-slate-800">{test.name}</span> <span className="text-slate-400 font-mono ml-1">({test.code})</span></div>
                <button onClick={() => handleDelete('labtests', test.id)} className="text-rose-500 hover:text-rose-700"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>

        {/* HOSPITALS MANAGER */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <HospitalIcon className="w-4 h-4 text-blue-700" /> Referral Hospitals
          </h2>
          <form
            onSubmit={(e) => { e.preventDefault(); handleAdd('hospitals', { name: hospName }, () => setHospName('')); }}
            className="flex gap-2"
          >
            <input type="text" required placeholder="Hospital Name" value={hospName} onChange={(e) => setHospName(e.target.value)} className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs" />
            <button type="submit" className="bg-blue-600 text-white p-1.5 rounded hover:bg-blue-700"><Plus className="w-4 h-4" /></button>
          </form>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {hospitals.map(hosp => (
              <div key={hosp.id} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                <span className="font-bold text-slate-800">{hosp.name}</span>
                <button onClick={() => handleDelete('hospitals', hosp.id)} className="text-rose-500 hover:text-rose-700"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>

        {/* DIAGNOSES MANAGER */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 lg:col-span-2">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <Stethoscope className="w-4 h-4 text-emerald-700" /> Quick Diagnosis Presets
          </h2>
          <form
            onSubmit={(e) => { e.preventDefault(); handleAdd('diagnoses', { nameEn: diagEn, nameAm: diagAm }, () => { setDiagEn(''); setDiagAm(''); }); }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input type="text" required placeholder="English (e.g. Acute Gastritis)" value={diagEn} onChange={(e) => setDiagEn(e.target.value)} className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs" />
            <input type="text" placeholder="Amharic (Optional)" value={diagAm} onChange={(e) => setDiagAm(e.target.value)} className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs" />
            <button type="submit" className="bg-emerald-700 text-white p-1.5 rounded hover:bg-emerald-800"><Plus className="w-4 h-4" /></button>
          </form>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
            {diagnoses.map(diag => (
              <div key={diag.id} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                <div>
                  <span className="font-bold text-slate-800">{diag.nameEn}</span>
                  {diag.nameAm && <span className="text-slate-500 block text-[10px]">{diag.nameAm}</span>}
                </div>
                <button onClick={() => handleDelete('diagnoses', diag.id)} className="text-rose-500 hover:text-rose-700"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
