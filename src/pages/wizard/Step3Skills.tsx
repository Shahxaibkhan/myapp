import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWizard } from '../../hooks/useWizard';
import { AVAILABLE_SKILLS } from '../../types/profile';
import './Wizard.css';

export default function Step3Skills() {
  const { state, updateSkills, completeStep, canAccessStep } = useWizard();
  const navigate = useNavigate();

  const [selectedSkills, setSelectedSkills] = useState<string[]>(state.data.skills);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!canAccessStep(3)) {
      navigate('/wizard/step1');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkillToggle = (skill: string) => {
    setError('');
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedSkills.length < 3) {
      setError('Please select at least 3 skills');
      return;
    }

    updateSkills(selectedSkills);
    completeStep(3);
    navigate('/wizard/step4');
  };

  const handleBack = () => {
    navigate('/wizard/step2');
  };

  return (
    <div className="step-container" data-testid="step3-page">
      <div className="step-header">
        <h1 className="step-title" data-testid="step3-title">Skills</h1>
        <p className="step-subtitle">Select your technical skills (minimum 3)</p>
      </div>

      <div className="step-card">
        <form onSubmit={handleSubmit} className="step-form">
          <div className="skills-grid" data-testid="skills-grid">
            {AVAILABLE_SKILLS.map((skill) => (
              <div key={skill}>
                <input
                  type="checkbox"
                  id={`skill-${skill}`}
                  className="skill-checkbox"
                  checked={selectedSkills.includes(skill)}
                  onChange={() => handleSkillToggle(skill)}
                  data-testid={`skill-${skill.toLowerCase().replace(/[.\s]/g, '-')}`}
                />
                <label
                  htmlFor={`skill-${skill}`}
                  className="skill-label"
                  data-testid={`skill-label-${skill.toLowerCase().replace(/[.\s]/g, '-')}`}
                >
                  {skill}
                </label>
              </div>
            ))}
          </div>

          <p className="skills-count" data-testid="skills-count">
            {selectedSkills.length} skill{selectedSkills.length !== 1 ? 's' : ''} selected
            {selectedSkills.length < 3 && ` (${3 - selectedSkills.length} more needed)`}
          </p>

          {error && (
            <span className="form-error" data-testid="error-skills">
              {error}
            </span>
          )}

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
              type="submit"
              className="btn btn-primary"
              data-testid="next-btn"
              disabled={selectedSkills.length < 3}
            >
              Next Step
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
