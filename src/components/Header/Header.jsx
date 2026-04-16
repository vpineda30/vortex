import { Bell, Search, Zap } from "lucide-react";
import './Header.css'

export default function Header({ search, setSearch }) {
    return (
        <header className="vortex-header">
            <div className="user-info">
                <h3>Bem Vindo, <span className="destaque">Ricardo</span></h3>
                <p>Status: Online no Level 01</p>
            </div>

            <div className="search-bar">
                <Search size={20} />
                <input type="text" placeholder="Buscar jogos..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div className="header-actions">
                <div className="badge">
                    <Zap size={14} />
                    <span>Pro Player</span>
                </div>

                <button className="notificacoes">
                    <Bell size={20} />
                </button>
            </div>
        </header>
    )
}