import React, { useEffect, useState } from 'react';
import './AnimeList.css'; // Certifique-se de criar este arquivo CSS para estilos

export default function AnimeList() {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    fetch('https://api.jikan.moe/v4/anime')
      .then(response => response.json())
      .then(data => {
        setAnimes(data.data); // Ajuste conforme a estrutura da resposta da API
        setLoading(false);
      })
      .catch(error => {
        console.error('Erro ao buscar animes:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      <h2>Lista de Animes</h2>
      <ul>
        {animes.map(anime => (
          <li key={anime.mal_id}>
            <img src={anime.images.jpg.image_url} alt={anime.title} width="100" />
            <ul>
              <li>
                {anime.title}
              </li>
            </ul>
            <ul>
              <li>
               Episódios: {anime.episodes}
              </li>
            </ul>
            <ul>
              <li>
              status: {anime.status}
              </li>
            </ul>
           
            - Score: {anime.score} - Popularidade: {anime.popularity} -
            - rating: {anime.rating}

          </li>
        ))}
      </ul>
    </div>
  );
}

// export default AnimeList;