import HeroBanner from './components/HeroBanner.tsx'
import MovieRow from './components/MovieRow.jsx'
import { continueWatching, topPicks, trendingNow } from './data/movies.js'
import type { Movie } from './types'
import './App.css'

function App() {
  const trending = trendingNow as Movie[]
  const picks = topPicks as Movie[]
  const watching = continueWatching as Movie[]

  return (
    <div className="app-shell">
      <header className="top-nav">
        <h1 className="brand">NETFLIX</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">TV Shows</a>
          <a href="#">Movies</a>
          <a href="#">My List</a>
        </nav>
        <button className="profile-button">SJ</button>
      </header>

      <HeroBanner
        title="Arc Cipher"
        description="A cyber-heist thriller where every password unlocks another secret. Stream now in 4K."
      />

      <main className="catalog">
        <MovieRow title="Trending Now" movies={trending} />
        <MovieRow title="Top Picks for Sujai" movies={picks} />
        <MovieRow title="Continue Watching" movies={watching} />
      </main>
    </div>
  )
}

export default App
