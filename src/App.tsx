import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { WizardProvider } from './hooks/useWizard';
import ProtectedRoute from './components/ProtectedRoute';
import SignIn from './pages/auth/SignIn';
import SignUp from './pages/auth/SignUp';
import WizardLayout from './pages/wizard/WizardLayout';
import Step1PersonalInfo from './pages/wizard/Step1PersonalInfo';
import Step2ProfilePhoto from './pages/wizard/Step2ProfilePhoto';
import Step3Skills from './pages/wizard/Step3Skills';
import Step4Experience from './pages/wizard/Step4Experience';
import Step5Review from './pages/wizard/Step5Review';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WizardProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Protected wizard routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/wizard" element={<WizardLayout />}>
                <Route path="step1" element={<Step1PersonalInfo />} />
                <Route path="step2" element={<Step2ProfilePhoto />} />
                <Route path="step3" element={<Step3Skills />} />
                <Route path="step4" element={<Step4Experience />} />
                <Route path="step5" element={<Step5Review />} />
                <Route index element={<Navigate to="step1" replace />} />
              </Route>
            </Route>

            {/* Default redirect */}
            <Route path="*" element={<Navigate to="/signin" replace />} />
          </Routes>
        </WizardProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
