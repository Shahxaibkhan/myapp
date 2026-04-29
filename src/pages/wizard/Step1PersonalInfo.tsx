import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWizard } from '../../hooks/useWizard';
import './Wizard.css';

export default function Step1PersonalInfo() {
  const { state, updatePersonalInfo, completeStep } = useWizard();
  const navigate = useNavigate();

  const [name, setName] = useState(state.data.personalInfo.name);
  const [email, setEmail] = useState(state.data.personalInfo.email);
  const [phone, setPhone] = useState(state.data.personalInfo.phone);
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^[\d\s\-+()]{10,}$/.test(phone)) {
      newErrors.phone = 'Invalid phone format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    updatePersonalInfo({ name, email, phone });
    completeStep(1);
    navigate('/wizard/step2');
  };

  return (
    <div className="step-container" data-testid="step1-page">
      <div className="step-header">
        <h1 className="step-title" data-testid="step1-title">Personal Information</h1>
        <p className="step-subtitle">Let's start with your basic details</p>
      </div>

      <div className="step-card">
        <form onSubmit={handleSubmit} className="step-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              data-testid="input-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
            />
            {errors.name && (
              <span className="form-error" data-testid="error-name">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              data-testid="input-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
            />
            {errors.email && (
              <span className="form-error" data-testid="error-email">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              data-testid="input-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
            {errors.phone && (
              <span className="form-error" data-testid="error-phone">
                {errors.phone}
              </span>
            )}
          </div>

          <div className="step-actions">
            <button type="submit" className="btn btn-primary" data-testid="next-btn">
              Next Step
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
