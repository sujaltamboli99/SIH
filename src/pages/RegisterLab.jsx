import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import logo from '../assets/Logo.png';
import Card from '../components/Card';
import FormInput from '../components/FormInput';
import Button from '../components/Button';

function RegisterLab() {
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
    labName: '',
    registrationNumber: '',
    openingHours: '',
    labCertificate: null,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      labCertificate: file
    }));

    if (errors.labCertificate) {
      setErrors(prev => ({
        ...prev,
        labCertificate: ''
      }));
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
    if (!formData.labName.trim()) newErrors.labName = 'Laboratory name is required';
    if (!formData.registrationNumber.trim()) newErrors.registrationNumber = 'Registration number is required';
    if (!formData.openingHours.trim()) newErrors.openingHours = 'Opening hours are required';
    if (!formData.labCertificate) newErrors.labCertificate = 'Lab certificate is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    navigate('/dashboard/lab');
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
              Laboratory Registration
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name & Email */}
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

              {/* Phone & Emergency Phone */}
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

              {/* Address */}
              <FormInput
                label="Address"
                name="address"
                type="textarea"
                value={formData.address}
                onChange={handleInputChange}
                error={errors.address}
                required
              />

              {/* Village & City */}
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

              {/* State & Pincode */}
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

              {/* Lab Name & Registration Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Laboratory Name"
                  name="labName"
                  type="text"
                  value={formData.labName}
                  onChange={handleInputChange}
                  error={errors.labName}
                  required
                />
                <FormInput
                  label="Registration Number"
                  name="registrationNumber"
                  type="text"
                  value={formData.registrationNumber}
                  onChange={handleInputChange}
                  error={errors.registrationNumber}
                  required
                />
              </div>

              {/* Opening Hours */}
              <FormInput
                label="Opening Hours"
                name="openingHours"
                type="text"
                value={formData.openingHours}
                onChange={handleInputChange}
                error={errors.openingHours}
                placeholder="e.g. 9:00 AM - 6:00 PM"
                required
              />

              {/* Lab Certificate Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Laboratory Certificate <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  name="labCertificate"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.labCertificate ? 'border-red-500' : 'border-gray-300'
                  }`}
                  required
                />
                {errors.labCertificate && (
                  <p className="text-red-500 text-sm mt-1">{errors.labCertificate}</p>
                )}
              </div>

              {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-600 text-sm">{errors.submit}</p>
                </div>
              )}

              {/* Back & Register Buttons */}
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

export default RegisterLab;

