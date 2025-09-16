import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Camera, 
  Upload, 
  FileText, 
  ShoppingCart, 
  CheckCircle,
  AlertCircle,
  Pill,
  Plus
} from 'lucide-react';

interface ExtractedMedicine {
  name: string;
  dosage: string;
  quantity: string;
  instructions: string;
  available: boolean;
  price?: number;
}

const ReceiptScanner: React.FC = () => {
  const { addToCart, medicines } = useApp();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedMedicines, setExtractedMedicines] = useState<ExtractedMedicine[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setShowResults(false);
      setExtractedMedicines([]);
    }
  };

  const simulateExtraction = () => {
    setIsProcessing(true);
    
    // Simulate processing time
    setTimeout(() => {
      const mockExtractedMedicines: ExtractedMedicine[] = [
        {
          name: 'Paracetamol 500mg',
          dosage: '500mg',
          quantity: '2 tablets',
          instructions: 'Take twice daily after meals',
          available: true,
          price: 12.99
        },
        {
          name: 'Amoxicillin 250mg',
          dosage: '250mg',
          quantity: '1 capsule',
          instructions: 'Take three times daily for 7 days',
          available: true,
          price: 24.50
        },
        {
          name: 'Vitamin D3 1000IU',
          dosage: '1000IU',
          quantity: '1 tablet',
          instructions: 'Take once daily with breakfast',
          available: false
        }
      ];
      
      setExtractedMedicines(mockExtractedMedicines);
      setIsProcessing(false);
      setShowResults(true);
    }, 3000);
  };

  const handleAddToCart = (medicine: ExtractedMedicine) => {
    if (medicine.available && medicine.price) {
      const medicineItem = medicines.find(m => m.name === medicine.name);
      if (medicineItem) {
        addToCart(medicineItem, 1);
        alert(`${medicine.name} added to cart!`);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Receipt Scanner</h1>
        <p className="text-xl text-gray-600">Upload your prescription receipt to extract medicine information</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        {!showResults ? (
          <div className="space-y-8">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-400 transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="bg-blue-100 p-4 rounded-full">
                    <Upload className="w-12 h-12 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Upload Prescription Receipt</h3>
                  <p className="text-gray-600 mb-4">
                    Drag and drop your receipt image here, or click to browse
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="receipt-upload"
                  />
                  <label
                    htmlFor="receipt-upload"
                    className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer transition-colors duration-200"
                  >
                    <Camera className="w-5 h-5" />
                    <span>Choose File</span>
                  </label>
                </div>
              </div>
            </div>

            {uploadedFile && (
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{uploadedFile.name}</h4>
                    <p className="text-sm text-gray-600">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                
                {!isProcessing ? (
                  <button
                    onClick={simulateExtraction}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Pill className="w-5 h-5" />
                    <span>Extract Medicine Information</span>
                  </button>
                ) : (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Processing your receipt...</p>
                    <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-6">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-800">Extraction Complete</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {extractedMedicines.map((medicine, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-gray-800">{medicine.name}</h3>
                    {medicine.available ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Dosage:</span>
                      <span className="text-sm font-medium">{medicine.dosage}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Quantity:</span>
                      <span className="text-sm font-medium">{medicine.quantity}</span>
                    </div>
                    {medicine.price && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Price:</span>
                        <span className="text-sm font-bold text-blue-600">${medicine.price}</span>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50 rounded-lg p-3 mb-4">
                    <p className="text-sm text-gray-700">
                      <strong>Instructions:</strong> {medicine.instructions}
                    </p>
                  </div>

                  {medicine.available ? (
                    <button
                      onClick={() => handleAddToCart(medicine)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>
                  ) : (
                    <div className="w-full bg-red-100 text-red-700 font-semibold py-2 px-4 rounded-lg text-center">
                      Currently Unavailable
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-center space-x-4 pt-6">
              <button
                onClick={() => {
                  setShowResults(false);
                  setUploadedFile(null);
                  setExtractedMedicines([]);
                }}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Scan Another Receipt
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5" />
                <span>View Cart</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-blue-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">How it works:</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <span className="font-bold text-blue-600">1</span>
            </div>
            <p className="text-sm text-gray-700">Upload your prescription receipt image</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <span className="font-bold text-blue-600">2</span>
            </div>
            <p className="text-sm text-gray-700">AI extracts medicine information automatically</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <span className="font-bold text-blue-600">3</span>
            </div>
            <p className="text-sm text-gray-700">Add available medicines to your cart</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptScanner;