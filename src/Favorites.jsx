import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favorites, toggleFavorite }) {
  const favoriteServices = services.filter(item =>
    favorites.includes(item.id)
  )

  return <>
    <h1>Servicii favorite</h1>

    {favoriteServices.length === 0 && (
      <>
        <p>Nu ai servicii favorite.</p>
        <Link to="/">Înapoi la catalog</Link>
      </>
    )}

    <div className="grid">
      {favoriteServices.map(item => (
        <ServiceCard key={item.id} service={item}>
          <button onClick={() => toggleFavorite(item.id)}>
            Elimină din favorite
          </button>
        </ServiceCard>
      ))}
    </div>
  </>
}