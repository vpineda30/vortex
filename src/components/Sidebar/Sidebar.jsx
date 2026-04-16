import { Gamepad2, LayoutDashboard, User, Banana } from 'lucide-react'
import './Sidebar.css'

export default function Sidebar({ activeTab, setActiveTab }) {
    return (
        <aside className='vortex-sidebar'>
            <div className="logo">
                <Banana size={35} />
                <h2>piniggas</h2>
            </div>

            <nav>
                <div className={`nav-item ${activeTab === 'dash' ? 'active' : ''}`} onClick={() => setActiveTab('dash')}>
                    <LayoutDashboard size={22} /> Dashboard
                </div>

                <div className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => setActiveTab('favorites')}>
                    <Gamepad2 size={22} /> Meus Jogos
                </div>

                <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
                    <User size={22} /> Perfil
                </div>
            </nav>
        </aside>
    )
}