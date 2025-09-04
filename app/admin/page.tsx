"use client"

import { useState } from "react"

async function api(path: string, body: any) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  return res.json()
}

export default function AdminPage() {
  const [userId, setUserId] = useState("")
  const [decision, setDecision] = useState<"approve" | "reject">("approve")
  const [reason, setReason] = useState("")
  const [result, setResult] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = async () => {
    setIsSubmitting(true)
    try {
      const data = await api("/api/admin/decision", { user_id: userId, decision, reason })
      setResult(data)
    } catch (error) {
      setResult({ error: "Failed to submit decision" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <style jsx>{`
        .main {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          padding: 2rem 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .container {
          max-width: 28rem;
          background: white;
          border-radius: 1.5rem;
          padding: 2rem;
          border: 1px solid #e2e8f0;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .icon-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 3.5rem;
          height: 3.5rem;
          background: #f3f4f6;
          border-radius: 1rem;
          margin-bottom: 1rem;
        }
        .icon {
          width: 2rem;
          height: 2rem;
          color: #7c3aed;
        }
        .title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
        }
        .subtitle {
          color: #6b7280;
          margin: 0.5rem 0 0 0;
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .field {
          display: flex;
          flex-direction: column;
        }
        .label {
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.5rem;
        }
        .input-wrapper {
          position: relative;
        }
        .input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: #f9fafb;
          border: 1px solid #d1d5db;
          border-radius: 0.75rem;
          color: #1f2937;
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        .input:focus {
          outline: none;
          border-color: #7c3aed;
          box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
        }
        .input::placeholder {
          color: #9ca3af;
        }
        .input-icon {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          width: 1.25rem;
          height: 1.25rem;
          color: #6b7280;
        }
        .button-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        .decision-btn {
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          border: 1px solid #d1d5db;
          background: #f9fafb;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .decision-btn.active {
          background: #7c3aed;
          border-color: #7c3aed;
          color: white;
        }
        .decision-btn:hover {
          background: #f3f4f6;
        }
        .decision-icon {
          width: 1.25rem;
          height: 1.25rem;
        }
        .submit-btn {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          color: white;
          border: none;
          border-radius: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }
        .submit-btn:hover {
          background: linear-gradient(135deg, #6d28d9, #9333ea);
          transform: translateY(-1px);
        }
        .submit-btn:disabled {
          background: rgba(168, 85, 247, 0.5);
          cursor: not-allowed;
          transform: none;
        }
        .result {
          margin-top: 1.5rem;
          padding: 1rem;
          border-radius: 0.75rem;
          background: rgba(168, 85, 247, 0.1);
          border: 1px solid rgba(168, 85, 247, 0.2);
        }
        .result.error {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.2);
        }
        .result-header {
          display: flex;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .result-icon {
          width: 1.25rem;
          height: 1.25rem;
          margin-right: 0.5rem;
          color: #a855f7;
        }
        .result-icon.error {
          color: #ef4444;
        }
        .result-title {
          font-weight: 600;
          color: #1f2937;
          margin: 0;
        }
        .result-content {
          font-size: 0.875rem;
          color: #4b5563;
          white-space: pre-wrap;
          word-break: break-words;
        }
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <main className="main">
        <div className="container">
          <div className="header">
            <div className="icon-wrapper">
              <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 className="title">Admin Decision Panel</h1>
            <p className="subtitle">Approve or reject user applications</p>
          </div>

          <div className="form">
            <div className="field">
              <label className="label">User ID (mobile)</label>
              <div className="input-wrapper">
                <input
                  className="input"
                  placeholder="Enter user ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                />
                <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>

            <div className="field">
              <label className="label">Decision Type</label>
              <div className="button-group">
                <button
                  className={`decision-btn ${decision === "approve" ? "active" : ""}`}
                  onClick={() => setDecision("approve")}
                >
                  <svg className="decision-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Approve</span>
                </button>
                <button
                  className={`decision-btn ${decision === "reject" ? "active" : ""}`}
                  onClick={() => setDecision("reject")}
                >
                  <svg className="decision-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Reject</span>
                </button>
              </div>
            </div>

            {decision === "reject" && (
              <div className="field">
                <label className="label">Reason for rejection</label>
                <div className="input-wrapper">
                  <input
                    className="input"
                    placeholder="Provide a reason for rejection"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                  <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            )}

            <button 
              className="submit-btn"
              onClick={submit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <svg className="spin" style={{width: '1.25rem', height: '1.25rem'}} fill="none" viewBox="0 0 24 24">
                    <circle style={{opacity: 0.25}} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path style={{opacity: 0.75}} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg style={{width: '1.25rem', height: '1.25rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Submit {decision === "approve" ? "Approval" : "Rejection"}
                </>
              )}
            </button>
          </div>

          {result && (
            <div className={`result ${result.error ? "error" : ""}`}>
              <div className="result-header">
                <svg className={`result-icon ${result.error ? "error" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {result.error ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  )}
                </svg>
                <h3 className="result-title">
                  {result.error ? "Error" : "Success"}
                </h3>
              </div>
              <pre className="result-content">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </main>
    </>
  )
}