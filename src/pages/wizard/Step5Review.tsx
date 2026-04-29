import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWizard } from '../../hooks/useWizard';
import './Wizard.css';

export default function Step5Review() {
  const { state, submitProfile, canAccessStep, resetWizard } = useWizard();
  const navigate = useNavigate();

  useEffect(() => {
    if (!canAccessStep(5)) {
      navigate('/wizard/step1');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = () => {
    submitProfile();
  };

  const handleBack = () => {
    navigate('/wizard/step4');
  };

  const handleStartOver = () => {
    resetWizard();
    navigate('/wizard/step1');
  };

  if (state.isSubmitted) {
    return (
      <div className="step-container" data-testid="step5-page">
        <div className="step-card">
          <div className="success-container" data-testid="success-container">
            <div className="success-icon">🎉</div>
            <h1 className="success-title" data-testid="success-title">
              Profile Complete!
            </h1>
            <p className="success-text">
              Your professional profile has been successfully created.
            </p>
            <div className="step-actions" style={{ justifyContent: 'center', marginTop: 32 }}>
              <button
                className="btn btn-primary"
                onClick={handleStartOver}
                data-testid="start-over-btn"
              >
                Create New Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { personalInfo, photo, skills, experience } = state.data;

  return (
    <div className="step-container" data-testid="step5-page">
      <div className="step-header">
        <h1 className="step-title" data-testid="step5-title">Review Your Profile</h1>
        <p className="step-subtitle">Please review your information before submitting</p>
      </div>

      <div className="step-card">
        <div className="review-section" data-testid="review-personal">
          <h3 className="review-section-title">Personal Information</h3>
          <div className="review-item">
            <span className="review-label">Name:</span>
            <span className="review-value" data-testid="review-name">
              {personalInfo.name}
            </span>
          </div>
          <div className="review-item">
            <span className="review-label">Email:</span>
            <span className="review-value" data-testid="review-email">
              {personalInfo.email}
            </span>
          </div>
          <div className="review-item">
            <span className="review-label">Phone:</span>
            <span className="review-value" data-testid="review-phone">
              {personalInfo.phone}
            </span>
          </div>
        </div>

        <div className="review-section" data-testid="review-photo">
          <h3 className="review-section-title">Profile Photo</h3>
          {photo.preview && (
            <img
              src={photo.preview}
              alt="Profile"
              className="review-photo"
              data-testid="review-photo-img"
            />
          )}
        </div>

        <div className="review-section" data-testid="review-skills">
          <h3 className="review-section-title">Skills</h3>
          <div className="review-skills">
            {skills.map((skill) => (
              <span
                key={skill}
                className="review-skill-tag"
                data-testid={`review-skill-${skill.toLowerCase().replace(/[.\s]/g, '-')}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="review-section" data-testid="review-experience">
          <h3 className="review-section-title">Experience</h3>
          <div className="review-item">
            <span className="review-label">Company:</span>
            <span className="review-value" data-testid="review-company">
              {experience.company}
            </span>
          </div>
          <div className="review-item">
            <span className="review-label">Role:</span>
            <span className="review-value" data-testid="review-role">
              {experience.role}
            </span>
          </div>
          <div className="review-item">
            <span className="review-label">Years:</span>
            <span className="review-value" data-testid="review-years">
              {experience.years} years
            </span>
          </div>
          <div className="review-item" style={{ flexDirection: 'column', gap: 8 }}>
            <span className="review-label">Description:</span>
            <span className="review-value" data-testid="review-description">
              {experience.description}
            </span>
          </div>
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
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSubmit}
            data-testid="submit-btn"
          >
            Submit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
