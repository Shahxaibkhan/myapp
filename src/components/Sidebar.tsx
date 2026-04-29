import { useNavigate } from 'react-router-dom';
import { useWizard } from '../hooks/useWizard';
import { useAuth } from '../hooks/useAuth';
import './Sidebar.css';

const steps = [
  { number: 1, title: 'Personal Info', path: '/wizard/step1' },
  { number: 2, title: 'Profile Photo', path: '/wizard/step2' },
  { number: 3, title: 'Skills', path: '/wizard/step3' },
  { number: 4, title: 'Experience', path: '/wizard/step4' },
  { number: 5, title: 'Review', path: '/wizard/step5' },
];

export default function Sidebar() {
  const { state, canAccessStep, isStepCompleted, goToStep } = useWizard();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleStepClick = (step: typeof steps[0]) => {
    if (canAccessStep(step.number)) {
      goToStep(step.number);
      navigate(step.path);
    }
  };

  const handleSignOut = () => {
    signOut();
    navigate('/signin');
  };

  return (
    <aside className="sidebar" data-testid="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title" data-testid="sidebar-title">Profile Builder</h2>
        {user && (
          <p className="sidebar-user" data-testid="sidebar-user">
            {user.name}
          </p>
        )}
      </div>

      <nav className="sidebar-nav">
        <ul className="step-list">
          {steps.map((step) => {
            const isActive = state.currentStep === step.number;
            const isCompleted = isStepCompleted(step.number);
            const isAccessible = canAccessStep(step.number);

            return (
              <li key={step.number}>
                <button
                  className={`step-item ${isActive ? 'active' : ''} ${
                    isCompleted ? 'completed' : ''
                  } ${!isAccessible ? 'locked' : ''}`}
                  onClick={() => handleStepClick(step)}
                  disabled={!isAccessible}
                  data-testid={`sidebar-step-${step.number}`}
                >
                  <span className="step-number" data-testid={`step-number-${step.number}`}>
                    {isCompleted ? '✓' : step.number}
                  </span>
                  <span className="step-title">{step.title}</span>
                  {!isAccessible && <span className="step-lock">🔒</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {state.isSubmitted && (
        <div className="sidebar-complete" data-testid="profile-complete">
          ✅ Profile Complete!
        </div>
      )}

      <button
        className="signout-button"
        onClick={handleSignOut}
        data-testid="signout-button"
      >
        Sign Out
      </button>
    </aside>
  );
}
