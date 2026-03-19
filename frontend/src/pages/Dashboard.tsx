import { useState, useRef } from 'react';

type DashboardProps = {
  onNavigateToContract: (id: string) => void;
};

export default function Dashboard({ onNavigateToContract }: DashboardProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      simulateUpload();
    }
  };

  const simulateUpload = () => {
    setIsUploading(true);
    // Simulate API call
    setTimeout(() => {
      setIsUploading(false);
      onNavigateToContract('sample-contract-123');
    }, 1500);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Welcome back, JD.</h1>
          <p style={{ color: 'var(--text-secondary)' }}>You have 2 contracts pending review.</p>
        </div>
        <button className="btn-primary" onClick={handleUploadClick}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
          Upload Contract
        </button>
      </div>

      {/* Stats row */}
      <div className="dashboard-grid glass-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, padding: 0, marginBottom: '32px' }}>
        <div className="stat-card" style={{ borderRight: '1px solid var(--border-light)' }}>
          <span className="stat-title">Total Processed</span>
          <span className="stat-value">1,204</span>
        </div>
        <div className="stat-card" style={{ borderRight: '1px solid var(--border-light)' }}>
          <span className="stat-title">Pending Review</span>
          <span className="stat-value" style={{ color: 'var(--risk-medium)' }}>2</span>
        </div>
        <div className="stat-card" style={{ borderRight: '1px solid var(--border-light)' }}>
          <span className="stat-title">High Risk</span>
          <span className="stat-value" style={{ color: 'var(--risk-high)' }}>14</span>
        </div>
        <div className="stat-card">
          <span className="stat-title">Avg processing time</span>
          <span className="stat-value">4.2s</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        
        {/* Recent Contracts Table */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>Recent Contracts</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-light)' }}>
                <th style={{ paddingBottom: '12px', fontWeight: 500 }}>Document Name</th>
                <th style={{ paddingBottom: '12px', fontWeight: 500 }}>Date Uploaded</th>
                <th style={{ paddingBottom: '12px', fontWeight: 500 }}>Status</th>
                <th style={{ paddingBottom: '12px', fontWeight: 500 }}>Risk Level</th>
                <th style={{ paddingBottom: '12px', fontWeight: 500, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="24" height="24" fill="none" stroke="var(--risk-high)" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                  <div>
                    <div style={{ fontWeight: 500 }}>Master Service Agreement - Acme Corp</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>PDF • 2.4 MB</div>
                  </div>
                </td>
                <td style={{ padding: '16px 0' }}>2 hours ago</td>
                <td style={{ padding: '16px 0' }}><span className="badge badge-low">Processed</span></td>
                <td style={{ padding: '16px 0' }}><span className="badge badge-high">High Risk</span></td>
                <td style={{ padding: '16px 0', textAlign: 'right' }}>
                  <button className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.875rem' }} onClick={() => onNavigateToContract('acme-msa-123')}>Review</button>
                </td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="24" height="24" fill="none" stroke="var(--risk-low)" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                  <div>
                    <div style={{ fontWeight: 500 }}>NDA - Globex Inc.docx</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>DOCX • 1.1 MB</div>
                  </div>
                </td>
                <td style={{ padding: '16px 0' }}>Yesterday</td>
                <td style={{ padding: '16px 0' }}><span className="badge badge-low">Processed</span></td>
                <td style={{ padding: '16px 0' }}><span className="badge badge-low">Low Risk</span></td>
                <td style={{ padding: '16px 0', textAlign: 'right' }}>
                  <button className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.875rem' }} onClick={() => onNavigateToContract('globex-nda-456')}>View</button>
                </td>
              </tr>
              <tr>
                <td style={{ padding: '16px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="24" height="24" fill="none" stroke="var(--risk-medium)" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                  <div>
                    <div style={{ fontWeight: 500 }}>Employment Contract - John Doe</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Scanned PDF • 5.1 MB</div>
                  </div>
                </td>
                <td style={{ padding: '16px 0' }}>2 days ago</td>
                <td style={{ padding: '16px 0' }}><span className="badge badge-low">Processed</span></td>
                <td style={{ padding: '16px 0' }}><span className="badge badge-medium">Medium Risk</span></td>
                <td style={{ padding: '16px 0', textAlign: 'right' }}>
                  <button className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.875rem' }} onClick={() => onNavigateToContract('employment-789')}>View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Quick Upload Panel */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>Analyze New Document</h3>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }}
            accept=".pdf,.docx,.jpg,.png"
          />

          <div 
            className={`upload-zone ${isUploading ? 'active' : ''}`}
            onClick={handleUploadClick}
          >
            {isUploading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid var(--border-light)', borderTopColor: 'var(--accent-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <div style={{ fontWeight: 500 }}>Extracting text (OCR)...</div>
                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
              </div>
            ) : (
              <>
                <div className="upload-icon">
                  <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                </div>
                <h4 style={{ marginBottom: '8px', fontSize: '1.1rem' }}>Click or drag file to upload</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Supports PDF, DOCX, JPG, PNG (Max 50MB)</p>
              </>
            )}
          </div>
          
          <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <svg width="20" height="20" fill="none" stroke="var(--accent-secondary)" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: '2px' }}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              <div>
                <span style={{ fontWeight: 600, fontSize: '0.875rem', display: 'block', marginBottom: '4px' }}>How it works</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  LexScan uses LayoutLM and RoBERTa to extract structured text & automatically highlight risks across 41 CUAD legal categories.
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
