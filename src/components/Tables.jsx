import React, { useState } from 'react';

// Reusable Appointments Table Component
export const AppointmentsTable = ({ appointments = [], onSelectAppointment }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'asc' });
  const [filter, setFilter] = useState('all');

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === 'completed') return apt.status === 'completed';
    if (filter === 'pending') return apt.status === 'pending';
    if (filter === 'cancelled') return apt.status === 'cancelled';
    return true;
  });

  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    if (sortConfig.direction === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    }
    return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
  });

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800',
      scheduled: 'bg-blue-100 text-blue-800'
    };
    return statusConfig[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Appointments</h3>
        <div className="flex gap-2">
          {['all', 'pending', 'completed', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === status
                  ? 'bg-teal-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-teal-500 to-green-500 text-white">
            <tr>
              <th
                className="px-6 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                onClick={() => handleSort('date')}
              >
                Date {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
              </th>
              <th
                className="px-6 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                onClick={() => handleSort('doctor')}
              >
                Doctor {sortConfig.key === 'doctor' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
              </th>
              <th className="px-6 py-3 text-left font-semibold">Reason</th>
              <th className="px-6 py-3 text-left font-semibold">Time</th>
              <th
                className="px-6 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                onClick={() => handleSort('status')}
              >
                Status {sortConfig.key === 'status' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
              </th>
              <th className="px-6 py-3 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedAppointments.length > 0 ? (
              sortedAppointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-800 font-medium">{apt.date}</td>
                  <td className="px-6 py-4 text-gray-700">{apt.doctor}</td>
                  <td className="px-6 py-4 text-gray-700">{apt.reason}</td>
                  <td className="px-6 py-4 text-gray-700">{apt.time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(apt.status)}`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onSelectAppointment(apt)}
                      className="text-teal-500 hover:text-teal-700 font-semibold transition-colors"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                  No appointments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Medical Records Table with Expandable Rows
export const MedicalRecordsTable = ({ records = [], onViewDetails }) => {
  const [expandedRow, setExpandedRow] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const sortedRecords = [...records].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    if (sortConfig.direction === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    }
    return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
  });

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const toggleRow = (recordId) => {
    setExpandedRow(expandedRow === recordId ? null : recordId);
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800">Medical Records</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">Record Type</th>
              <th
                className="px-6 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                onClick={() => handleSort('date')}
              >
                Date {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
              </th>
              <th className="px-6 py-3 text-left font-semibold">Provider</th>
              <th className="px-6 py-3 text-left font-semibold">Summary</th>
              <th className="px-6 py-3 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {sortedRecords.map((record) => (
              <React.Fragment key={record.id}>
                <tr
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => toggleRow(record.id)}
                >
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                      {record.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-800 font-medium">{record.date}</td>
                  <td className="px-6 py-4 text-gray-700">{record.provider}</td>
                  <td className="px-6 py-4 text-gray-700 truncate max-w-xs">{record.summary}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleRow(record.id);
                      }}
                      className="text-blue-500 hover:text-blue-700 font-semibold transition-colors"
                    >
                      {expandedRow === record.id ? '▼' : '▶'}
                    </button>
                  </td>
                </tr>

                {expandedRow === record.id && (
                  <tr className="bg-blue-50 border-b border-gray-200">
                    <td colSpan="5" className="px-6 py-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-3">Record Details</h4>
                          <div className="space-y-2 text-sm">
                            <p><span className="font-medium text-gray-700">Type:</span> {record.type}</p>
                            <p><span className="font-medium text-gray-700">Date:</span> {record.date}</p>
                            <p><span className="font-medium text-gray-700">Provider:</span> {record.provider}</p>
                            <p><span className="font-medium text-gray-700">Diagnosis:</span> {record.diagnosis || 'N/A'}</p>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-3">Full Details</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">{record.fullDetails || record.summary}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-3">
                        <button
                          onClick={() => onViewDetails(record)}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold text-sm"
                        >
                          Download PDF
                        </button>
                        <button
                          className="px-4 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors font-semibold text-sm"
                        >
                          Share with Doctor
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {records.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-gray-500">No medical records found</p>
        </div>
      )}
    </div>
  );
};

// Prescription Table
export const PrescriptionTable = ({ prescriptions = [], onDispense, onVerify }) => {
  const [filter, setFilter] = useState('pending');

  const filteredPrescriptions = prescriptions.filter((p) => {
    if (filter === 'pending') return p.status === 'pending';
    if (filter === 'dispensed') return p.status === 'dispensed';
    return true;
  });

  const getStatusColor = (status) => {
    return status === 'dispensed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800';
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Prescriptions</h3>
        <div className="flex gap-2">
          {['pending', 'dispensed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === status
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">Patient</th>
              <th className="px-6 py-3 text-left font-semibold">Drug</th>
              <th className="px-6 py-3 text-left font-semibold">Dosage</th>
              <th className="px-6 py-3 text-left font-semibold">Doctor</th>
              <th className="px-6 py-3 text-left font-semibold">Status</th>
              <th className="px-6 py-3 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredPrescriptions.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-800 font-medium">{p.patientName}</td>
                <td className="px-6 py-4 text-gray-700">{p.drugName}</td>
                <td className="px-6 py-4 text-gray-700">{p.dosage}</td>
                <td className="px-6 py-4 text-gray-700">{p.doctorName}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(p.status)}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  {p.status === 'pending' && (
                    <>
                      <button
                        onClick={() => onDispense(p)}
                        className="text-green-500 hover:text-green-700 font-semibold"
                      >
                        Dispense
                      </button>
                      <button
                        onClick={() => onVerify(p)}
                        className="text-blue-500 hover:text-blue-700 font-semibold"
                      >
                        Verify QR
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentsTable;
