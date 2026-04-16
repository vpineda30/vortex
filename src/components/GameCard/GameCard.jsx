import './GameCard.css'
import { Play } from 'lucide-react'

export function GameCard({ title, category, banner, index }) {
    return (
        <div className='vortex-card' data-aos="fade-up" data-aos-delay={index * 100}>
            <div className="card-img">
                <img src={banner} width={300} alt={title} />
            </div>

            <div className="card-info">
                <h4>{title}</h4>
                <p>{category}</p>

                <button className="play-btn">
                    <Play size={14} fill='rgb(139, 58, 0)' />
                    Jogar Agora
                </button>
            </div>
        </div>
    )
}