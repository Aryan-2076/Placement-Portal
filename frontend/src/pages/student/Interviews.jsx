import React, { useEffect, useState } from 'react';
// React hooks: state + lifecycle

import axios from 'axios';
// backend API calls

import { format } from 'date-fns';
// date format karne ke liye

import { CalendarCheck, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';
// UI icons

// interview status ke badges
const statusMap = {
  Scheduled: 'badge-yellow',
  Completed: 'badge-blue',
  Selected: 'badge-green',
  Rejected: 'badge-red',
};

const StudentInterviews = () => {

  // interviews list
  const [interviews, setInterviews] = useState([]);

  // shortlisted applications
  const [applications, setApplications] = useState([]);

  // kaunsa internship select hua (slot booking ke liye)
  const [selectedInternship, setSelectedInternship] = useState(null);

  // available interview slots
  const [availableSlots, setAvailableSlots] = useState([]);

  // kaunsa slot book ho raha hai (loading)
  const [booking, setBooking] = useState(null);

  // success/error message
  const [msg, setMsg] = useState({ type: '', text: '' });

  // page load par data fetch
  useEffect(() => { fetchData(); }, []);

  // interviews + applications fetch
  const fetchData = async () => {

    // dono APIs ek saath call ho rahi hain
    const [intRes, appRes] = await Promise.all([
      axios.get('/student/interviews'),
      axios.get('/student/applications')
    ]);

    setInterviews(intRes.data); // interviews store

    // sirf shortlisted applications filter
    setApplications(appRes.data.filter(a => a.status === 'Shortlisted'));
  };

  // slots load karna (jab user book pe click kare)
  const loadSlots = async (internshipId) => {

    setSelectedInternship(internshipId); // selected internship set

    const res = await axios.get(`/student/interviews/slots/${internshipId}`);
    setAvailableSlots(res.data); // slots store
  };

  // slot book karna
  const bookSlot = async (slotId) => {

    setBooking(slotId); // loading start

    try {
      // booking API
      await axios.post('/student/interviews/book', {
        internshipId: selectedInternship,
        slotId
      });

      // success message
      setMsg({ type: 'success', text: '✅ Interview slot booked!' });

      setSelectedInternship(null); // reset UI
      fetchData(); // refresh data

    } catch (err) {

      // error message
      setMsg({ type: 'error', text: err.response?.data?.message || 'Error booking slot' });

    } finally {
      setBooking(null); // loading stop

      // message auto remove
      setTimeout(() => setMsg({ type: '', text: '' }), 5000);
    }
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="page-header">
        <h1>Interviews</h1>
        <p>Book slots and track interviews</p>
      </div>

      {/* message */}
      {msg.text && <p>{msg.text}</p>}

      {/* shortlisted actions */}
      {applications.length > 0 && (

        <div>
          <h2>Action Required</h2>

          {applications.map(app => {

            // check agar already interview booked hai
            const hasInterview = interviews.some(
              i => i.internshipId?._id === app.internshipId._id
            );

            if (hasInterview) return null;

            return (
              <button
                key={app._id}
                onClick={() => loadSlots(app.internshipId._id)}
              >
                Book for {app.internshipId.companyName}
              </button>
            );
          })}
        </div>
      )}

      {/* slot selection */}
      {selectedInternship && (

        <div>
          <h3>Choose Slot</h3>

          {availableSlots.map(slot => (

            <div key={slot._id}>
              <p>{format(new Date(slot.date), 'dd MMM yyyy')}</p>
              <p>{slot.time}</p>

              <button onClick={() => bookSlot(slot._id)}>
                Book
              </button>
            </div>
          ))}
        </div>
      )}

      {/* interview list */}
      <div>
        <h2>My Interviews</h2>

        {interviews.map(interview => (

          <div key={interview._id}>

            <h3>{interview.internshipId?.companyName}</h3>
            <p>{interview.internshipId?.role}</p>

            {/* status */}
            <span>{interview.status}</span>

            {/* date + time */}
            {interview.slotId && (
              <p>
                {format(new Date(interview.slotId.date), 'dd MMM yyyy')} - {interview.slotId.time}
              </p>
            )}

            {/* meeting link */}
            {interview.meetingLink && (
              <a href={interview.meetingLink}>Join Meeting</a>
            )}

          </div>
        ))}

      </div>
    </div>
  );
};

export default StudentInterviews;