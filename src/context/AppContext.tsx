import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: string;
  rating: number;
  specialties: string[];
  phone: string;
}

interface Medicine {
  id: string;
  name: string;
  price: number;
  description: string;
  inStock: boolean;
  category: string;
}

interface Reminder {
  id: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  times: string[];
  startDate: string;
  endDate: string;
  taken: boolean[];
  consequences: string;
}

interface AppContextType {
  hospitals: Hospital[];
  medicines: Medicine[];
  reminders: Reminder[];
  cart: { medicine: Medicine; quantity: number }[];
  addToCart: (medicine: Medicine, quantity: number) => void;
  removeFromCart: (medicineId: string) => void;
  addReminder: (reminder: Omit<Reminder, 'id' | 'taken'>) => void;
  updateReminderStatus: (reminderId: string, timeIndex: number, taken: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<{ medicine: Medicine; quantity: number }[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);

  const hospitals: Hospital[] = [
    {
      id: '1',
      name: 'City General Hospital',
      address: '123 Main St, Downtown',
      distance: '2.5 km',
      rating: 4.5,
      specialties: ['Cardiology', 'Neurology', 'Emergency'],
      phone: '+1-555-0123'
    },
    {
      id: '2',
      name: 'St. Mary Medical Center',
      address: '456 Oak Ave, Midtown',
      distance: '3.8 km',
      rating: 4.3,
      specialties: ['Pediatrics', 'Orthopedics', 'Oncology'],
      phone: '+1-555-0456'
    },
    {
      id: '3',
      name: 'Regional Health Institute',
      address: '789 Pine Rd, Uptown',
      distance: '5.2 km',
      rating: 4.7,
      specialties: ['Surgery', 'Radiology', 'Internal Medicine'],
      phone: '+1-555-0789'
    }
  ];

  const medicines: Medicine[] = [
    {
      id: '1',
      name: 'Paracetamol 500mg',
      price: 12.99,
      description: 'Pain relief and fever reducer',
      inStock: true,
      category: 'Pain Relief'
    },
    {
      id: '2',
      name: 'Amoxicillin 250mg',
      price: 24.50,
      description: 'Antibiotic for bacterial infections',
      inStock: true,
      category: 'Antibiotics'
    },
    {
      id: '3',
      name: 'Lisinopril 10mg',
      price: 18.75,
      description: 'Blood pressure medication',
      inStock: false,
      category: 'Cardiovascular'
    },
    {
      id: '4',
      name: 'Metformin 500mg',
      price: 15.30,
      description: 'Diabetes medication',
      inStock: true,
      category: 'Diabetes'
    }
  ];

  const addToCart = (medicine: Medicine, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.medicine.id === medicine.id);
      if (existing) {
        return prev.map(item =>
          item.medicine.id === medicine.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { medicine, quantity }];
    });
  };

  const removeFromCart = (medicineId: string) => {
    setCart(prev => prev.filter(item => item.medicine.id !== medicineId));
  };

  const addReminder = (reminder: Omit<Reminder, 'id' | 'taken'>) => {
    const newReminder: Reminder = {
      ...reminder,
      id: Date.now().toString(),
      taken: new Array(reminder.times.length).fill(false)
    };
    setReminders(prev => [...prev, newReminder]);
  };

  const updateReminderStatus = (reminderId: string, timeIndex: number, taken: boolean) => {
    setReminders(prev =>
      prev.map(reminder =>
        reminder.id === reminderId
          ? {
              ...reminder,
              taken: reminder.taken.map((status, index) =>
                index === timeIndex ? taken : status
              )
            }
          : reminder
      )
    );
  };

  const value: AppContextType = {
    hospitals,
    medicines,
    reminders,
    cart,
    addToCart,
    removeFromCart,
    addReminder,
    updateReminderStatus
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};