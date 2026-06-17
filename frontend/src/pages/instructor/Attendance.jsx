// src/pages/instructor/Attendance.jsx
import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const Attendance = () => {
  const [selectedDate, setSelectedDate] = useState('2024-04-28');
  const [attendance, setAttendance] = useState([
    {
      id: 1,
      studentName: 'John Doe',
      email: 'john@example.com',
      present: true
    },
    {
      id: 2,
      studentName: 'Jane Smith',
      email: 'jane@example.com',
      present: true
    },
    {
      id: 3,
      studentName: 'Mike Johnson',
      email: 'mike@example.com',
      present: false
    },
    {
      id: 4,
      studentName: 'Sarah Williams',
      email: 'sarah@example.com',
      present: true
    },
    {
      id: 5,
      studentName: 'Tom Brown',
      email: 'tom@example.com',
      present: false
    }
  ]);

  const toggleAttendance = (id) => {
    setAttendance(
      attendance.map(record =>
        record.id === id ? { ...record, present: !record.present } : record
      )
    );
  };

  const presentCount = attendance.filter(r => r.present).length;
  const totalStudents = attendance.length;
  const attendancePercentage = Math.round((presentCount / totalStudents) * 100);

  const handleSaveAttendance = () => {
    console.log('Attendance saved for', selectedDate);
    // API call here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">📋 Mark Attendance</h1>

        {/* Date Selector */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2.5 border-2 border-gray-200 rounded-lg"
              />
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-1">Attendance Rate</div>
              <div className="text-4xl font-bold text-green-600">
                {attendancePercentage}%
              </div>
              <div className="text-sm text-gray-600">
                {presentCount} of {totalStudents} present
              </div>
            </div>
          </div>
        </Card>

        {/* Attendance List */}
        <Card>
          <h2 className="text-2xl font-bold mb-6">Class: React Mastery 2024</h2>
          <div className="space-y-3">
            {attendance.map(record => (
              <div
                key={record.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <h3 className="font-bold">{record.studentName}</h3>
                  <p className="text-gray-600 text-sm">{record.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={record.present ? 'success' : 'danger'}>
                    {record.present ? '✓ Present' : '✗ Absent'}
                  </Badge>
                  <button
                    onClick={() => toggleAttendance(record.id)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      record.present
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                    }`}
                  >
                    {record.present ? 'Mark Absent' : 'Mark Present'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Save Button */}
        <Button fullWidth size="lg" onClick={handleSaveAttendance}>
          Save Attendance
        </Button>
      </div>
    </div>
  );
};

export default Attendance;
