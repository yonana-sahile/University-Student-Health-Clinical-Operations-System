import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Pill,
  Search,
  CheckCircle2,
  AlertTriangle,
  Package,
  Plus,
  Clock,
  User,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import type { PrescriptionItem } from '../types/clinic';

export const PharmacyView: React.FC = () => {
  const { queue, inventory, dispenseMedication, adjustInventoryStock, language, t } = useClinic();

  const [searchDrug, setSearchDrug] = useState('');
  const [pharmacistName, setPharmacistName] = useState('Pharm. Senait Girma (R.Ph)');

  // Collect all prescriptions from queue students
  const pendingRxList: {
    queueId: string;
    ticketNumber: string;
    studentName: string;
    studentId: string;
    department: string;
    rx: PrescriptionItem;
  }[] = [];

  queue.forEach(q => {
    if (q.consultation?.prescriptions) {
      q.consultation.prescriptions.forEach(rx => {
        if (!rx.dispensed) {
          pendingRxList.push({
            queueId: q.id,
            ticketNumber: q.ticketNumber,
            studentName: q.student.fullName,
            studentId: q.student.studentId,
            department: q.student.department,
            rx
          });
        }
      });
    }
  });

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchDrug.toLowerCase()) ||
    item.category.toLowerCase().includes(searchDrug.toLowerCase()) ||
    item.batchNumber.toLowerCase().includes(searchDrug.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            {language === 'am' ? 'የግቢው ፋርማሲና መድኃኒት ማከፋፈያ' : 'Campus Dispensary & Pharmacy'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'am'
              ? 'ለተማሪዎች መድኃኒት ማደያ እና የመድኃኒት ክምችት ቁጥጥር'
              : 'Prescription dispensing counter and real-time campus formulary inventory.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md">
            Duty Pharmacist: <strong className="text-teal-900">{pharmacistName}</strong>
          </span>
        </div>
      </div>

      {/* Main Grid: Pending Prescriptions Counter & Inventory Stock Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Pending Prescriptions Counter */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {language === 'am' ? 'መድኃኒት በመጠባበቅ ላይ ያሉ ተማሪዎች' : 'Pending Dispensary Queue'}
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-teal-800">
              {pendingRxList.length} Orders
            </span>
          </div>

          <div className="mt-3 space-y-3 max-h-[550px] overflow-y-auto">
            {pendingRxList.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                {language === 'am' ? 'ምንም የሚጠበቅ የመድኃኒት ትዕዛዝ የለም' : 'No pending prescriptions at dispensary.'}
              </p>
            ) : (
              pendingRxList.map((item, idx) => (
                <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5 text-xs space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono font-bold text-teal-800 bg-teal-50 px-1.5 py-0.5 rounded text-[11px]">
                        {item.ticketNumber}
                      </span>
                      <h4 className="mt-1 font-semibold text-slate-900 text-xs">
                        {item.studentName}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {item.studentId} · {item.department}
                      </p>
                    </div>

                    <button
                      onClick={() => dispenseMedication(item.queueId, item.rx.id, pharmacistName)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{language === 'am' ? 'አድል (Dispense)' : 'Dispense'}</span>
                    </button>
                  </div>

                  <div className="rounded bg-white p-2.5 border border-slate-100 space-y-1">
                    <div className="font-bold text-slate-900">
                      {item.rx.medicationName} ({item.rx.dosage})
                    </div>
                    <div className="text-[11px] text-slate-600">
                      <strong>Dosage: </strong>{item.rx.frequency} · {item.rx.duration}
                    </div>
                    {item.rx.instructions && (
                      <div className="text-[11px] text-teal-800">
                        {item.rx.instructions}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Formulary Stock Inventory */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                {language === 'am' ? 'የክሊኒኩ መድኃኒት ክምችት (Formulary Stock)' : 'Campus Drug Inventory'}
              </h2>
              <p className="text-[11px] text-slate-500">
                Live batch tracking and minimum safety stock alerts
              </p>
            </div>

            <div className="relative max-w-xs">
              <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={searchDrug}
                onChange={(e) => setSearchDrug(e.target.value)}
                placeholder="Search medication..."
                className="w-full rounded border border-slate-200 pl-8 pr-2.5 py-1.5 text-xs text-slate-800"
              />
            </div>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-3 py-2.5">Medication Name</th>
                  <th className="px-3 py-2.5">Category</th>
                  <th className="px-3 py-2.5 text-right">Available Stock</th>
                  <th className="px-3 py-2.5">Batch / Expiry</th>
                  <th className="px-3 py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInventory.map(item => {
                  const isLow = item.stockQuantity <= item.minimumThreshold;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/60">
                      <td className="px-3 py-3">
                        <div className="font-semibold text-slate-900">{item.name}</div>
                        <div className="text-[10px] text-slate-400">{item.dosageForm}</div>
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap">
                        <span className="text-[11px] font-medium text-slate-600">
                          {item.category}
                        </span>
                      </td>

                      <td className="px-3 py-3 text-right whitespace-nowrap font-mono tabular-nums">
                        <div className={`font-bold ${isLow ? 'text-rose-600' : 'text-slate-900'}`}>
                          {item.stockQuantity} <span className="text-[11px] font-normal text-slate-500">{item.unit}</span>
                        </div>
                        {isLow && (
                          <span className="text-[10px] font-semibold text-rose-600">
                            Below min ({item.minimumThreshold})
                          </span>
                        )}
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap font-mono text-[11px]">
                        <div className="text-slate-700">{item.batchNumber}</div>
                        <div className="text-slate-400">Exp: {item.expiryDate}</div>
                      </td>

                      <td className="px-3 py-3 text-right whitespace-nowrap">
                        <button
                          onClick={() => adjustInventoryStock(item.id, 100)}
                          title="Restock +100 units"
                          className="px-2 py-1 text-[11px] font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded cursor-pointer"
                        >
                          +100
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
