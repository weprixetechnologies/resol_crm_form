'use client';

import { useState, useEffect } from 'react';
import { Loader2, CheckCircle2, AlertCircle, MapPin, Briefcase, Mail, Phone, Users, ShieldAlert, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';

const COUNTRIES = [
  { label: 'India', value: 'indian', code: '+91' },
  { label: 'United States', value: 'abroad', code: '+1' },
  { label: 'United Kingdom', value: 'abroad', code: '+44' },
  { label: 'Canada', value: 'abroad', code: '+1' },
  { label: 'Australia', value: 'abroad', code: '+61' },
  { label: 'United Arab Emirates', value: 'abroad', code: '+971' },
  { label: 'Singapore', value: 'abroad', code: '+65' },
  { label: 'Germany', value: 'abroad', code: '+49' },
  { label: 'France', value: 'abroad', code: '+33' },
  { label: 'Japan', value: 'abroad', code: '+81' },
  { label: 'China', value: 'abroad', code: '+86' },
  { label: 'Saudi Arabia', value: 'abroad', code: '+966' },
  { label: 'Qatar', value: 'abroad', code: '+974' },
  { label: 'Kuwait', value: 'abroad', code: '+965' },
  { label: 'Oman', value: 'abroad', code: '+968' },
  { label: 'Bahrain', value: 'abroad', code: '+973' },
  { label: 'Nepal', value: 'abroad', code: '+977' },
  { label: 'Bangladesh', value: 'abroad', code: '+880' },
  { label: 'Sri Lanka', value: 'abroad', code: '+94' },
  { label: 'Pakistan', value: 'abroad', code: '+92' },
  { label: 'Malaysia', value: 'abroad', code: '+60' },
  { label: 'Indonesia', value: 'abroad', code: '+62' },
  { label: 'Thailand', value: 'abroad', code: '+66' },
  { label: 'Vietnam', value: 'abroad', code: '+84' },
  { label: 'Philippines', value: 'abroad', code: '+63' },
  { label: 'South Korea', value: 'abroad', code: '+82' },
  { label: 'South Africa', value: 'abroad', code: '+27' },
  { label: 'Nigeria', value: 'abroad', code: '+234' },
  { label: 'Kenya', value: 'abroad', code: '+254' },
  { label: 'Egypt', value: 'abroad', code: '+20' },
  { label: 'Brazil', value: 'abroad', code: '+55' },
  { label: 'Mexico', value: 'abroad', code: '+52' },
  { label: 'Argentina', value: 'abroad', code: '+54' },
  { label: 'Italy', value: 'abroad', code: '+39' },
  { label: 'Spain', value: 'abroad', code: '+34' },
  { label: 'Netherlands', value: 'abroad', code: '+31' },
  { label: 'Switzerland', value: 'abroad', code: '+41' },
  { label: 'Sweden', value: 'abroad', code: '+46' },
  { label: 'Norway', value: 'abroad', code: '+47' },
  { label: 'Denmark', value: 'abroad', code: '+45' },
  { label: 'Finland', value: 'abroad', code: '+358' },
  { label: 'Ireland', value: 'abroad', code: '+353' },
  { label: 'Belgium', value: 'abroad', code: '+32' },
  { label: 'Austria', value: 'abroad', code: '+43' },
  { label: 'Poland', value: 'abroad', code: '+48' },
  { label: 'Russia', value: 'abroad', code: '+7' },
  { label: 'Turkey', value: 'abroad', code: '+90' },
  { label: 'Israel', value: 'abroad', code: '+972' },
  { label: 'New Zealand', value: 'abroad', code: '+64' },
  { label: 'Other / Abroad', value: 'abroad', code: '' }
];

export default function PublicForm() {
  const [selectedCountry, setSelectedCountry] = useState('India');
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
    status: 'active',
    tag1: '',
    tag2: '',
    remarks: '',
    staffcode: ''
  });

  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const savedStaffCode = localStorage.getItem('saved_staffcode');
    if (savedStaffCode) {
      setFormData(prev => ({ ...prev, staffcode: savedStaffCode }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCountryChange = (e) => {
    const countryName = e.target.value;
    setSelectedCountry(countryName);
    const countryObj = COUNTRIES.find(c => c.label === countryName);
    if (countryObj) {
      setFormData(prev => ({
        ...prev,
        region_type: countryObj.value,
        country_code: countryObj.code !== undefined ? countryObj.code : prev.country_code
      }));
    }
  };

  const handleReset = () => {
    const savedStaffCode = localStorage.getItem('saved_staffcode') || '';
    setSelectedCountry('India');
    setFormData({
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
      status: 'active',
      tag1: '',
      tag2: '',
      remarks: '',
      staffcode: savedStaffCode
    });
    setStatus('idle');
    toast.success('Form reset successfully.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email?.trim() && !formData.mobile?.trim()) {
      toast.error('Please provide at least one contact method (Email or Mobile Number).');
      return;
    }
    setStatus('submitting');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://apicrm.cursiveletters.in/api';
      const res = await fetch(`${apiUrl}/public-form/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        let errMessage = 'Submission failed';
        let errCode = null;
        if (data.error?.message) {
          errMessage = data.error.message;
          errCode = data.error.code;
        } else if (data.message) {
          errMessage = data.message;
        }
        const errorObj = new Error(errMessage);
        errorObj.code = errCode;
        throw errorObj;
      }

      if (formData.staffcode) {
        localStorage.setItem('saved_staffcode', formData.staffcode.toUpperCase());
      }

      setStatus('success');
      toast.success('Registration completed successfully!');
      setSelectedCountry('India');
      setFormData({
        name: '', email: '', mobile: '', city: '', state: '',
        designation: '', institute: '', department: '',
        region_type: 'indian', country_code: '', remarks: '', staffcode: formData.staffcode
      });
    } catch (err) {
      console.error(err);
      if (err.message === 'Customer Exist' || err.code === 'CUSTOMER_EXISTS') {
        setStatus('customer_exists');
        toast.error('Customer Exist', {
          duration: 5000,
          style: {
            background: '#fef3c7',
            color: '#92400e',
            border: '1px solid #fde68a',
          },
          iconTheme: {
            primary: '#d97706',
            secondary: '#fef3c7',
          },
        });
      } else {
        setStatus('error');
        toast.error(err.message || 'An unexpected error occurred. Please try again.', {
          duration: 5000,
          style: {
            background: '#fee2e2',
            color: '#b91c1c',
            border: '1px solid #fecaca',
          },
          iconTheme: {
            primary: '#b91c1c',
            secondary: '#fee2e2',
          },
        });
      }
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-lg w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Registration Successful</h2>
          <p className="text-slate-600 mb-6 text-sm">
            Thank you! The details have been successfully recorded in our system.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleReset}
              className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-sm text-sm"
            >
              Submit Another Registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'customer_exists') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-lg w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Customer Exist</h2>
          <p className="text-slate-600 mb-6 text-sm">
            A customer with this email address or mobile number already exists in our system.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleReset}
              className="w-full sm:w-1/2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-sm text-sm flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Form
            </button>
            <button
              onClick={() => setStatus('idle')}
              className="w-full sm:w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-xl transition-colors text-sm"
            >
              Edit Details
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-6 px-4 md:px-8">
      <div className="w-full max-w-[1400px] mx-auto">

        {/* Compact Header */}
        <div className="mb-4">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Customer Profile Form
          </h1>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Please fill out your details carefully to ensure accurate processing into RESOL CRM.
          </p>
        </div>

        {/* Compact Main Form */}
        <form onSubmit={handleSubmit} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">

          {/* Section 1: Personal Details */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 pb-2 mb-3 border-b border-slate-100 flex items-center">
              <Users className="w-4 h-4 mr-2 text-indigo-600" />
              Personal Information
            </h3>
            <div className="grid grid-cols-12 gap-3 md:gap-4 items-start">
              {/* Full Name - 25% (3/12) */}
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name <span className="text-rose-500">*</span></label>
                <input
                  type="text" name="name" required
                  value={formData.name} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>

              {/* Email Address - 30% (4/12) */}
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="email" name="email"
                    value={formData.email} onChange={handleChange}
                    className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Country Code - 12% (1.5 / 12 -> 2/12) */}
              <div className="col-span-4 sm:col-span-3 lg:col-span-1">
                <label className="block text-xs font-semibold text-slate-700 mb-1">ISD Code</label>
                <input
                  type="text" name="country_code"
                  value={formData.country_code} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-center"
                  placeholder="+91"
                />
              </div>

              {/* Mobile Number - 33% (4/12) */}
              <div className="col-span-8 sm:col-span-9 lg:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="tel" name="mobile"
                    value={formData.mobile} onChange={handleChange}
                    className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    placeholder="9876543210"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Professional Information */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 pb-2 mb-3 border-b border-slate-100 flex items-center">
              <Briefcase className="w-4 h-4 mr-2 text-indigo-600" />
              Professional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Institute / Organization</label>
                <input
                  type="text" name="institute"
                  value={formData.institute} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. University of Science"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                <input
                  type="text" name="department"
                  value={formData.department} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. Physics"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
                <input
                  type="text" name="designation"
                  value={formData.designation} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. Professor"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Location Information */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 pb-2 mb-3 border-b border-slate-100 flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-indigo-600" />
              Location Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                <div className="relative">
                  <select
                    name="country"
                    value={selectedCountry} onChange={handleCountryChange}
                    className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all appearance-none font-medium"
                  >
                    {COUNTRIES.map(c => (
                      <option key={c.label} value={c.label}>{c.label}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">State</label>
                <input
                  type="text" name="state"
                  value={formData.state} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. Delhi"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                <input
                  type="text" name="city"
                  value={formData.city} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. New Delhi"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Administrative Information & Tags */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 pb-2 mb-3 border-b border-slate-100 flex items-center">
              <ShieldAlert className="w-4 h-4 mr-2 text-indigo-600" />
              Administrative & Tag Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <div className="relative">
                  <select
                    name="status"
                    value={formData.status} onChange={handleChange}
                    className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all appearance-none font-medium"
                  >
                    <option value="active">Active</option>
                    <option value="unverified">Unverified</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tag 1</label>
                <input
                  type="text" name="tag1"
                  value={formData.tag1} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. VIP"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tag 2</label>
                <input
                  type="text" name="tag2"
                  value={formData.tag2} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="e.g. Newsletter"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-4 items-start">
              {/* Assigned Staff Code */}
              <div className="lg:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Staff Code <span className="text-rose-500">*</span></label>
                <input
                  type="text" name="staffcode" required
                  value={formData.staffcode} onChange={handleChange}
                  className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-mono uppercase tracking-widest text-base font-bold"
                  placeholder="XXXX"
                  maxLength={4}
                />
                <p className="text-[11px] text-slate-500 mt-1">Unique 4-character code assigned to your facilitator.</p>
              </div>

              {/* Remarks / Notes */}
              <div className="lg:col-span-8">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Remarks / Notes</label>
                <textarea
                  name="remarks"
                  value={formData.remarks} onChange={handleChange}
                  rows="2"
                  className="w-full h-[62px] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all resize-none"
                  placeholder="Any additional information or comments..."
                ></textarea>
              </div>
            </div>
          </div>

          {/* Submit Action Area */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={status === 'submitting'}
              className="w-full sm:w-auto h-12 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-sm transition-all disabled:opacity-70 flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Form
            </button>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto h-12 px-8 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md transition-all transform active:scale-95 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center tracking-wide"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Complete Registration'
              )}
            </button>
          </div>
        </form>

        <p className="text-center text-xs text-slate-400 mt-4">
          &copy; {new Date().getFullYear()} RESOL CRM Registration Portal. All rights reserved.
        </p>

      </div>
    </div>
  );
}
