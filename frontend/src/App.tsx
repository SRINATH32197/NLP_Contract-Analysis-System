import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import ContractView from './pages/ContractView'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null)

  const navigateToContract = (id: string) => {
    setSelectedContractId(id)
    setCurrentPage('contract')
  }

  const navigateTo = (page: string) => {
    setCurrentPage(page)
    setSelectedContractId(null)
  }

  return (
    <div className="layout-container">
      <Sidebar currentPage={currentPage} onNavigate={navigateTo} />
      
      <main className="main-content">
        <header className="main-header">
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>
              {currentPage === 'dashboard' ? 'Overview' : 
               currentPage === 'contract' ? 'Document Analysis' :
               currentPage === 'search' ? 'Semantic Search' : 'Settings'}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span className="badge badge-low">System Online</span>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
            }}>JD</div>
          </div>
        </header>

        <div className="page-wrapper animate-fade-in">
          {currentPage === 'dashboard' && <Dashboard onNavigateToContract={navigateToContract} />}
          {currentPage === 'contract' && <ContractView contractId={selectedContractId} onBack={() => navigateTo('dashboard')} />}
          {currentPage === 'search' && <div className="glass-panel" style={{ padding: 40, textAlign: 'center' }}><h2>Semantic Search</h2><p>Feature in development.</p></div>}
          {currentPage === 'settings' && <div className="glass-panel" style={{ padding: 40, textAlign: 'center' }}><h2>Settings</h2><p>Feature in development.</p></div>}
        </div>
      </main>
    </div>
  )
}

export default App
