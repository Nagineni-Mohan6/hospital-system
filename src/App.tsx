import React from 'react';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Hospitals from './pages/Hospitals';
import Medicines from './pages/Medicines';
import ReceiptScanner from './pages/ReceiptScanner';
import MedicineReminders from './pages/MedicineReminders';

function App() {
  const [currentPage, setCurrentPage] = React.useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'hospitals':
        return <Hospitals />;
      case 'medicines':
        return <Medicines />;
      case 'receipt-scanner':
        return <ReceiptScanner />;
      case 'reminders':
        return <MedicineReminders />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="container mx-auto px-4 py-8">
          {renderPage()}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
