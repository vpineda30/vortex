import { Gamepad2, LayoutDashboard, User } from 'lucide-react'
import './Sidebar.css'

export default function Sidebar() {
    return (
        <aside className='vortex-sidebar'>
            <div className="logo">
                <h2>piniggas</h2>
            </div>

            <nav>
                <div className="nav-item active">
                    <LayoutDashboard size={20} />
                    Dashboard
                </div>

                <div className="nav-item">
                    <Gamepad2 />
                    Meus Jogos
                </div>

                <div className="nav-item">
                    <User />
                    Perfil
                </div>
            </nav>
        </aside>
    )
}