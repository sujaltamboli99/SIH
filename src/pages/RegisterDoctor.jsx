import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import logo from '../assets/Logo.png';
import Card from '../components/Card';
import FormInput from '../components/FormInput';
import Button from '../components/Button';

function RegisterDoctor() {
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
    licenseNumber: '',
    specialization: '',
    experience: '',
    medicalCertificate: null,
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
      medicalCertificate: file
    }));

    if (errors.medicalCertificate) {
      setErrors(prev => ({
        ...prev,
        medicalCertificate: ''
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
    if (!formData.licenseNumber.trim()) newErrors.licenseNumber = 'Medical license number is required';
    if (!formData.specialization.trim()) newErrors.specialization = 'Specialization is required';
    if (!formData.experience.trim()) newErrors.experience = 'Experience (in years) is required';
    if (!formData.medicalCertificate) newErrors.medicalCertificate = 'Medical certificate is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // (Optional) Store temporary doctor info
    // localStorage.setItem("doctorData", JSON.stringify(formData));

    navigate('/dashboard/doctor');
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
              Doctor Registration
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
                  label="Medical License Number"
                  name="licenseNumber"
                  type="text"
                  value={formData.licenseNumber}
                  onChange={handleInputChange}
                  error={errors.licenseNumber}
                  required
                />

                <FormInput
                  label="Specialization"
                  name="specialization"
                  type="text"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  error={errors.specialization}
                  required
                />
              </div>

              <FormInput
                label="Years of Experience"
                name="experience"
                type="number"
                min="0"
                value={formData.experience}
                onChange={handleInputChange}
                error={errors.experience}
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Medical Certificate <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  name="medicalCertificate"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.medicalCertificate ? 'border-red-500' : 'border-gray-300'
                  }`}
                  required
                />
                {errors.medicalCertificate && (
                  <p className="text-red-500 text-sm mt-1">{errors.medicalCertificate}</p>
                )}
              </div>

              {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-600 text-sm">{errors.submit}</p>
                </div>
              )}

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

export default RegisterDoctor;


