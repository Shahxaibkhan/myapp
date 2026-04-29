import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWizard } from '../../hooks/useWizard';
import './Wizard.css';

export default function Step2ProfilePhoto() {
  const { state, updatePhoto, completeStep, canAccessStep } = useWizard();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState(state.data.photo.preview);
  const [file, setFile] = useState<File | null>(state.data.photo.file);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!canAccessStep(2)) {
      navigate('/wizard/step1');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    setError('');

    if (!selectedFile) return;

    // Validate file type
    if (!selectedFile.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Image must be less than 5MB');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      const previewUrl = reader.result as string;
      setPreview(previewUrl);
      setFile(selectedFile);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleAreaClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!preview) {
      setError('Please upload a yourprofile photo');
      return;
    }

    updatePhoto(file, preview);
    completeStep(2);
    navigate('/wizard/step3');
  };

  const handleBack = () => {
    navigate('/wizard/step1');
  };

  return (
    <div className="step-container" data-testid="step2-page">
      <div className="step-header">
        <h1 className="step-title" data-testid="step2-profile-title">Profile Photo</h1>
        <p className="step-subtitle">Upload a professional photo for your profile</p>
      </div>

      <div className="step-card">
        <form onSubmit={handleSubmit} className="step-form">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            style={{ display: 'none' }}
            data-testid="file-input"
          />

          <div
            className={`photo-upload-area ${preview ? 'has-photo' : ''}`}
            onClick={handleAreaClick}
            data-testid="photo-upload-area"
          >
            {preview ? (
              <>
                <img
                  src={preview}
                  alt="Profile preview"
                  className="photo-preview"
                  data-testid="photo-preview"
                />
                <p className="upload-text">Click to change photo</p>
              </>
            ) : (
              <>
                <div className="upload-icon">📷</div>
                <p className="upload-text">Click to upload your photo</p>
                <p className="upload-hint">JPG, PNG or GIF (max 5MB)</p>
              </>
            )}
          </div>

          {error && (
            <span className="form-error" data-testid="error-photo">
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
              disabled={!preview}
            >
              Next Step
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
