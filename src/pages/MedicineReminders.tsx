import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Clock, 
  Plus, 
  Bell, 
  CheckCircle, 
  XCircle, 
  Calendar,
  AlertTriangle,
  Smile,
  Pill,
  Edit,
  Trash2
} from 'lucide-react';

const MedicineReminders: React.FC = () => {
  const { reminders, addReminder, updateReminderStatus } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReminder, setNewReminder] = useState({
    medicineName: '',
    dosage: '',
    frequency: 'daily',
    times: [''],
    startDate: '',
    endDate: '',
    consequences: ''
  });

  const handleAddTime = () => {
    setNewReminder(prev => ({
      ...prev,
      times: [...prev.times, '']
    }));
  };

  const handleTimeChange = (index: number, value: string) => {
    setNewReminder(prev => ({
      ...prev,
      times: prev.times.map((time, i) => i === index ? value : time)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filteredTimes = newReminder.times.filter(time => time !== '');
    addReminder({
      ...newReminder,
      times: filteredTimes
    });
    setNewReminder({
      medicineName: '',
      dosage: '',
      frequency: 'daily',
      times: [''],
      startDate: '',
      endDate: '',
      consequences: ''
    });
    setShowAddForm(false);
  };

  const handleStatusUpdate = (reminderId: string, timeIndex: number, taken: boolean) => {
    updateReminderStatus(reminderId, timeIndex, taken);
    
    if (taken) {
      alert("Excellent! You're following your medication schedule perfectly. Keep up the great work for your health!");
    } else {
      const reminder = reminders.find(r => r.id === reminderId);
      if (reminder) {
        alert(`Warning: Missing your ${reminder.medicineName} dose can lead to: ${reminder.consequences}`);
      }
    }
  };

  const getTodayReminders = () => {
    const today = new Date().toISOString().split('T')[0];
    return reminders.filter(reminder => {
      const startDate = new Date(reminder.startDate);
      const endDate = new Date(reminder.endDate);
      const todayDate = new Date(today);
      return todayDate >= startDate && todayDate <= endDate;
    });
  };

  const getComplianceRate = () => {
    const totalDoses = reminders.reduce((sum, reminder) => sum + reminder.taken.length, 0);
    const takenDoses = reminders.reduce((sum, reminder) => 
      sum + reminder.taken.filter(taken => taken).length, 0
    );
    return totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 0;
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Medicine Reminders</h1>
        <p className="text-xl text-gray-600">Never miss a dose with smart medication tracking</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Bell className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Active Reminders</h3>
              <p className="text-2xl font-bold text-blue-600">{reminders.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Compliance Rate</h3>
              <p className="text-2xl font-bold text-green-600">{getComplianceRate()}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Today's Doses</h3>
              <p className="text-2xl font-bold text-orange-600">
                {getTodayReminders().reduce((sum, r) => sum + r.times.length, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Your Reminders</h2>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Reminder</span>
          </button>
        </div>

        {reminders.length === 0 ? (
          <div className="text-center py-12">
            <Pill className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No reminders set</h3>
            <p className="text-gray-500">Add your first medicine reminder to get started</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reminders.map(reminder => (
              <div key={reminder.id} className="bg-gray-50 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{reminder.medicineName}</h3>
                    <p className="text-gray-600">{reminder.dosage} - {reminder.frequency}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800 transition-colors duration-200">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-800 transition-colors duration-200">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  {reminder.times.map((time, timeIndex) => (
                    <div key={timeIndex} className="bg-white rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span className="font-medium text-gray-800">{time}</span>
                        </div>
                        {reminder.taken[timeIndex] ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                      
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleStatusUpdate(reminder.id, timeIndex, true)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                            reminder.taken[timeIndex]
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-800'
                          }`}
                        >
                          <Smile className="w-4 h-4 inline mr-1" />
                          Taken
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(reminder.id, timeIndex, false)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                            !reminder.taken[timeIndex]
                              ? 'bg-red-100 text-red-800'
                              : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-800'
                          }`}
                        >
                          <AlertTriangle className="w-4 h-4 inline mr-1" />
                          Missed
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800">Important:</h4>
                      <p className="text-yellow-700 text-sm">{reminder.consequences}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add Medicine Reminder</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medicine Name
                  </label>
                  <input
                    type="text"
                    value={newReminder.medicineName}
                    onChange={(e) => setNewReminder({...newReminder, medicineName: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dosage
                  </label>
                  <input
                    type="text"
                    value={newReminder.dosage}
                    onChange={(e) => setNewReminder({...newReminder, dosage: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 500mg, 2 tablets"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Frequency
                </label>
                <select
                  value={newReminder.frequency}
                  onChange={(e) => setNewReminder({...newReminder, frequency: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="daily">Daily</option>
                  <option value="twice-daily">Twice Daily</option>
                  <option value="three-times-daily">Three Times Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Times
                </label>
                {newReminder.times.map((time, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => handleTimeChange(index, e.target.value)}
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={handleAddTime}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  + Add another time
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={newReminder.startDate}
                    onChange={(e) => setNewReminder({...newReminder, startDate: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={newReminder.endDate}
                    onChange={(e) => setNewReminder({...newReminder, endDate: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consequences of Missing Dose
                </label>
                <textarea
                  value={newReminder.consequences}
                  onChange={(e) => setNewReminder({...newReminder, consequences: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Describe what happens if this medication is missed..."
                  required
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  Add Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicineReminders;