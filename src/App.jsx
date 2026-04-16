import './App.css'
import { useState, useEffect } from 'react'
import { GameCard } from './components/GameCard/GameCard'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { games } from './server/games'
import Aos from 'aos'
import 'aos/dist/aos.css'

export default function App() {
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('dash')
  const filterGames = games.filter(() => activeTab === 'dash').filter((g) => g.title.toLowerCase().includes(search.toLowerCase()))

  useEffect(() => {
    Aos.init({ 
      duration: 500,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])
  
  return (
    <div className="vortex-app">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />     

      <main className="vortex-main">
        <Header search={search} setSearch={setSearch} />

        <div className="vortex-content">
          <h2 className="section-title">
            {activeTab === 'dash' && !search && 'Jogos Recentes'}
            {activeTab === 'favorites' && !search && 'Meus Favoritos'}
            {activeTab === 'profile' && !search && 'Perfil'}
          </h2>
          <div className="vortex-grid">{
            filterGames.length > 0 ? filterGames.map((g, index) => (
              <GameCard 
                key={g.id}
                title={g.title}
                category={g.category}
                banner={g.banner}
                index={index}
              />
            )) : activeTab === 'dash' ? 'Nenhum jogo encontrado' : activeTab === 'favorites' ? 'Nenhum jogo favorito' : 'Nenhum perfil'}
          </div>
        </div>
      </main>
    </div>
  )
}
