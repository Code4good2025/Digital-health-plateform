import React, { useRef, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Reusable Chart Component for health metrics
export const HealthMetricsChart = ({ data, type = 'line', title = 'Health Metrics' }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current && window.gsap) {
      window.gsap.fromTo(
        chartRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }
      );
    }
  }, [data]);

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-96 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No data available for {title}</p>
      </div>
    );
  }

  return (
    <div
      ref={chartRef}
      className="w-full bg-white rounded-lg shadow-lg p-6 border-l-4 border-teal-500 hover:shadow-xl transition-shadow"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        {type === 'line' && (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E3A8A',
                border: 'none',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#1DB954"
              strokeWidth={2}
              dot={{ fill: '#0D9488', r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        )}
        {type === 'bar' && (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E3A8A',
                border: 'none',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Bar dataKey="value" fill="#0D9488" radius={[8, 8, 0, 0]} />
          </BarChart>
        )}
        {type === 'pie' && (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              <Cell fill="#1E3A8A" />
              <Cell fill="#0D9488" />
              <Cell fill="#1DB954" />
              <Cell fill="#28A745" />
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E3A8A',
                border: 'none',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

// Blood pressure chart
export const BloodPressureChart = ({ systolic = [], diastolic = [] }) => {
  const data = systolic.map((value, index) => ({
    time: `${index * 6}h`,
    systolic: value,
    diastolic: diastolic[index] || 0
  }));

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Blood Pressure Monitor</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis stroke="#666" />
          <YAxis stroke="#666" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E3A8A',
              border: 'none',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="systolic" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="diastolic" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// Heart rate chart
export const HeartRateChart = ({ data }) => {
  const chartData = data || [
    { time: '00:00', rate: 72 },
    { time: '04:00', rate: 68 },
    { time: '08:00', rate: 75 },
    { time: '12:00', rate: 80 },
    { time: '16:00', rate: 78 },
    { time: '20:00', rate: 74 }
  ];

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 border-l-4 border-pink-500">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Heart Rate Monitor</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis stroke="#666" />
          <YAxis stroke="#666" domain={[60, 100]} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E3A8A',
              border: 'none',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value) => `${value} bpm`}
          />
          <Line
            type="monotone"
            dataKey="rate"
            stroke="#EC4899"
            strokeWidth={2}
            dot={{ fill: '#EC4899', r: 5 }}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// Appointment trends
export const AppointmentTrendsChart = ({ data }) => {
  const chartData = data || [
    { week: 'Week 1', scheduled: 12, completed: 10, cancelled: 2 },
    { week: 'Week 2', scheduled: 15, completed: 13, cancelled: 2 },
    { week: 'Week 3', scheduled: 18, completed: 16, cancelled: 2 },
    { week: 'Week 4', scheduled: 20, completed: 19, cancelled: 1 }
  ];

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Appointment Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis stroke="#666" dataKey="week" />
          <YAxis stroke="#666" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E3A8A',
              border: 'none',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Legend />
          <Bar dataKey="scheduled" fill="#3B82F6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="completed" fill="#10B981" radius={[8, 8, 0, 0]} />
          <Bar dataKey="cancelled" fill="#EF4444" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Prescription trends
export const PrescriptionChart = ({ data }) => {
  const chartData = data || [
    { drug: 'Ibuprofen', issued: 45 },
    { drug: 'Metformin', issued: 38 },
    { drug: 'Lisinopril', issued: 32 },
    { drug: 'Atorvastatin', issued: 28 },
    { drug: 'Amoxicillin', issued: 25 }
  ];

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 border-l-4 border-amber-500">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Top Prescribed Drugs</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" stroke="#666" />
          <YAxis dataKey="drug" type="category" stroke="#666" width={100} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E3A8A',
              border: 'none',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Bar dataKey="issued" fill="#F59E0B" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Disease distribution (Ministry)
export const DiseaseDistributionChart = ({ data }) => {
  const chartData = data || [
    { name: 'Hypertension', value: 35 },
    { name: 'Diabetes', value: 28 },
    { name: 'Malaria', value: 18 },
    { name: 'COVID-19', value: 12 },
    { name: 'Other', value: 7 }
  ];

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 border-l-4 border-emerald-500">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Disease Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            <Cell fill="#1E3A8A" />
            <Cell fill="#0D9488" />
            <Cell fill="#1DB954" />
            <Cell fill="#F59E0B" />
            <Cell fill="#EF4444" />
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E3A8A',
              border: 'none',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value) => `${value}%`}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HealthMetricsChart;
