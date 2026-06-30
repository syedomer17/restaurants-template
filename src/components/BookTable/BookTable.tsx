import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiClock, FiUsers, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';
import SubHeading from '../SubHeading/SubHeading';
import './BookTable.css';

const easeSmooth = [0.65, 0, 0.35, 1] as const;

interface ReservationData {
  date: string;
  time: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
}

const BookTable = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<ReservationData>({
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: '2 people',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.guests) newErrors.guests = 'Party size is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Phone number is invalid';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handlePrevStep = () => {
    setStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      // Simulate API submission
      setStep(3);
    }
  };

  // Format date for display
  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return '';
    const dateObj = new Date(dateStr + 'T00:00:00');
    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Format time for display (24h to 12h)
  const formatDisplayTime = (timeStr: string) => {
    if (!timeStr) return '';
    const [hoursStr, minutesStr] = timeStr.split(':');
    const hours = parseInt(hoursStr, 10);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutesStr} ${ampm}`;
  };

  return (
    <div className="app__booktable" id="book-table">
      <div className="app__booktable-heading">
        <SubHeading title="Reservation" />
        <h1 className="headtext__cormorant">Book A Table</h1>
      </div>

      <div className="app__booktable-container">
        {/* Step Progress Indicators */}
        {step !== 3 && (
          <div className="app__booktable-steps">
            <div className={`app__booktable-step ${step === 1 ? 'active' : 'completed'}`} onClick={() => step === 2 && setStep(1)}>
              <span className="step-num">{step === 1 ? '1' : '✓'}</span>
              <span className="step-label">Find a table</span>
            </div>
            <div className="step-divider" />
            <div className={`app__booktable-step ${step === 2 ? 'active' : ''}`}>
              <span className="step-num">2</span>
              <span className="step-label">Add your details</span>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: easeSmooth }}
              className="app__booktable-form_step"
            >
              <h2 className="app__booktable-form_title">Reservation at El Sazón de Mamá</h2>
              
              <div className="app__booktable-grid">
                {/* Date Input */}
                <div className="app__booktable-input_group">
                  <label htmlFor="res-date">
                    <FiCalendar className="input-icon" /> Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={errors.date ? 'input-error' : ''}
                  />
                  {errors.date && <span className="error-text">{errors.date}</span>}
                </div>

                {/* Time Input */}
                <div className="app__booktable-input_group">
                  <label htmlFor="res-time">
                    <FiClock className="input-icon" /> Time
                  </label>
                  <select
                    id="res-time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className={errors.time ? 'input-error' : ''}
                  >
                    <option value="17:00">5:00 PM</option>
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                    <option value="21:30">9:30 PM</option>
                    <option value="22:00">10:00 PM</option>
                  </select>
                  {errors.time && <span className="error-text">{errors.time}</span>}
                </div>

                {/* Guests Input */}
                <div className="app__booktable-input_group full-width">
                  <label htmlFor="res-guests">
                    <FiUsers className="input-icon" /> Party Size
                  </label>
                  <select
                    id="res-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className={errors.guests ? 'input-error' : ''}
                  >
                    <option value="1 person">1 person</option>
                    <option value="2 people">2 people</option>
                    <option value="3 people">3 people</option>
                    <option value="4 people">4 people</option>
                    <option value="5 people">5 people</option>
                    <option value="6 people">6 people</option>
                    <option value="7 people">7 people</option>
                    <option value="8+ people">8+ people (Large Party)</option>
                  </select>
                  {errors.guests && <span className="error-text">{errors.guests}</span>}
                </div>
              </div>

              <button type="button" className="custom__button btn-submit" onClick={handleNextStep}>
                Find a table
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.form
              key="step2"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: easeSmooth }}
              className="app__booktable-form_step"
            >
              <div className="app__booktable-back" onClick={handlePrevStep}>
                <FiArrowLeft /> Back to details
              </div>

              <h2 className="app__booktable-form_title">
                Complete Your Booking ({formatDisplayDate(formData.date)} at {formatDisplayTime(formData.time)})
              </h2>

              <div className="app__booktable-grid">
                {/* Full Name */}
                <div className="app__booktable-input_group">
                  <label htmlFor="res-name">Full Name</label>
                  <input
                    id="res-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={errors.name ? 'input-error' : ''}
                    autoComplete="name"
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                {/* Email Address */}
                <div className="app__booktable-input_group">
                  <label htmlFor="res-email">Email Address</label>
                  <input
                    id="res-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={errors.email ? 'input-error' : ''}
                    autoComplete="email"
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                {/* Phone Number */}
                <div className="app__booktable-input_group full-width">
                  <label htmlFor="res-phone">Phone Number</label>
                  <input
                    id="res-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number (e.g. +1 212-344-1230)"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={errors.phone ? 'input-error' : ''}
                    autoComplete="tel"
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                {/* Special Requests */}
                <div className="app__booktable-input_group full-width">
                  <label htmlFor="res-requests">Special Requests (Optional)</label>
                  <textarea
                    id="res-requests"
                    name="specialRequests"
                    placeholder="Allergies, high chair, anniversary, etc."
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows={3}
                  />
                </div>
              </div>

              <button type="submit" className="custom__button btn-submit">
                Confirm Reservation
              </button>
            </motion.form>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: easeSmooth }}
              className="app__booktable-success flex__center"
            >
              <FiCheckCircle className="success-icon" />
              <h2 className="headtext__cormorant">Table Reserved!</h2>
              <p className="p__opensans success-msg">
                Your reservation at <strong>El Sazón de Mamá</strong> is confirmed.
              </p>
              
              <div className="app__booktable-summary">
                <div className="summary-item">
                  <FiCalendar /> <span>{formatDisplayDate(formData.date)}</span>
                </div>
                <div className="summary-item">
                  <FiClock /> <span>{formatDisplayTime(formData.time)}</span>
                </div>
                <div className="summary-item">
                  <FiUsers /> <span>{formData.guests}</span>
                </div>
              </div>

              <p className="p__opensans sub-msg">
                A confirmation email has been sent to <strong>{formData.email}</strong>.
              </p>

              <button type="button" className="custom__button btn-new" onClick={() => {
                setFormData({
                  date: new Date().toISOString().split('T')[0],
                  time: '19:00',
                  guests: '2 people',
                  name: '',
                  email: '',
                  phone: '',
                  specialRequests: '',
                });
                setStep(1);
              }}>
                Book Another Table
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BookTable;
