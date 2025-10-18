import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import logo from '../assets/Logo.png';
import Card from '../components/Card';
import FormInput from '../components/FormInput';
import Button from '../components/Button';

function RegisterPharmacy() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    emergencyPhone: '',
    address: '',
    village: '',
    city: '',
    state: 'Kerala',
    pincode: '',
    pharmacyName: '',
    registrationNumber: '',
    openingHours: '',
    pharmacyCertificate: null,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({ ...prev, pharmacyCertificate: file }));

    if (errors.pharmacyCertificate) {
      setErrors(prev => ({ ...prev, pharmacyCertificate: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Must be 10 digits';
    }
    if (!formData.emergencyPhone.trim()) {
      newErrors.emergencyPhone = 'Emergency phone is required';
    } else if (!/^\d{10}$/.test(formData.emergencyPhone)) {
      newErrors.emergencyPhone = 'Must be 10 digits';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City/District is required';
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Must be 6 digits';
    }
    if (!formData.pharmacyName.trim()) newErrors.pharmacyName = 'Pharmacy name is required';
    if (!formData.registrationNumber.trim()) newErrors.registrationNumber = 'Registration number is required';
    if (!formData.openingHours.trim()) newErrors.openingHours = 'Opening hours are required';
    if (!formData.pharmacyCertificate) newErrors.pharmacyCertificate = 'Pharmacy certificate is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    navigate('/dashboard/pharmacy');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className='h-screen w-screen overflow-x-hidden bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center'>
      {/* Navbar */}
      <header className="flex flex-row justify-between items-center h-16 z-10 shadow-md w-full bg-white px-6">
        <img className="h-25 mt-8 w-auto" src={logo} alt="logo" />
        <h2 className="font-semibold text-lg">Digital Health Records</h2>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Pharmacy Registration
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Full Name"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  error={errors.fullName}
                  required
                />
                <FormInput
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={errors.email}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  error={errors.phone}
                  required
                />
                <FormInput
                  label="Emergency Contact Phone"
                  name="emergencyPhone"
                  type="tel"
                  value={formData.emergencyPhone}
                  onChange={handleInputChange}
                  error={errors.emergencyPhone}
                  required
                />
              </div>

              <FormInput
                label="Address"
                name="address"
                type="textarea"
                value={formData.address}
                onChange={handleInputChange}
                error={errors.address}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Village/Town"
                  name="village"
                  type="text"
                  value={formData.village}
                  onChange={handleInputChange}
                  error={errors.village}
                  placeholder="Enter village or town name"
                />
                <FormInput
                  label="City/District"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleInputChange}
                  error={errors.city}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="State"
                  name="state"
                  type="select"
                  value={formData.state}
                  onChange={handleInputChange}
                  options={[{ value: 'Kerala', label: 'Kerala' }]}
                  disabled
                />
                <FormInput
                  label="Pincode"
                  name="pincode"
                  type="text"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  error={errors.pincode}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Pharmacy Name"
                  name="pharmacyName"
                  type="text"
                  value={formData.pharmacyName}
                  onChange={handleInputChange}
                  error={errors.pharmacyName}
                  required
                />
                <FormInput
                  label="Pharmacy Registration Number"
                  name="registrationNumber"
                  type="text"
                  value={formData.registrationNumber}
                  onChange={handleInputChange}
                  error={errors.registrationNumber}
                  required
                />
              </div>

              <FormInput
                label="Opening Hours"
                name="openingHours"
                type="text"
                value={formData.openingHours}
                onChange={handleInputChange}
                error={errors.openingHours}
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Pharmacy Certificate <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  name="pharmacyCertificate"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.pharmacyCertificate ? 'border-red-500' : 'border-gray-300'
                  }`}
                  required
                />
                {errors.pharmacyCertificate && (
                  <p className="text-red-500 text-sm mt-1">{errors.pharmacyCertificate}</p>
                )}
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  onClick={handleBack}
                  variant="secondary"
                  className="flex-1 cursor-pointer"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 cursor-pointer"
                >
                  {isSubmitting ? 'Registering...' : 'Register'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default RegisterPharmacy;

