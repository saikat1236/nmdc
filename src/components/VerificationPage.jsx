import React, { useState } from 'react';

const VALID_EMPLOYEE_ID = 'AN2172337';

export function VerificationPage() {
  const [employeeId, setEmployeeId] = useState('');
  const [modalState, setModalState] = useState(null); // null | 'success' | 'error' | 'empty'

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = employeeId.trim().toUpperCase();
    if (!normalized) {
      setModalState('empty');
      return;
    }
    if (normalized === VALID_EMPLOYEE_ID) {
      setModalState('success');
    } else {
      setModalState('error');
    }
  };

  const closeModal = () => {
    setModalState(null);
  };

  return (
    <main>
      <section className="content-section">
        <article>
          <header className="branded slab slab-bg">
            <h1>Verification</h1>
          </header>

          <p className="txt-big">
            Official NMDC Group Employee Verification Portal.
          </p>
          <p>
            Enter an Employee ID below to verify employment status with NMDC Group.
          </p>

          <div className="boxed-content" style={{ maxWidth: '640px', marginTop: '2rem', marginBottom: '2rem' }}>
            <h4 style={{ marginBottom: '1rem' }}>Employee ID Verification</h4>
            <form onSubmit={handleSubmit} className="form-layout" noValidate>
              <div className="field-wrap" style={{ width: '100%' }}>
                <label
                  htmlFor="employee-id-input"
                  style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}
                >
                  Employee ID
                </label>
                <input
                  id="employee-id-input"
                  type="text"
                  className="field"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="Enter Employee ID (e.g. AN2172337)"
                  autoComplete="off"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    fontSize: '1rem',
                    border: '1px solid #cbd5e1',
                    borderRadius: '4px',
                    backgroundColor: '#ffffff',
                    color: '#0f172a',
                  }}
                />
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <button type="submit" className="button cta">
                  <i className="fa-sharp fa-solid fa-shield-check icon" aria-hidden="true"></i>
                  <span className="label">Verify Employee ID</span>
                </button>
              </div>
            </form>
          </div>
        </article>
      </section>

      {modalState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="verification-modal-title"
          onClick={closeModal}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 24, 42, 0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              color: '#0f172a',
              borderRadius: '8px',
              maxWidth: '440px',
              width: '100%',
              padding: '2rem',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
              textAlign: 'center',
              position: 'relative',
              borderTop: `5px solid ${modalState === 'success' ? '#00b350' : '#dc2626'}`,
            }}
          >
            <div style={{ marginBottom: '1rem' }}>
              {modalState === 'success' ? (
                <i
                  className="fa-solid fa-circle-check"
                  aria-hidden="true"
                  style={{ fontSize: '3.25rem', color: '#00b350' }}
                ></i>
              ) : (
                <i
                  className="fa-solid fa-circle-exclamation"
                  aria-hidden="true"
                  style={{ fontSize: '3.25rem', color: '#dc2626' }}
                ></i>
              )}
            </div>

            <h3
              id="verification-modal-title"
              style={{ margin: '0 0 0.75rem', fontSize: '1.35rem', fontWeight: 700, color: '#002438' }}
            >
              {modalState === 'success'
                ? 'Verification Successful'
                : modalState === 'empty'
                  ? 'Employee ID Required'
                  : 'Verification Failed'}
            </h3>

            <p style={{ margin: '0 0 1.5rem', fontSize: '1rem', lineHeight: 1.5, color: '#334155' }}>
              {modalState === 'success'
                ? `Your Employee ID (${VALID_EMPLOYEE_ID}) verified successfully.`
                : modalState === 'empty'
                  ? 'Please enter an Employee ID before checking verification.'
                  : `No verified employee record found for "${employeeId.trim()}". Please check the ID and try again.`}
            </p>

            <button
              type="button"
              onClick={closeModal}
              className="button cta"
              style={{ minWidth: '140px' }}
            >
              <span className="label">OK</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default VerificationPage;
