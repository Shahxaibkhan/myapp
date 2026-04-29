import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import './Wizard.css';

export default function WizardLayout() {
  return (
    <div className="wizard-layout" data-testid="wizard-layout">
      <Sidebar />
      <main className="wizard-content">
        <Outlet />
      </main>
    </div>
  );
}
