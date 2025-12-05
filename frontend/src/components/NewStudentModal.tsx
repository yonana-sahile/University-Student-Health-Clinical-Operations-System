import React, { useState, useEffect } from 'react';
import { useClinic } from '../context/ClinicContext';
import { UserPlus, X } from 'lucide-react';
import type { TriagePriority } from '../types/clinic';

interface NewStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewStudentModal: React.FC<NewStudentModalProps> = ({ isOpen, onClose }) => {
  // FETCH DYNAMIC DEPARTMENTS FROM CONTEXT
  const { registerStudent, addToQueue, language, departments } = useClinic();

  const [studentId, setStudentId] = useState('MAU/UGR/16500/16');
  const [fullName, setFullName] = useState('');
  const [fullNameAmharic, setFullNameAmharic] = useState('');
  const [gender, setGender] = useState<'M' | 'F'>('M');
  const [age, setAge] = useState(20);
  const [department, setDepartment] = useState(''); // Default is empty
  const [yearOfStudy, setYearOfStudy] = useState(2);
  const [dormBlock, setDormBlock] = useState('Block 08, Room 204');
  const [phone, setPhone] = useState('+251 9');
  const [emergencyContact, setEmergencyContact] = useState('+251 9');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [allergies, setAllergies] = useState('None');

  // Triage option
  const [addToQueueNow, setAddToQueueNow] = useState(true);
  const [chiefComplaint, setChiefComplaint] = useState('Severe headache and feverish feeling');
  const [priority, setPriority] = useState<TriagePriority>('STANDARD');

  // Automatically select the first department when they load from Django
  useEffect(() => {
    if (departments.length > 0 && !department) {
      setDepartment(departments[0].name);
    }
  }, [departments, department]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !studentId || !department) return;

    const registered = registerStudent({
      studentId: studentId.trim(),
      fullName: fullName.trim(),
      fullNameAmharic: fullNameAmharic.trim() || undefined,
      gender,
      age: Number(age),
      department,
      yearOfStudy: Number(yearOfStudy),
      dormBlock,
      phone,
      emergencyContact,
      bloodGroup,
      allergies: allergies.split(',').map(a => a.trim()).filter(Boolean)
    });

    if (addToQueueNow) {
      addToQueue(registered, priority, chiefComplaint);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-2xl my-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-teal-800" />
            <h2 className="text-base font-bold text-slate-900">
              {language === 'am' ? 'አዲስ ተማሪ ምዝገባ (Student Registration)' : 'Register New Campus Student'}
            </h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="font-semibold text-slate-700">Student ID (መታወቂያ ቁጥር)</label>
              <input
                type="text"
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="e.g. MAU/UGR/14201/15"
                className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 font-mono text-slate-900"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700">Full Name (English)</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Abebe Kebede"
                className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700">Full Name (አማርኛ ስም - አማራጭ)</label>
              <input
                type="text"
                value={fullNameAmharic}
                onChange={(e) => setFullNameAmharic(e.target.value)}
                placeholder="ለምሳሌ፡ አበበ ከበደ"
                className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-semibold text-slate-700">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as 'M' | 'F')}
                  className="mt-1 w-full rounded border border-slate-200 px-2 py-1.5 text-slate-900"
                >
                  <option value="M">Male (ወንድ)</option>
                  <option value="F">Female (ሴት)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700">Age</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="mt-1 w-full rounded border border-slate-200 px-2 py-1.5 text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700">Department (የትምህርት ክፍል)</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1 w-full rounded border border-slate-200 px-2.5 py-1.5 text-slate-900"
                required
              >
                {departments.length === 0 && <option value="">Loading departments...</option>}
                {departments.map(dept => (
                  <option key={dept.id} value={dept.name}>{dept.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-semibold text-slate-700">Academic Year</label>
                {/* CHANGED: Editable number input */}
                <input
                  type="number"
                  min="1"
                  max="15"
                  value={yearOfStudy}
                  onChange={(e) => setYearOfStudy(Number(e.target.value))}
                  placeholder="e.g. 6"
                  className="mt-1 w-full rounded border border-slate-200 px-2 py-1.5 text-slate-900"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700">Dorm Block & Room</label>
                <input
                  type="text"
                  value={dormBlock}
                  onChange={(e) => setDormBlock(e.target.value)}
                  placeholder="Block 08, Room 204"
                  className="mt-1 w-full rounded border border-slate-200 px-2 py-1.5 text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700">Emergency Contact (ቤተሰብ)</label>
              <input
                type="text"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                placeholder="+251 9... (Mother/Father)"
                className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700">Blood Group</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="mt-1 w-full rounded border border-slate-200 px-2.5 py-1.5 text-slate-900"
              >
                <option value="O+">O+</option>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="AB+">AB+</option>
                <option value="O-">O-</option>
                <option value="A-">A-</option>
                <option value="B-">B-</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700">Known Allergies</label>
              <input
                type="text"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                placeholder="Penicillin, Sulfa, None"
                className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
              />
            </div>
          </div>

          {/* Immediate Triage Option */}
          <div className="rounded-lg border border-teal-100 bg-teal-50/50 p-3.5 space-y-3">
            <label className="flex items-center gap-2 font-bold text-teal-900 cursor-pointer">
              <input
                type="checkbox"
                checked={addToQueueNow}
                onChange={(e) => setAddToQueueNow(e.target.checked)}
                className="rounded accent-teal-800"
              />
              <span>{language === 'am' ? 'ወዲያውኑ ወደ ክሊኒኩ ሰልፍ (Queue) አስገባ' : 'Add directly to Triage Queue'}</span>
            </label>

            {addToQueueNow && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-700">Presenting Complaint</label>
                  <input
                    type="text"
                    value={chiefComplaint}
                    onChange={(e) => setChiefComplaint(e.target.value)}
                    placeholder="e.g. Abdominal pain, severe cough"
                    className="mt-1 w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700">Triage Priority</label>
                  {/* CHANGED: Editable input with datalist suggestions */}
                  <input
                    type="text"
                    list="triage-options"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    placeholder="e.g. CRITICAL"
                    className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-slate-900 font-semibold uppercase"
                  />
                  <datalist id="triage-options">
                    <option value="STANDARD">Standard (Green)</option>
                    <option value="URGENT">Urgent (Yellow)</option>
                    <option value="EMERGENCY">Emergency (Red)</option>
                  </datalist>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md disabled:opacity-50"
              disabled={departments.length === 0}
            >
              {language === 'am' ? 'ተማሪውን መዝገብ' : 'Complete Registration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
