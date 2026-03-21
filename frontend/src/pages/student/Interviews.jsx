import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { CalendarCheck, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';

const statusMap = {
  Scheduled: 'badge-yellow',
  Completed: 'badge-blue',
  Selected:  'badge-green',
  Rejected:  'badge-red',
};

const StudentInterviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [applications, setApplications] = useState([]);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [booking, setBooking] = useState(null);
  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    const [intRes, appRes] = await Promise.all([
      axios.get('/student/interviews'),
      axios.get('/student/applications')
    ]);
    setInterviews(intRes.data);
    setApplications(appRes.data.filter(a => a.status === 'Shortlisted'));
  };

  const loadSlots = async (internshipId) => {
    setSelectedInternship(internshipId);
    const res = await axios.get(`/student/interviews/slots/${internshipId}`);
    setAvailableSlots(res.data);
  };

  const bookSlot = async (slotId) => {
    setBooking(slotId);
    try {
      await axios.post('/student/interviews/book', { internshipId: selectedInternship, slotId });
      setMsg({ type: 'success', text: '✅ Interview slot booked! Check your email for confirmation.' });
      setSelectedInternship(null);
      fetchData();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Error booking slot' });
    } finally {
      setBooking(null);
      setTimeout(() => setMsg({ type: '', text: '' }), 5000);
    }
  };

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="page-header">
        <h1 className="page-title">Interviews</h1>
        <p className="page-subtitle">Book slots and track your interview schedule</p>
      </div>

      {msg.text && (
        <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'}>
          {msg.type === 'success' ? <CheckCircle size={16} className="shrink-0" /> : <AlertCircle size={16} className="shrink-0" />}
          <p>{msg.text}</p>
        </div>
      )}

      {/* Action required — shortlisted */}
      {applications.length > 0 && (
        <div className="card border-l-4 border-amber-400 dark:border-amber-600">
          <h2 className="font-bold text-slate-900 dark:text-white mb-1">⚡ Action Required</h2>
          <p className="text-sm text-slate-500 dark:text-darkmuted mb-4">
            You've been shortlisted! Book an interview slot for the following:
          </p>
          <div className="flex flex-wrap gap-3">
            {applications.map(app => {
              const hasInterview = interviews.some(i => i.internshipId?._id === app.internshipId._id);
              if (hasInterview) return null;
              return (
                <button
                  key={app._id}
                  onClick={() => loadSlots(app.internshipId._id)}
                  className="btn-primary text-sm"
                >
                  <CalendarCheck size={15} /> Book for {app.internshipId.companyName}
                </button>
              );
            })}
            {applications.every(app => interviews.some(i => i.internshipId?._id === app.internshipId._id)) && (
              <p className="text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle size={14} /> All slots booked.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Slot picker */}
      {selectedInternship && (
        <div className="card bg-indigo-50/60 dark:bg-indigo-900/10 border-indigo-200 dark:border-indigo-800 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white">Choose an Available Slot</h3>
            <button onClick={() => setSelectedInternship(null)} className="btn-ghost text-xs text-danger hover:bg-red-50 dark:hover:bg-red-900/20">
              × Cancel
            </button>
          </div>

          {availableSlots.length === 0 ? (
            <div className="empty-state py-8">
              <p className="empty-state-icon">📭</p>
              <p className="empty-state-title">No slots available right now</p>
              <p className="empty-state-desc">Ask your placement coordinator to add more slots.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {availableSlots.map(slot => (
                <div key={slot._id} className="card text-center">
                  <p className="font-bold text-slate-900 dark:text-white">
                    📅 {format(new Date(slot.date), 'dd MMM yyyy')}
                  </p>
                  <p className="text-slate-500 dark:text-darkmuted text-sm mb-4">🕐 {slot.time}</p>
                  <button
                    onClick={() => bookSlot(slot._id)}
                    disabled={booking === slot._id}
                    className="btn-primary w-full text-sm py-2"
                  >
                    {booking === slot._id ? (
                      <><span className="spinner w-3 h-3" /> Booking...</>
                    ) : 'Confirm Booking'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* My scheduled interviews */}
      <div className="card">
        <h2 className="font-bold text-slate-900 dark:text-white mb-5">My Interviews</h2>
        {interviews.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-icon">🗓️</p>
            <p className="empty-state-title">No interviews scheduled yet</p>
            <p className="empty-state-desc">Once you're shortlisted and book a slot, it'll appear here.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {interviews.map(interview => (
              <div key={interview._id} className="rounded-2xl border border-slate-100 dark:border-darkborder p-4 bg-slate-50/50 dark:bg-slate-800/30 hover:shadow-soft transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{interview.internshipId?.companyName}</h3>
                    <p className="text-sm text-slate-500 dark:text-darkmuted">{interview.internshipId?.role}</p>
                  </div>
                  <span className={statusMap[interview.status] || 'badge-gray'}>{interview.status}</span>
                </div>

                {interview.slotId && (
                  <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-300 mt-3">
                    <p>📅 {format(new Date(interview.slotId.date), 'dd MMM yyyy')}</p>
                    <p>🕐 {interview.slotId.time}</p>
                  </div>
                )}

                {interview.meetingLink && (
                  <a
                    href={interview.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex items-center gap-1.5 text-primary hover:underline text-sm font-semibold"
                  >
                    <ExternalLink size={13} /> Join Meeting
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentInterviews;
