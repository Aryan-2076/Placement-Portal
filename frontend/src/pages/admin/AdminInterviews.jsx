import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { format } from 'date-fns';

const AdminInterviews = () => {
  const [internships, setInternships] = useState([]);
  const [slots, setSlots] = useState([]);           // all created interview slots
  const [interviews, setInterviews] = useState([]); // booked interviews (student linked)
  const [slotData, setSlotData] = useState({ internshipId: '', date: '', time: '', meetingLink: '' });
  const [slotMsg, setSlotMsg] = useState({ type: '', text: '' });
  const [slotLoading, setSlotLoading] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [internshipsRes, slotsRes, interviewsRes] = await Promise.all([
        axios.get('/admin/internships'),
        axios.get('/admin/interview-slots'),
        axios.get('/admin/interviews')
      ]);
      setInternships(internshipsRes.data);
      setSlots(slotsRes.data);
      setInterviews(interviewsRes.data);
    } catch (err) {
      console.error('Failed to fetch interview data', err);
    }
  };

  const handleCreateSlot = async (e) => {
    e.preventDefault();
    setSlotLoading(true);
    setSlotMsg({ type: '', text: '' });
    try {
      await axios.post('/admin/interview-slot', slotData);
      setSlotMsg({ type: 'success', text: '✅ Interview slot created successfully! It will appear in the list below.' });
      setSlotData({ internshipId: '', date: '', time: '', meetingLink: '' });
      fetchData(); // Refresh all three lists
    } catch (err) {
      setSlotMsg({ type: 'error', text: err.response?.data?.message || '❌ Failed to create slot. Please try again.' });
    } finally {
      setSlotLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    setStatusUpdating(id);
    try {
      await axios.put(`/admin/interview/${id}/status`, { status });
      setInterviews(prev =>
        prev.map(iv => iv._id === id ? { ...iv, status } : iv)
      );
    } catch (err) {
      alert('Failed to update status. Please try again.');
    } finally {
      setStatusUpdating(null);
    }
  };

  const statusStyles = {
    Scheduled: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    Completed:  'bg-blue-100  text-blue-700  dark:bg-blue-900/30  dark:text-blue-300',
    Selected:   'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    Rejected:   'bg-red-100   text-red-700   dark:bg-red-900/30   dark:text-red-300',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold dark:text-white">Interview Management</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Schedule interview slots and track candidate statuses.
        </p>
      </div>

      {/* ── CREATE SLOT FORM ── */}
      <div className="card border-l-4 border-indigo-500">
        <h2 className="text-xl font-bold mb-1 dark:text-white">📅 Schedule an Interview Slot</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
          Created slots will appear below instantly. Shortlisted students can then book them.
        </p>

        {slotMsg.text && (
          <div className={`mb-4 p-3 rounded-lg border text-sm font-medium ${
            slotMsg.type === 'success'
              ? 'bg-green-50 border-green-300 text-green-700 dark:bg-green-900/20 dark:border-green-700 dark:text-green-300'
              : 'bg-red-50 border-red-300 text-red-700 dark:bg-red-900/20 dark:border-red-700 dark:text-red-300'
          }`}>
            {slotMsg.text}
          </div>
        )}

        <form onSubmit={handleCreateSlot} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
                Select Internship <span className="text-red-500">*</span>
              </label>
              <select
                value={slotData.internshipId}
                onChange={e => setSlotData({ ...slotData, internshipId: e.target.value })}
                className="input-field"
                required
              >
                <option value="">-- Select an Internship --</option>
                {internships.map(i => (
                  <option key={i._id} value={i._id}>
                    {i.companyName} — {i.role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
                Interview Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={slotData.date}
                onChange={e => setSlotData({ ...slotData, date: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
                Interview Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={slotData.time}
                onChange={e => setSlotData({ ...slotData, time: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
                Meeting Link (Google Meet / Zoom) <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                placeholder="https://meet.google.com/xxx-xxxx-xxx"
                value={slotData.meetingLink}
                onChange={e => setSlotData({ ...slotData, meetingLink: e.target.value })}
                className="input-field"
                required
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={slotLoading}
              className="btn-primary px-8 py-2.5 font-semibold flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {slotLoading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Scheduling...
                </>
              ) : '+ Create Slot'}
            </button>
          </div>
        </form>
      </div>

      {/* ── ALL CREATED SLOTS ── */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold dark:text-white">🗓️ Created Interview Slots</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              All slots you have scheduled — {slots.length} slot{slots.length !== 1 ? 's' : ''} total
            </p>
          </div>
        </div>

        {slots.length === 0 ? (
          <div className="text-center py-8 text-gray-400 dark:text-gray-500">
            <p className="text-3xl mb-2">📭</p>
            <p className="font-semibold">No slots created yet.</p>
            <p className="text-sm mt-1">Create a slot using the form above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800 text-left text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-4 py-3">Company / Role</th>
                  <th className="px-4 py-3">Date & Time</th>
                  <th className="px-4 py-3">Meeting Link</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-darkcard">
                {slots.map(slot => (
                  <tr key={slot._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-bold text-gray-900 dark:text-white">
                        {slot.internshipId?.companyName}
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs">
                        {slot.internshipId?.role}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-gray-700 dark:text-gray-300">
                        📅 {format(new Date(slot.date), 'dd MMM yyyy')}
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs">🕐 {slot.time}</p>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={slot.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline text-sm font-medium"
                      >
                        🔗 Join Link
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      {slot.isBooked ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                          ✓ Booked
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300">
                          ⏳ Available
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── BOOKED INTERVIEWS WITH CANDIDATES ── */}
      <div className="card">
        <div className="mb-4">
          <h2 className="text-xl font-bold dark:text-white">👤 Booked Interviews</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Interviews where students have booked a slot — {interviews.length} total
          </p>
        </div>

        {interviews.length === 0 ? (
          <div className="text-center py-8 text-gray-400 dark:text-gray-500">
            <p className="text-3xl mb-2">🙋</p>
            <p className="font-semibold">No students have booked an interview yet.</p>
            <p className="text-sm mt-1">Shortlist applicants first so they can book available slots.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800 text-left text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-4 py-3">Candidate</th>
                  <th className="px-4 py-3">Company / Role</th>
                  <th className="px-4 py-3">Schedule</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-darkcard">
                {interviews.map(interview => (
                  <tr key={interview._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-bold text-gray-900 dark:text-white">{interview.studentId?.name}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs">
                        {interview.studentId?.rollNumber} &bull; {interview.studentId?.branch}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-gray-800 dark:text-gray-200">
                        {interview.internshipId?.companyName}
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs">{interview.internshipId?.role}</p>
                    </td>
                    <td className="px-4 py-3">
                      {interview.slotId ? (
                        <>
                          <p className="font-semibold text-gray-700 dark:text-gray-300">
                            📅 {format(new Date(interview.slotId.date), 'dd MMM yyyy')}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">🕐 {interview.slotId.time}</p>
                        </>
                      ) : (
                        <span className="text-gray-400 italic text-xs">No slot info</span>
                      )}
                      {interview.meetingLink && (
                        <a
                          href={interview.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary hover:underline text-xs mt-1 block"
                        >
                          🔗 Join Meeting
                        </a>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusStyles[interview.status] || 'bg-gray-100 text-gray-600'}`}>
                        {interview.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {statusUpdating === interview._id ? (
                        <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                      ) : (
                        <select
                          value={interview.status}
                          onChange={(e) => updateStatus(interview._id, e.target.value)}
                          className="input-field py-1 px-2 text-xs w-36"
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="Completed">Completed</option>
                          <option value="Selected">✔ Select</option>
                          <option value="Rejected">✘ Reject</option>
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminInterviews;
