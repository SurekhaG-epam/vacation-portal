import LeaveBalanceCard from './components/LeaveBalanceCard'
import { dashboardFixture } from './data/dashboardFixture'

const tabs = ['Dashboard', 'Requests', 'Balances', 'Notifications'] as const

export default function App() {
  return (
    <main className="portal">
      <header className="topbar">
        <nav aria-label="Primary navigation">
          {tabs.map((tab) => (
            <button
              type="button"
              className={tab === 'Dashboard' ? 'nav-tab active' : 'nav-tab'}
              key={tab}
            >
              {tab}
            </button>
          ))}
        </nav>
        <button type="button" className="add-request">+ Add request</button>
      </header>

      <section className="dashboard-overview" aria-label="Dashboard overview">
        {dashboardFixture.leaveCards.map((card) => (
          <LeaveBalanceCard
            key={card.id}
            title={card.title}
            value={card.value}
            progressLabel={card.progressLabel}
          />
        ))}
      </section>

      <section className="requests-section" aria-labelledby="my-requests-heading">
        <h1 id="my-requests-heading">My requests</h1>
        <div className="request-filters" role="group" aria-label="Request category filters">
          {dashboardFixture.requestCategories.map((category) => (
            <button
              type="button"
              className="filter"
              key={category.label}
              aria-label={`${category.label} ${category.count} requests`}
            >
              <span>{category.label}</span>
              <span className="badge" aria-label={`${category.count} requests`}>{category.count}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}
