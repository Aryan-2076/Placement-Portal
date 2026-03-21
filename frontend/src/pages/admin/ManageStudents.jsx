import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, Github, Linkedin, ExternalLink } from 'lucide-react';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [cgpaFilter, setCgpaFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const allBranches = ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE'];

  useEffect(() => {
    axios.get('/admin/students').then(res => setStudents(res.data)).finally(() => setLoading(false));
  }, []);

  const filteredStudents = students.filter(s => {
    const matchesSearch =
      s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBranch = branchFilter ? s.branch === branchFilter : true;
    const matchesCgpa = cgpaFilter ? s.cgpa >= parseFloat(cgpaFilter) : true;
    return matchesSearch && matchesBranch && matchesCgpa;
  });

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <span className="spinner w-8 h-8 border-primary text-primary" />
    </div>
  );

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="page-header">
        <h1 className="page-title">Student Database</h1>
        <p className="page-subtitle">{students.length} registered students — filter and explore profiles</p>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search name, roll no, email..."
              className="input-field pl-10 text-sm"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <select
            className="input-field text-sm"
            value={branchFilter}
            onChange={e => setBranchFilter(e.target.value)}
          >
            <option value="">All Branches</option>
            {allBranches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500 dark:text-darkmuted whitespace-nowrap">Min CGPA:</span>
            <input
              type="number" step="0.1" min="0" max="10"
              placeholder="e.g. 8.0"
              className="input-field text-sm"
              value={cgpaFilter}
              onChange={e => setCgpaFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="card empty-state">
          <p className="empty-state-icon">🔍</p>
          <p className="empty-state-title">No students match your filters</p>
          <p className="empty-state-desc">Try adjusting the search or filter criteria.</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-500 dark:text-darkmuted px-1">
            Showing {filteredStudents.length} of {students.length} students
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredStudents.map(student => (
              <div key={student._id} className="card flex flex-col justify-between hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200">
                {/* Header */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-2xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                      <span className="text-primary font-extrabold text-base">{student.name?.[0]?.toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{student.name}</p>
                      <p className="text-xs text-slate-400 dark:text-darkmuted">{student.rollNumber || 'No roll no'}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-darkmuted mb-3">{student.email}</p>

                  {/* Tag chips */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {student.cgpa && (
                      <span className="badge-indigo">CGPA {student.cgpa}</span>
                    )}
                    {student.branch && (
                      <span className="badge-blue">{student.branch}</span>
                    )}
                    {student.graduationYear && (
                      <span className="badge-gray">Class of {student.graduationYear}</span>
                    )}
                  </div>

                  {/* Skills */}
                  {student.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-1">
                      {student.skills.slice(0, 4).map((skill, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300">
                          {skill}
                        </span>
                      ))}
                      {student.skills.length > 4 && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400">
                          +{student.skills.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer links */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-darkborder flex items-center gap-3">
                  {student.github && (
                    <a href={student.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white font-medium transition-colors">
                      <Github size={13} /> GitHub
                    </a>
                  )}
                  {student.linkedin && (
                    <a href={student.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium">
                      <Linkedin size={13} /> LinkedIn
                    </a>
                  )}
                  {student.resume && (
                    <a href={student.resume} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-primary hover:underline font-medium ml-auto">
                      <ExternalLink size={12} /> Resume
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ManageStudents;
