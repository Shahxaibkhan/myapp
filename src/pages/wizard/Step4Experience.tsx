import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWizard } from '../../hooks/useWizard';
import './Wizard.css';

export default function Step4Experience() {
  const { state, updateExperience, completeStep, canAccessStep } = useWizard();
  const navigate = useNavigate();

  const [company, setCompany] = useState(state.data.experience.company);
  const [role, setRole] = useState(state.data.experience.role);
  const [years, setYears] = useState(state.data.experience.years);
  const [description, setDescription] = useState(state.data.experience.description);
  const [errors, setErrors] = useState<{
    company?: string;
    role?: string;
    years?: string;
    description?: string;
  }>({});

  useEffect(() => {
    if (!canAccessStep(4)) {
      navigate('/wizard/step1');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!company.trim()) {
      newErrors.company = 'Company name is required';
    }

    if (!role.trim()) {
      newErrors.role = 'Role is required';
    }

    if (!years.trim()) {
      newErrors.years = 'Years of experience is required';
    } else if (isNaN(Number(years)) || Number(years) < 0) {
      newErrors.years = 'Please enter a valid number';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.trim().length < 50) {
      newErrors.description = 'Description must be at least 50 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    updateExperience({ company, role, years, description });
    completeStep(4);
    navigate('/wizard/step5');
  };

  const handleBack = () => {
    navigate('/wizard/step3');
  };

  return (
    <div className="step-container" data-testid="step4-page">
      <div className="step-header">
        <h1 className="step-title" data-testid="step4-title">Experience</h1>
        <p className="step-subtitle">Tell us about your most recent work experience</p>
      </div>

      <div className="step-card">
        <form onSubmit={handleSubmit} className="step-form">
          <div className="form-group">
            <label htmlFor="company">Company Name</label>
            <input
              type="text"
              id="company"
              data-testid="input-company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Corporation"
            />
            {errors.company && (
              <span className="form-error" data-testid="error-company">
                {errors.company}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="role">Role / Position</label>
            <input
              type="text"
              id="role"
              data-testid="input-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Senior Software Engineer"
            />
            {errors.role && (
              <span className="form-error" data-testid="error-role">
                {errors.role}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="years">Years of Experience</label>
            <input
              type="number"
              id="years"
              data-testid="input-years"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="5"
              min="0"
              max="50"
            />
            {errors.years && (
              <span className="form-error" data-testid="error-years">
                {errors.years}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              data-testid="input-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your responsibilities and achievements..."
              rows={4}
            />
            {errors.description && (
              <span className="form-error" data-testid="error-description">
                {errors.description}
              </span>
            )}
            <small style={{ color: '#666' }}>
              {description.length}/50 characters minimum
            </small>
          </div>

          <div className="step-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleBack}
              data-testid="back-btn"
            >
              Back
            </button>
            <button type="submit" className="btn btn-primary" data-testid="next-btn">
              Next Step
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
