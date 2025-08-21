import React, { useEffect, useState } from 'react';
import { LogOut, User, Settings, Bell, Home } from 'lucide-react';

const Dashboard = ({ user, onLogout }) => {
    const [userInfo, setUserInfo] = useState(null);

    // taking the data from google
    useEffect(()=>{
        const data = localStorage.getItem('user-info');
        // console.log(data)
        const userData = JSON.parse(data);
        setUserInfo(userData);
    },[])

  const handleLogout = () => {
    localStorage.removeItem('user-info');
    localStorage.removeItem('token')
    onLogout();
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation Header */}
      <header className="bg-white/70 backdrop-blur-lg shadow-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <Home className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition duration-200">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition duration-200">
                <Settings className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{userInfo?.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Logout Section */}
        <div className="mt-8 text-center">
          <button onClick={handleLogout} className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-200 transform hover:scale-105 shadow-lg">
            <LogOut className="h-5 w-5 mr-2" />
            Sign Out
          </button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
