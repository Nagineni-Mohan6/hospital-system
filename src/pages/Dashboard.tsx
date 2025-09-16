import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, 
  ShoppingCart, 
  MapPin, 
  Clock, 
  TrendingUp,
  Heart,
  Pill,
  Users
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { cart, reminders } = useApp();

  const stats = [
    {
      title: 'Upcoming Appointments',
      value: '3',
      icon: Calendar,
      color: 'bg-blue-500',
      change: '+2 this week'
    },
    {
      title: 'Cart Items',
      value: cart.length.toString(),
      icon: ShoppingCart,
      color: 'bg-green-500',
      change: `$${cart.reduce((sum, item) => sum + (item.medicine.price * item.quantity), 0).toFixed(2)} total`
    },
    {
      title: 'Active Reminders',
      value: reminders.length.toString(),
      icon: Clock,
      color: 'bg-purple-500',
      change: 'Next in 2 hours'
    },
    {
      title: 'Health Score',
      value: '85%',
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: '+5% this month'
    }
  ];

  const recentActivities = [
    { action: 'Booked appointment', detail: 'Dr. Smith - Cardiology', time: '2 hours ago', icon: Calendar },
    { action: 'Added to cart', detail: 'Paracetamol 500mg', time: '4 hours ago', icon: ShoppingCart },
    { action: 'Medicine taken', detail: 'Morning dose completed', time: '6 hours ago', icon: Pill },
    { action: 'Reminder set', detail: 'Evening medication', time: '1 day ago', icon: Clock }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to Smart Healthcare</h1>
        <p className="text-xl text-gray-600">Your comprehensive health management dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                </div>
              </div>
              <p className="text-sm text-green-600 font-medium">{stat.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Heart className="w-6 h-6 text-red-500 mr-2" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-blue-50 hover:bg-blue-100 p-4 rounded-lg transition-colors duration-200 text-left">
              <MapPin className="w-8 h-8 text-blue-600 mb-2" />
              <h3 className="font-semibold text-gray-800">Find Hospitals</h3>
              <p className="text-sm text-gray-600">Locate nearby healthcare</p>
            </button>
            <button className="bg-green-50 hover:bg-green-100 p-4 rounded-lg transition-colors duration-200 text-left">
              <Pill className="w-8 h-8 text-green-600 mb-2" />
              <h3 className="font-semibold text-gray-800">Order Medicines</h3>
              <p className="text-sm text-gray-600">Quick prescription refill</p>
            </button>
            <button className="bg-purple-50 hover:bg-purple-100 p-4 rounded-lg transition-colors duration-200 text-left">
              <Clock className="w-8 h-8 text-purple-600 mb-2" />
              <h3 className="font-semibold text-gray-800">Set Reminders</h3>
              <p className="text-sm text-gray-600">Never miss a dose</p>
            </button>
            <button className="bg-orange-50 hover:bg-orange-100 p-4 rounded-lg transition-colors duration-200 text-left">
              <Users className="w-8 h-8 text-orange-600 mb-2" />
              <h3 className="font-semibold text-gray-800">Book Appointment</h3>
              <p className="text-sm text-gray-600">Schedule with doctors</p>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.detail}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Your Health Journey</h2>
          <p className="text-xl mb-6">Stay on top of your health with our comprehensive tracking system</p>
          <div className="flex justify-center space-x-8">
            <div className="text-center">
              <p className="text-3xl font-bold">95%</p>
              <p className="text-sm opacity-90">Medication Adherence</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">12</p>
              <p className="text-sm opacity-90">Appointments This Year</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">8.5</p>
              <p className="text-sm opacity-90">Health Score</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;