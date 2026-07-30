'use client';

import { useState, useEffect } from 'react';
import { Loader2, CheckCircle2, AlertCircle, MapPin, Briefcase, Mail, Phone, Users, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PublicForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    city: '',
    state: '',
    designation: '',
    institute: '',
    department: '',
    region_type: 'indian',
    country_code: '',
    remarks: '',
    staffcode: ''
  });

  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  useEffect(() => {
    // Load saved staffcode from localStorage on mount
    const savedStaffCode = localStorage.getItem('saved_staffcode');
    if (savedStaffCode) {
      setFormData(prev => ({ ...prev, staffcode: savedStaffCode }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const res = await fetch(`${apiUrl}/public-form/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        // Find deep error message if it's an array or nested object
        let errMessage = 'Submission failed';
        if (data.error?.message) {
          errMessage = data.error.message;
        } else if (data.message) {
          errMessage = data.message;
        }
        
        throw new Error(errMessage);
      }

      // Save staffcode to localStorage
      if (formData.staffcode) {
        localStorage.setItem('saved_staffcode', formData.staffcode.toUpperCase());
      }

      setStatus('success');
      toast.success('Registration completed successfully!');
      // Reset form but preserve the staffcode
      setFormData({
        name: '', email: '', mobile: '', city: '', state: '', 
        designation: '', institute: '', department: '', 
        region_type: 'indian', country_code: '', remarks: '', staffcode: formData.staffcode
      });
    } catch (err) {
      console.error(err);
      setStatus('error');
      toast.error(err.message || 'An unexpected error occurred. Please try again.', {
        duration: 5000,
        style: {
          background: '#fee2e2', // rose-100
          color: '#b91c1c', // rose-700
          border: '1px solid #fecaca', // rose-200
        },
        iconTheme: {
          primary: '#b91c1c',
          secondary: '#fee2e2',
        },
      });
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-lg w-full bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Registration Successful</h2>
          <p className="text-slate-600 mb-8 text-lg">
            Thank you! The details have been successfully recorded in our system.
          </p>
          <button 
            onClick={() => setStatus('idle')}
            className="w-full bg-slate-900 text-white font-semibold py-4 px-6 rounded-xl hover:bg-slate-800 transition-colors shadow-lg"
          >
            Submit Another Registration
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-10 px-4 md:px-8">
      
      <div className="w-full">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Partner Registration
          </h1>
          <p className="text-base text-slate-500">
            Please fill out your professional details carefully to ensure accurate processing into our CRM system.
          </p>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          
          {/* Form Sections */}
          <div className="space-y-12">
            
            {/* Personal Details */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-3 text-indigo-500" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name <span className="text-rose-500">*</span></label>
                  <input 
                    type="text" name="name" required
                    value={formData.name} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-slate-400" />
                    </div>
                    <input 
                      type="email" name="email" 
                      value={formData.email} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1/3">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Code</label>
                    <input 
                      type="text" name="country_code" 
                      value={formData.country_code} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                      placeholder="+91"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Mobile Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone className="w-5 h-5 text-slate-400" />
                      </div>
                      <input 
                        type="tel" name="mobile" 
                        value={formData.mobile} onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                        placeholder="9876543210"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Details */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center">
                <Briefcase className="w-6 h-6 mr-3 text-indigo-500" />
                Professional Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Institute / Organization</label>
                  <input 
                    type="text" name="institute" 
                    value={formData.institute} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="e.g. University of Science"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Department</label>
                  <input 
                    type="text" name="department" 
                    value={formData.department} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="e.g. Physics"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Designation</label>
                  <input 
                    type="text" name="designation" 
                    value={formData.designation} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="e.g. Professor"
                  />
                </div>
              </div>
            </div>

            {/* Location Details */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-indigo-500" />
                Location Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Region</label>
                  <div className="relative">
                    <select 
                      name="region_type" 
                      value={formData.region_type} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all appearance-none font-medium"
                    >
                      <option value="indian">Indian</option>
                      <option value="abroad">Abroad</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">State</label>
                  <input 
                    type="text" name="state" 
                    value={formData.state} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="e.g. Delhi"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                  <input 
                    type="text" name="city" 
                    value={formData.city} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="e.g. New Delhi"
                  />
                </div>
              </div>
            </div>

            {/* Administrative */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center">
                <ShieldAlert className="w-6 h-6 mr-3 text-indigo-500" />
                Administrative
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Assigned Staff Code <span className="text-rose-500">*</span></label>
                  <input 
                    type="text" name="staffcode" required
                    value={formData.staffcode} onChange={handleChange}
                    className="w-full md:w-1/3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-mono uppercase tracking-widest text-lg"
                    placeholder="XXXX"
                    maxLength={4}
                  />
                  <p className="text-sm text-slate-500 mt-2">Enter the unique 4-character code assigned to your facilitator.</p>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Remarks / Notes</label>
                  <textarea 
                    name="remarks" 
                    value={formData.remarks} onChange={handleChange}
                    rows="3"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all resize-none"
                    placeholder="Any additional information or comments..."
                  ></textarea>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-end">
            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className="w-full md:w-auto px-10 py-4 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl font-bold shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center text-lg tracking-wide"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Complete Registration'
              )}
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-slate-400 mt-10">
          &copy; {new Date().getFullYear()} Partner Registration Portal. All rights reserved.
        </p>

      </div>
    </div>
  );
}
