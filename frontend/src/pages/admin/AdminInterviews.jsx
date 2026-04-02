import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { format } from 'date-fns';

const AdminInterviews = () => {

  // 🔹 State to store data from backend APIs
  const [internships, setInternships] = useState([]); // all internships
  const [slots, setSlots] = useState([]);             // created interview slots
  const [interviews, setInterviews] = useState([]);   // booked interviews

  // 🔹 Form data for creating new slot
  const [slotData, setSlotData] = useState({
    internshipId: '',
    date: '',
    time: '',
    meetingLink: ''
  });

  // 🔹 UI states
  const [slotMsg, setSlotMsg] = useState({ type: '', text: '' }); // success/error message
  const [slotLoading, setSlotLoading] = useState(false);          // loading state for slot creation
  const [statusUpdating, setStatusUpdating] = useState(null);     // loading state for status update

  // 🔹 Runs once when component loads
  useEffect(() => {
    fetchData(); // 📡 API CALL TRIGGERED HERE
  }, []);

  // 🔹 Fetch all required data from backend
  const fetchData = async () => {
    try {
      // 📡 MULTIPLE API CALLS (PARALLEL)
      const [internshipsRes, slotsRes, interviewsRes] = await Promise.all([
        axios.get('/admin/internships'),      // get all internships
        axios.get('/admin/interview-slots'),  // get all created slots
        axios.get('/admin/interviews')        // get booked interviews
      ]);

      // 🔹 Store API data in state
      setInternships(internshipsRes.data);
      setSlots(slotsRes.data);
      setInterviews(interviewsRes.data);

    } catch (err) {
      console.error('Failed to fetch interview data', err);
    }
  };

  // 🔹 Handle form submission (Create new interview slot)
  const handleCreateSlot = async (e) => {
    e.preventDefault();
    setSlotLoading(true);
    setSlotMsg({ type: '', text: '' });

    try {
      // 📡 API CALL → Create slot
      await axios.post('/admin/interview-slot', slotData);

      // Success message
      setSlotMsg({
        type: 'success',
        text: '✅ Interview slot created successfully!'
      });

      // Reset form
      setSlotData({ internshipId: '', date: '', time: '', meetingLink: '' });

      fetchData(); // 🔄 Refresh data after creation

    } catch (err) {
      // Error handling
      setSlotMsg({
        type: 'error',
        text: err.response?.data?.message || '❌ Failed to create slot.'
      });
    } finally {
      setSlotLoading(false);
    }
  };

  // 🔹 Update interview status (Selected / Rejected etc.)
  const updateStatus = async (id, status) => {
    setStatusUpdating(id);

    try {
      // 📡 API CALL → Update interview status
      await axios.put(`/admin/interview/${id}/status`, { status });

      // Update UI without refetching
      setInterviews(prev =>
        prev.map(iv => iv._id === id ? { ...iv, status } : iv)
      );

    } catch (err) {
      alert('Failed to update status');
    } finally {
      setStatusUpdating(null);
    }
  };

  // 🔹 Styles for different statuses
  const statusStyles = {
    Scheduled: 'bg-yellow-100 text-yellow-700',
    Completed: 'bg-blue-100 text-blue-700',
    Selected: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-8">

      {/* 🔹 COMPONENT: HEADER */}
      <div>
        <h1>Interview Management</h1>
        <p>Schedule slots and track candidates</p>
      </div>

      {/* 🔹 COMPONENT: CREATE SLOT FORM */}
      <form onSubmit={handleCreateSlot}>

        {/* Internship Dropdown (data from API) */}
        <select
          value={slotData.internshipId}
          onChange={e => setSlotData({ ...slotData, internshipId: e.target.value })}
        >
          <option value="">Select Internship</option>
          {internships.map(i => (
            <option key={i._id} value={i._id}>
              {i.companyName} — {i.role}
            </option>
          ))}
        </select>

        {/* Date Input */}
        <input
          type="date"
          value={slotData.date}
          onChange={e => setSlotData({ ...slotData, date: e.target.value })}
        />

        {/* Time Input */}
        <input
          type="time"
          value={slotData.time}
          onChange={e => setSlotData({ ...slotData, time: e.target.value })}
        />

        {/* Meeting Link */}
        <input
          type="url"
          value={slotData.meetingLink}
          onChange={e => setSlotData({ ...slotData, meetingLink: e.target.value })}
        />

        <button type="submit">
          {slotLoading ? 'Scheduling...' : 'Create Slot'}
        </button>
      </form>

      {/* 🔹 COMPONENT: CREATED SLOTS TABLE */}
      <div>
        {slots.map(slot => (
          <div key={slot._id}>
            <p>{slot.internshipId?.companyName}</p>
            <p>{format(new Date(slot.date), 'dd MMM yyyy')}</p>
            <a href={slot.meetingLink}>Join</a>
          </div>
        ))}
      </div>

      {/* 🔹 COMPONENT: BOOKED INTERVIEWS TABLE */}
      <div>
        {interviews.map(interview => (
          <div key={interview._id}>

            {/* Candidate Info */}
            <p>{interview.studentId?.name}</p>

            {/* Internship Info */}
            <p>{interview.internshipId?.companyName}</p>

            {/* Date + Time */}
            <p>{format(new Date(interview.slotId?.date), 'dd MMM yyyy')}</p>

            {/* Status */}
            <span className={statusStyles[interview.status]}>
              {interview.status}
            </span>

            {/* Update Status Dropdown */}
            <select
              value={interview.status}
              onChange={(e) => updateStatus(interview._id, e.target.value)}
            >
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminInterviews;