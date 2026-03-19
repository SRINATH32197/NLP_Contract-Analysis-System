import { useState } from 'react';

type ContractViewProps = {
  contractId: string | null;
  onBack: () => void;
};

// Mock CUAD Extracted Clauses
const mockClauses = [
  { id: 1, type: 'Effective Date', text: 'This Master Service Agreement is entered into on October 1st, 2026.', risk: 'low', page: 1 },
  { id: 2, type: 'Parties', text: 'By and between Acme Corp (Client) and Globex Solutions LLC (Provider).', risk: 'low', page: 1 },
  { id: 3, type: 'Governing Law', text: 'This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware.', risk: 'low', page: 2 },
  { id: 4, type: 'Uncapped Liability', text: 'PROVIDER SHALL INDEMNIFY AND HOLD HARMLESS CLIENT FOR ALL DIRECT, INDIRECT, PUNITIVE, AND CONSEQUENTIAL DAMAGES, WITHOUT CAP OR LIMITATION.', risk: 'high', riskDetail: 'Uncapped consequential damages identified. Exposes Provider to infinite financial risk.', page: 4 },
  { id: 5, type: 'Non-Compete', text: 'During the term of this Agreement and for five (5) years thereafter, Provider shall not directly or indirectly provide similar services to any competitor of Client.', risk: 'medium', riskDetail: '5-year duration is exceptionally long for standard non-competes in this jurisdiction.', page: 5 },
  { id: 6, type: 'Termination for Convenience', text: 'Client may terminate this Agreement at any time with five (5) days prior written notice.', risk: 'high', riskDetail: 'Short notice period (5 days). Standard is 30+ days.', page: 6 }
];

export default function ContractView({ contractId, onBack }: ContractViewProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedClause, setSelectedClause] = useState<number | null>(null);

  const filteredClauses = mockClauses.filter(c => activeFilter === 'all' || c.risk === activeFilter);

  return (
    <div className="animate-fade-in" style={{ height: '100%' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="btn-secondary" style={{ padding: '8px 16px', display: 'flex', gap: '8px', alignItems: 'center' }} onClick={onBack}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Back
          </button>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{contractId === 'acme-msa-123' ? 'Master Service Agreement - Acme Corp' : contractId === 'globex-nda-456' ? 'NDA - Globex Inc' : 'Document Analysis'}</h2>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary">Export JSON</button>
          <button className="btn-primary">Generate Summary</button>
        </div>
      </div>

      <div className="contract-view">
        {/* Left Side: Document Viewer Placeholder */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Document Viewer (Page 4/12)</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ padding: '4px', background: 'var(--bg-glass)', borderRadius: '4px' }}>-</button>
              <button style={{ padding: '4px', background: 'var(--bg-glass)', borderRadius: '4px' }}>+</button>
            </div>
          </div>
          <div className="pdf-viewer-placeholder">
             {/* Simulating a highlighted PDF text */}
            <div style={{ width: '80%', height: '80%', background: '#fff', borderRadius: '4px', padding: '40px', color: '#1a1a1a', fontFamily: 'serif', overflowY: 'auto', position: 'relative' }}>
               <h2 style={{ color: '#000', marginBottom: '24px', fontFamily: 'serif' }}>4. LIABILITY AND INDEMNIFICATION</h2>
               <p style={{ lineHeight: '1.8', marginBottom: '16px', textAlign: 'justify' }}>
                 4.1 Standard of Care. The Provider shall perform the Services with the highest standard of care and in accordance with all applicable laws and regulations.
               </p>
               <p style={{ lineHeight: '1.8', marginBottom: '16px', textAlign: 'justify', background: selectedClause === 4 ? 'rgba(239, 68, 68, 0.2)' : 'transparent', borderRadius: '2px', padding: selectedClause === 4 ? '4px' : '0' }}>
                 4.2 Indemnification. <mark style={{ background: 'rgba(239, 68, 68, 0.3)', padding: '2px 4px', borderRadius: '4px' }}>PROVIDER SHALL INDEMNIFY AND HOLD HARMLESS CLIENT FOR ALL DIRECT, INDIRECT, PUNITIVE, AND CONSEQUENTIAL DAMAGES, WITHOUT CAP OR LIMITATION.</mark> This obligation survives the termination of the agreement.
               </p>
               <p style={{ lineHeight: '1.8', marginBottom: '16px', textAlign: 'justify' }}>
                 4.3 Insurance. During the Term, Provider shall maintain comprehensive general liability insurance in the amount of $2,000,000 per occurrence.
               </p>
            </div>
          </div>
        </div>

        {/* Right Side: Clause Analysis Sidebar */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          
          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Extracted Clauses</h3>
          
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            <button className={`btn-secondary ${activeFilter === 'all' ? 'active' : ''}`} style={{ padding: '4px 12px', fontSize: '0.75rem', borderColor: activeFilter === 'all' ? 'var(--accent-primary)' : '' }} onClick={() => setActiveFilter('all')}>All (6)</button>
            <button className="badge badge-high" style={{ cursor: 'pointer', opacity: activeFilter === 'high' ? 1 : 0.6 }} onClick={() => setActiveFilter(activeFilter === 'high' ? 'all' : 'high')}>High (2)</button>
            <button className="badge badge-medium" style={{ cursor: 'pointer', opacity: activeFilter === 'medium' ? 1 : 0.6 }} onClick={() => setActiveFilter(activeFilter === 'medium' ? 'all' : 'medium')}>Medium (1)</button>
          </div>

          <div className="clause-sidebar">
            {filteredClauses.map(clause => (
              <div 
                key={clause.id} 
                className={`clause-card glass-panel`}
                style={{ 
                  borderLeft: `4px solid var(--risk-${clause.risk})`,
                  borderColor: selectedClause === clause.id ? 'var(--accent-primary)' : undefined,
                  borderLeftColor: `var(--risk-${clause.risk})`
                }}
                onClick={() => setSelectedClause(clause.id)}
              >
                <div className="clause-header">
                  <span className="clause-type">{clause.type}</span>
                  <span className={`badge badge-${clause.risk}`}>
                    {clause.risk} risk
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '8px', display: 'flex', gap: '8px' }}>
                  <span>Pg {clause.page}</span>
                  <span>•</span>
                  <span>Conf: 94.2%</span>
                </div>
                <div className="clause-text">
                  "{clause.text}"
                </div>
                {clause.riskDetail && (
                  <div style={{ marginTop: '12px', padding: '8px', background: `var(--risk-${clause.risk}-bg)`, borderRadius: '4px', fontSize: '0.75rem', color: `var(--risk-${clause.risk})` }}>
                    <strong>Risk Note:</strong> {clause.riskDetail}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
