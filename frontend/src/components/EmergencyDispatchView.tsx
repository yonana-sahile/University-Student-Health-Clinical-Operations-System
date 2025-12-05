import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Ambulance,
  HeartHandshake,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  ShieldAlert,
  Droplet,
  Users,
  Building
} from 'lucide-react';

export const EmergencyDispatchView: React.FC = () => {
  const {
    ambulances,
    bloodDonors,
    broadcastBloodAlert,
    dispatchAmbulance,
    resetAmbulanceStatus,
    hospitals, // <-- ADDED DYNAMIC HOSPITALS
    language,
    t
  } = useClinic();

  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>('ALL');
  const [alertSuccessToast, setAlertSuccessToast] = useState<{ count: number; group: string } | null>(null);

  // Dispatch modal
  const [dispatchModalAmbId, setDispatchModalAmbId] = useState<string | null>(null);
  const [dispStudentName, setDispStudentName] = useState('Kidus Yohannes Assefa');
  const [dispStudentId, setDispStudentId] = useState('MAU/UGR/12988/14');
  const [dispDestination, setDispDestination] = useState(''); // <-- Default to empty
  const [dispCondition, setDispCondition] = useState('Severe dehydration, hypovolemia, emergency IV infusion en route');

  // Set default hospital dynamically when the list loads
  React.useEffect(() => {
    if (hospitals.length > 0 && !dispDestination) {
      setDispDestination(hospitals[0].name);
    }
  }, [hospitals, dispDestination]);

  const filteredDonors = bloodDonors.filter(donor => {
    if (selectedBloodGroup === 'ALL') return true;
    return donor.bloodGroup === selectedBloodGroup;
  });

  const handleBroadcast = (group: string) => {
    const res = broadcastBloodAlert(group);
    setAlertSuccessToast({ count: res.notifiedCount, group });
    setTimeout(() => setAlertSuccessToast(null), 5000);
  };

  const handleConfirmDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dispatchModalAmbId) return;
    dispatchAmbulance(
      dispatchModalAmbId,
      dispStudentName,
      dispStudentId,
      dispDestination,
      dispCondition
    );
    setDispatchModalAmbId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <span>{language === 'am' ? 'የአምቡላንስና ድንገተኛ ደም ለጋሾች መረብ' : 'Campus Emergency Ambulance & Blood Donor Network'}</span>
            <span className="text-xs font-mono font-bold bg-rose-100 text-rose-900 px-2 py-0.5 rounded-full">
              EMS Rapid Hub
            </span>
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'am'
              ? 'ለድንገተኛ ሪፈራል ዝውውር እና ለከፍተኛ ህክምና የሚሆን የዩኒቨርሲቲው ደም ባንክ ማስተባበሪያ'
              : 'Critical care transfers to Dessie Referral Hospital and voluntary student blood donor mobilization.'}
          </p>
        </div>
      </div>

      {/* Broadcast Success Alert Toast */}
      {alertSuccessToast && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-xs flex items-center justify-between text-rose-950 animate-fade-in shadow-sm">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-rose-700" />
            <span>
              {language === 'am'
                ? `የአስቸኳይ ደም ጥሪ ለ ${alertSuccessToast.count} ተማሪዎች (የደም አይነት: ${alertSuccessToast.group}) በ SMS ተልኳል!`
                : `Emergency Blood Broadcast sent to ${alertSuccessToast.count} matched eligible student donors (${alertSuccessToast.group})!`}
            </span>
          </div>
          <span className="font-mono text-[11px] text-rose-700">Dispatch Logged #EMS-901</span>
        </div>
      )}

      {/* Ambulance Fleet Cards */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Ambulance className="w-4 h-4 text-teal-800" />
          <span>{language === 'am' ? 'የግቢው አምቡላንሶች የቀጥታ ሁኔታ' : 'Active Campus Emergency Fleet Telemetry'}</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {ambulances.map(amb => {
            const isDispatched = amb.status !== 'STATIONED_READY';
            return (
              <div
                key={amb.id}
                className={`rounded-xl border p-5 transition-all bg-white ${
                  isDispatched ? 'border-amber-300 shadow-sm' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{amb.unitName}</h3>
                    <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                      {amb.plateNumber} · {amb.baseStation}
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    amb.status === 'STATIONED_READY' ? 'bg-emerald-50 text-emerald-700' :
                    amb.status === 'DISPATCHED_TO_DORM' ? 'bg-amber-100 text-amber-800 animate-pulse' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {amb.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>
                      <span className="text-slate-400">Driver: </span>
                      <strong className="text-slate-800">{amb.driverName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Phone: </span>
                      <span className="font-mono text-teal-800">{amb.driverPhone}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Duty Paramedic: </span>
                      <strong className="text-slate-800">{amb.paramedicName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Base: </span>
                      <span>{amb.baseStation.split(' ')[0]} Hub</span>
                    </div>
                  </div>

                  {amb.currentMission ? (
                    <div className="mt-2 rounded-lg bg-amber-50/80 border border-amber-200 p-3 space-y-1">
                      <div className="flex items-center justify-between text-amber-950 font-bold">
                        <span>Active Transfer Mission</span>
                        <span className="font-mono text-[11px]">{amb.currentMission.departedAt}</span>
                      </div>
                      <div className="text-amber-900">
                        Patient: <strong>{amb.currentMission.studentName}</strong> ({amb.currentMission.studentId})
                      </div>
                      <div className="text-[11px] text-amber-900">
                        Destination: <strong>{amb.currentMission.destinationHospital}</strong>
                      </div>
                      <div className="text-[11px] text-amber-800 italic">
                        Condition: {amb.currentMission.chiefCondition}
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => resetAmbulanceStatus(amb.id)}
                          className="px-3 py-1 text-[11px] font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded cursor-pointer"
                        >
                          Mark Handover Complete & Return to Base
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-slate-400 text-[11px]">Ready on standby for campus emergencies</span>
                      <button
                        onClick={() => setDispatchModalAmbId(amb.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded cursor-pointer transition-colors"
                      >
                        {language === 'am' ? 'ድንገተኛ ሪፈራል ላክ' : 'Dispatch for Transfer'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* University Blood Donor Registry */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Droplet className="w-4 h-4 text-rose-600" />
              <span>{language === 'am' ? 'የተማሪዎች ድንገተኛ ደም ለጋሾች መረብ' : 'Mekdela Amba University Student Blood Donor Bank'}</span>
            </h2>
            <p className="text-xs text-slate-500">
              Verified volunteer student donors available on-call for emergency hospital transfers and surgeries.
            </p>
          </div>

          {/* Quick Action Broadcast */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBroadcast('O-')}
              className="px-3 py-1.5 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded cursor-pointer whitespace-nowrap"
            >
              Broadcast Universal (O-) Alert
            </button>
            <button
              onClick={() => handleBroadcast('ANY')}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-rose-700 hover:bg-rose-800 rounded cursor-pointer shadow-sm whitespace-nowrap"
            >
              {language === 'am' ? 'አስቸኳይ የደም ጥሪ ላክ' : 'Broadcast Blood Callout'}
            </button>
          </div>
        </div>

        {/* Filter by Blood Group */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 mr-2">Blood Type Filter:</span>
          {['ALL', 'O-', 'O+', 'A-', 'A+', 'B+', 'AB+'].map(group => (
            <button
              key={group}
              onClick={() => setSelectedBloodGroup(group)}
              className={`px-3 py-1 text-xs font-mono font-bold rounded-md transition-colors cursor-pointer ${
                selectedBloodGroup === group
                  ? 'bg-rose-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Donors Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5">Blood Group</th>
                <th className="px-4 py-2.5">Student Name</th>
                <th className="px-4 py-2.5">Department</th>
                <th className="px-4 py-2.5">Dorm Block</th>
                <th className="px-4 py-2.5">Phone Contact</th>
                <th className="px-4 py-2.5">Eligibility Status</th>
                <th className="px-4 py-2.5 text-right">Emergency Call</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDonors.map(donor => (
                <tr key={donor.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-mono font-bold text-sm text-rose-700">
                    {donor.bloodGroup}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{donor.fullName}</div>
                    <div className="text-[11px] font-mono text-slate-500">{donor.studentId}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{donor.department}</td>
                  <td className="px-4 py-3 text-slate-600">{donor.dormBlock}</td>
                  <td className="px-4 py-3 font-mono text-teal-800 font-medium">{donor.phone}</td>
                  <td className="px-4 py-3">
                    {donor.eligible ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Eligible & On-Call</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        Temporarily Inactive (Recent Illness)
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleBroadcast(donor.bloodGroup)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded border border-rose-200 cursor-pointer"
                    >
                      Alert Donor
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ambulance Dispatch Modal */}
      {dispatchModalAmbId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              {language === 'am' ? 'የአምቡላንስ ዝውውር መመሪያ' : 'Dispatch Emergency Ambulance Transfer'}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Generate hospital handover slip and activate campus siren clearance.
            </p>

            <form onSubmit={handleConfirmDispatch} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700">Patient Student Name</label>
                <input
                  type="text"
                  required
                  value={dispStudentName}
                  onChange={(e) => setDispStudentName(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700">Student ID Number</label>
                <input
                  type="text"
                  required
                  value={dispStudentId}
                  onChange={(e) => setDispStudentId(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700">Receiving Referral Hospital</label>
                {/* DYNAMIC HOSPITAL SELECTION */}
                <select
                  value={dispDestination}
                  onChange={(e) => setDispDestination(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-slate-900"
                >
                  {hospitals.length === 0 && <option value="">Loading hospitals...</option>}
                  {hospitals.map(hosp => (
                    <option key={hosp.id} value={hosp.name}>{hosp.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700">En Route Medical Directives</label>
                <textarea
                  rows={2}
                  value={dispCondition}
                  onChange={(e) => setDispCondition(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
                />
              </div>

              <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setDispatchModalAmbId(null)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded"
                >
                  Confirm & Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
