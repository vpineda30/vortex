import './App.css'
import { GameCard } from './components/GameCard/GameCard'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { games } from './server/games'

export default function App() {
  return (
    <div className="vortex-app">
      <Sidebar />

      <main className="vortex-main">
        <Header />

        <div className="vortex-content">
          <h2 className="section-title">Jogo Recentes</h2>
          <div className="vortex-grid">{
            games.map((g) => (
              <GameCard
                key={g.id}
                title={g.title}
                category={g.category}
                banner={g.banner}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
