import { motion } from 'framer-motion';
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { 
  Shield, 
  Upload, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  FileText,
  Home,
  DollarSign,
  CreditCard,
  Star,
  Award,
  TrendingUp,
  Target,
  X,
  Eye,
  Download,
  Lock,
  Unlock
} from 'lucide-react';

interface KYCDocument {
  type: 'identity' | 'address' | 'income' | 'financial';
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  uploaded: boolean;
  points: number;
  file?: File;
  uploadedAt?: string;
  fileName?: string;
  fileSize?: number;
}

interface PersonalDetails {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phoneNumber: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  occupation: string;
  employer: string;
  annualIncome: string;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'bank';
  cardNumber?: string;
  expiryDate?: string;
  cardholderName?: string;
  bankName?: string;
  accountNumber?: string;
  routingNumber?: string;
  accountType?: string;
  isDefault: boolean;
}

export default function KYC() {
  const { user, updateKyc } = useAuth();
  const { addNotification } = useNotification();
  const [uploading, setUploading] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'documents' | 'details' | 'payment'>('documents');
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  
  const [kycData, setKycData] = useState({
    status: 'pending',
    completionPercentage: 0,
    trustScore: 50,
    trustBadge: 'Bronze',
    documents: {
      identity: { uploaded: false, verified: false, points: 0 },
      address: { uploaded: false, verified: false, points: 0 },
      income: { uploaded: false, verified: false, points: 0 },
      financial: { uploaded: false, verified: false, points: 0 }
    }
  });

  const [personalDetails, setPersonalDetails] = useState<PersonalDetails>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    dateOfBirth: '',
    phoneNumber: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States'
    },
    occupation: '',
    employer: '',
    annualIncome: ''
  });

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [newPaymentMethod, setNewPaymentMethod] = useState<Partial<PaymentMethod>>({
    type: 'card'
  });

  useEffect(() => {
    loadKycData();
    loadPersonalDetails();
    loadPaymentMethods();
  }, [user]);

  const loadKycData = async () => {
    try {
      // Load from API or use user data
      if (user?.kyc) {
        setKycData(user.kyc);
      }
    } catch (error) {
      console.error('Failed to load KYC data:', error);
    }
  };

  const loadPersonalDetails = async () => {
    try {
      // In production: const response = await axios.get('/api/users/profile');
      // For now, use user data if available
      if (user) {
        setPersonalDetails(prev => ({
          ...prev,
          firstName: user.firstName || '',
          lastName: user.lastName || ''
        }));
      }
    } catch (error) {
      console.error('Failed to load personal details:', error);
    }
  };

  const loadPaymentMethods = async () => {
    try {
      // In production: const response = await axios.get('/api/users/payment-methods');
      // Mock data for now
      setPaymentMethods([]);
    } catch (error) {
      console.error('Failed to load payment methods:', error);
    }
  };

  const documents: KYCDocument[] = [
    {
      type: 'identity',
      name: 'Identity Verification',
      description: 'Government-issued ID (Passport, Driver\'s License)',
      icon: FileText,
      uploaded: kycData.documents.identity.uploaded,
      points: 25
    },
    {
      type: 'address',
      name: 'Address Verification',
      description: 'Utility bill or bank statement (last 3 months)',
      icon: Home,
      uploaded: kycData.documents.address.uploaded,
      points: 15
    },
    {
      type: 'income',
      name: 'Income Verification',
      description: 'Pay stubs or employment letter',
      icon: DollarSign,
      uploaded: kycData.documents.income.uploaded,
      points: 20
    },
    {
      type: 'financial',
      name: 'Financial History',
      description: 'Bank statements (last 6 months)',
      icon: CreditCard,
      uploaded: kycData.documents.financial.uploaded,
      points: 15
    }
  ];

  const getTrustBadgeColor = (badge: string) => {
    switch (badge?.toLowerCase()) {
      case 'platinum': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'gold': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'silver': return 'text-gray-600 bg-gray-100 border-gray-200';
      default: return 'text-orange-600 bg-orange-100 border-orange-200';
    }
  };

  const handleFileSelect = (documentType: string) => {
    const input = fileInputRefs.current[documentType];
    if (input) {
      input.click();
    }
  };

  const handleFileChange = async (documentType: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
    
    if (file.size > maxSize) {
      addNotification({
        type: 'error',
        message: 'File size must be less than 10MB'
      });
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      addNotification({
        type: 'error',
        message: 'Only JPEG, PNG, and PDF files are allowed'
      });
      return;
    }

    await handleUpload(documentType, file);
  };

  const handleUpload = async (documentType: string, file: File) => {
    setUploading(documentType);
    
    try {
      // Simulate upload for now
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update document status
      const updatedKycData = {
        ...kycData,
        documents: {
          ...kycData.documents,
          [documentType]: {
            uploaded: true,
            points: 0, // Points awarded after admin review
            fileName: file.name,
            fileSize: file.size,
            uploadedAt: new Date().toISOString()
          }
        }
      };

      // Calculate completion percentage based on uploads
      const uploadedDocs = Object.values(updatedKycData.documents).filter(doc => doc.uploaded).length;
      updatedKycData.completionPercentage = (uploadedDocs / 4) * 100;

      // Update status based on uploads
      if (uploadedDocs === 4) {
        updatedKycData.status = 'under-review';
      } else if (uploadedDocs > 0) {
        updatedKycData.status = 'in-progress';
      } else {
        updatedKycData.status = 'pending';
      }

      setKycData(updatedKycData);
      
      // Save to database
      await saveKycData(updatedKycData);
      
      // Show upload success notification
      addNotification({
        type: 'success',
        message: `${documents.find(d => d.type === documentType)?.name} uploaded successfully! Pending verification.`
      });

    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Upload failed. Please try again.'
      });
    } finally {
      setUploading(null);
    }
  };

  const saveKycData = async (data: any) => {
    try {
      // In production: await axios.put('/api/kyc', data);
      // Update user context
      if (updateKyc) {
        updateKyc(data);
      }
    } catch (error) {
      console.error('Failed to save KYC data:', error);
    }
  };

  const savePersonalDetails = async () => {
    setSaving(true);
    try {
      // In production: await axios.put('/api/users/profile', personalDetails);
      addNotification({
        type: 'success',
        message: 'Personal details saved successfully!'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to save personal details. Please try again.'
      });
    } finally {
      setSaving(false);
    }
  };

  const addPaymentMethod = async () => {
    try {
      // In production: const response = await axios.post('/api/users/payment-methods', newPaymentMethod);
      const newMethod: PaymentMethod = {
        id: Date.now().toString(),
        ...newPaymentMethod as PaymentMethod,
        isDefault: paymentMethods.length === 0
      };
      
      setPaymentMethods(prev => [...prev, newMethod]);
      setNewPaymentMethod({ type: 'card' });
      setShowAddPayment(false);
      
      addNotification({
        type: 'success',
        message: 'Payment method added successfully!'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to add payment method. Please try again.'
      });
    }
  };

  const removePaymentMethod = async (id: string) => {
    try {
      // In production: await axios.delete(`/api/users/payment-methods/${id}`);
      setPaymentMethods(prev => prev.filter(method => method.id !== id));
      
      addNotification({
        type: 'success',
        message: 'Payment method removed successfully!'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to remove payment method. Please try again.'
      });
    }
  };

  const getStatusIcon = (document: KYCDocument) => {
    if (document.uploaded) {
      return <Clock className="h-5 w-5 text-warning-500" />;
    } else {
      return <AlertTriangle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusText = (document: KYCDocument) => {
    if (document.uploaded) return 'Under Review';
    return 'Not Uploaded';
  };

  const getStatusColor = (document: KYCDocument) => {
    if (document.uploaded) return 'text-warning-600 bg-warning-100';
    return 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 p-6 space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          KYC Verification
        </h1>
        <p className="text-slate-300 mt-2 text-lg">Complete your verification to unlock all features</p>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="border-b border-slate-700/50"
      >
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('documents')}
            className={`py-3 px-4 border-b-2 font-bold text-lg transition-all ${
              activeTab === 'documents'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            Documents
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`py-3 px-4 border-b-2 font-bold text-lg transition-all ${
              activeTab === 'details'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            Personal Details
          </button>
          <button
            onClick={() => setActiveTab('payment')}
            className={`py-3 px-4 border-b-2 font-bold text-lg transition-all ${
              activeTab === 'payment'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            Payment Methods
          </button>
        </nav>
      </motion.div>

      {/* Progress Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl blur-lg opacity-30" />
        <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Verification Progress</h2>
            <p className="text-slate-300 mt-1">Complete all steps to maximize your trust score</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              {Math.round(kycData.completionPercentage)}%
            </div>
            <div className="text-sm text-slate-400">Complete</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="bg-slate-700 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-4 rounded-full transition-all duration-1000" 
              style={{ width: `${kycData.completionPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Trust Score & Badge */}
        <div className="grid grid-cols-2 gap-6">
          <div className="text-center p-6 bg-slate-700/30 backdrop-blur-xl rounded-2xl border border-slate-600/50">
            <Star className="h-10 w-10 text-yellow-400 mx-auto mb-3" />
            <div className="text-3xl font-black text-white">{kycData.trustScore}</div>
            <div className="text-sm text-slate-300">Trust Score</div>
          </div>
          <div className="text-center p-6 bg-slate-700/30 backdrop-blur-xl rounded-2xl border border-slate-600/50">
            <Award className="h-10 w-10 text-purple-400 mx-auto mb-3" />
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getTrustBadgeColor(kycData.trustBadge)}`}>
              {kycData.trustBadge}
            </div>
            <div className="text-sm text-slate-300 mt-2">Trust Badge</div>
          </div>
        </div>
        </div>
      </motion.div>

      {/* Benefits Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-lg opacity-20" />
        <div className="relative bg-slate-800/60 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Unlock Benefits</h3>
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center">
              <TrendingUp className="h-5 w-5 text-emerald-400 mr-3" />
              <span className="text-sm text-slate-300">Higher contribution limits</span>
            </div>
            <div className="flex items-center">
              <Target className="h-5 w-5 text-emerald-400 mr-3" />
              <span className="text-sm text-slate-300">Access to premium campaigns</span>
            </div>
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-emerald-400 mr-3" />
              <span className="text-sm text-slate-300">Lower security deposit requirements</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tab Content */}
      {activeTab === 'documents' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Required Documents</h3>
          
          {documents.map((document) => (
            <div key={document.type} className="card">
              <div className="flex items-start justify-between">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <document.icon className="h-6 w-6 text-gray-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{document.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">{document.description}</p>
                    <div className="flex items-center mt-2">
                      {getStatusIcon(document)}
                      <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(document)}`}>
                        {getStatusText(document)}
                      </span>
                      <span className="ml-2 text-xs text-gray-500">+{document.points} points</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-shrink-0">
                  {document.verified ? (
                    <div className="text-success-600 font-medium text-sm">Verified ✓</div>
                  ) : (
                    <button
                      onClick={() => handleFileSelect(document.type)}
                      disabled={uploading === document.type}
                      className="btn-primary text-sm disabled:opacity-50"
                    >
                      {uploading === document.type ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Uploading...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload
                        </div>
                      )}
                    </button>
                  )}
                </div>
              </div>
              
              {/* Hidden file inputs */}
              <input
                ref={(el) => fileInputRefs.current[document.type] = el}
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => handleFileChange(document.type, e)}
                className="hidden"
              />
            </div>
          ))}
        </div>
      )}

      {activeTab === 'details' && (
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
              <button
                onClick={savePersonalDetails}
                disabled={saving}
                className="btn-primary disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Details'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input
                  type="text"
                  value={personalDetails.firstName}
                  onChange={(e) => setPersonalDetails(prev => ({ ...prev, firstName: e.target.value }))}
                  className="input-field"
                  placeholder="Enter your first name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input
                  type="text"
                  value={personalDetails.lastName}
                  onChange={(e) => setPersonalDetails(prev => ({ ...prev, lastName: e.target.value }))}
                  className="input-field"
                  placeholder="Enter your last name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                <input
                  type="date"
                  value={personalDetails.dateOfBirth}
                  onChange={(e) => setPersonalDetails(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={personalDetails.phoneNumber}
                  onChange={(e) => setPersonalDetails(prev => ({ ...prev, phoneNumber: e.target.value }))}
                  className="input-field"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                <input
                  type="text"
                  value={personalDetails.address.street}
                  onChange={(e) => setPersonalDetails(prev => ({ 
                    ...prev, 
                    address: { ...prev.address, street: e.target.value }
                  }))}
                  className="input-field"
                  placeholder="123 Main Street"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input
                  type="text"
                  value={personalDetails.address.city}
                  onChange={(e) => setPersonalDetails(prev => ({ 
                    ...prev, 
                    address: { ...prev.address, city: e.target.value }
                  }))}
                  className="input-field"
                  placeholder="New York"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                <input
                  type="text"
                  value={personalDetails.address.state}
                  onChange={(e) => setPersonalDetails(prev => ({ 
                    ...prev, 
                    address: { ...prev.address, state: e.target.value }
                  }))}
                  className="input-field"
                  placeholder="NY"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                <input
                  type="text"
                  value={personalDetails.address.zipCode}
                  onChange={(e) => setPersonalDetails(prev => ({ 
                    ...prev, 
                    address: { ...prev.address, zipCode: e.target.value }
                  }))}
                  className="input-field"
                  placeholder="10001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <select
                  value={personalDetails.address.country}
                  onChange={(e) => setPersonalDetails(prev => ({ 
                    ...prev, 
                    address: { ...prev.address, country: e.target.value }
                  }))}
                  className="input-field"
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                <input
                  type="text"
                  value={personalDetails.occupation}
                  onChange={(e) => setPersonalDetails(prev => ({ ...prev, occupation: e.target.value }))}
                  className="input-field"
                  placeholder="Software Engineer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employer</label>
                <input
                  type="text"
                  value={personalDetails.employer}
                  onChange={(e) => setPersonalDetails(prev => ({ ...prev, employer: e.target.value }))}
                  className="input-field"
                  placeholder="Company Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income</label>
                <select
                  value={personalDetails.annualIncome}
                  onChange={(e) => setPersonalDetails(prev => ({ ...prev, annualIncome: e.target.value }))}
                  className="input-field"
                >
                  <option value="">Select income range</option>
                  <option value="under-25k">Under $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k-75k">$50,000 - $75,000</option>
                  <option value="75k-100k">$75,000 - $100,000</option>
                  <option value="100k-150k">$100,000 - $150,000</option>
                  <option value="over-150k">Over $150,000</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'payment' && (
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
              <button
                onClick={() => setShowAddPayment(true)}
                className="btn-primary"
              >
                Add Payment Method
              </button>
            </div>

            {paymentMethods.length === 0 ? (
              <div className="text-center py-8">
                <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Payment Methods</h4>
                <p className="text-gray-500 mb-4">Add a payment method to enable transactions</p>
                <button
                  onClick={() => setShowAddPayment(true)}
                  className="btn-primary"
                >
                  Add Your First Payment Method
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                        <CreditCard className="h-6 w-6 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {method.type === 'card' ? 
                            `**** **** **** ${method.cardNumber?.slice(-4)}` : 
                            `${method.bankName} ****${method.accountNumber?.slice(-4)}`
                          }
                        </p>
                        <p className="text-sm text-gray-500">
                          {method.type === 'card' ? method.cardholderName : method.accountType}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {method.isDefault && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success-100 text-success-800">
                          Default
                        </span>
                      )}
                      <button
                        onClick={() => removePaymentMethod(method.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Payment Method Modal */}
          {showAddPayment && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex min-h-screen items-center justify-center p-4">
                <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setShowAddPayment(false)} />
                
                <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Add Payment Method</h3>
                    <button
                      onClick={() => setShowAddPayment(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Payment Type</label>
                      <select
                        value={newPaymentMethod.type}
                        onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, type: e.target.value as 'card' | 'bank' }))}
                        className="input-field"
                      >
                        <option value="card">Credit/Debit Card</option>
                        <option value="bank">Bank Account</option>
                      </select>
                    </div>

                    {newPaymentMethod.type === 'card' ? (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                          <input
                            type="text"
                            value={newPaymentMethod.cardholderName || ''}
                            onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, cardholderName: e.target.value }))}
                            className="input-field"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                          <input
                            type="text"
                            value={newPaymentMethod.cardNumber || ''}
                            onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, cardNumber: e.target.value }))}
                            className="input-field"
                            placeholder="1234 5678 9012 3456"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                          <input
                            type="text"
                            value={newPaymentMethod.expiryDate || ''}
                            onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, expiryDate: e.target.value }))}
                            className="input-field"
                            placeholder="MM/YY"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Bank Name</label>
                          <input
                            type="text"
                            value={newPaymentMethod.bankName || ''}
                            onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, bankName: e.target.value }))}
                            className="input-field"
                            placeholder="Chase Bank"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                          <input
                            type="text"
                            value={newPaymentMethod.accountNumber || ''}
                            onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, accountNumber: e.target.value }))}
                            className="input-field"
                            placeholder="1234567890"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Routing Number</label>
                          <input
                            type="text"
                            value={newPaymentMethod.routingNumber || ''}
                            onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, routingNumber: e.target.value }))}
                            className="input-field"
                            placeholder="021000021"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                          <select
                            value={newPaymentMethod.accountType || ''}
                            onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, accountType: e.target.value }))}
                            className="input-field"
                          >
                            <option value="">Select account type</option>
                            <option value="checking">Checking</option>
                            <option value="savings">Savings</option>
                          </select>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex space-x-3 mt-6">
                    <button
                      onClick={() => setShowAddPayment(false)}
                      className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={addPaymentMethod}
                      className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
                    >
                      Add Payment Method
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Status Message */}
      {(kycData.status === 'under-review' || kycData.status === 'in-progress') && (
        <div className="card bg-warning-50 border-warning-200">
          <div className="flex items-center">
            <Clock className="h-6 w-6 text-warning-600 mr-3" />
            <div>
              <h4 className="font-medium text-warning-800">KYC Verification Pending</h4>
              <p className="text-sm text-warning-700">
                Your documents are under review. You can only start investing upon approval. 
                This typically takes 1-2 business days.
              </p>
            </div>
          </div>
        </div>
      )}
      
      {kycData.status === 'completed' && (
        <div className="card bg-success-50 border-success-200">
          <div className="flex items-center">
            <CheckCircle className="h-6 w-6 text-success-600 mr-3" />
            <div>
              <h4 className="font-medium text-success-800">KYC Verification Complete!</h4>
              <p className="text-sm text-success-700">You can now start investing and access all platform features!</p>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}