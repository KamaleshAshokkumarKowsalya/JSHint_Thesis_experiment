function MovieRow({ title, movies }) {
  return (
    <section className="movie-row">
      <h3>{title}</h3>
      <div className="movie-strip">
        {movies.map((movie) => (
          <article className="movie-card" key={movie.id}>
            <img src={movie.thumb} alt={movie.title} loading="lazy" />
            <div className="movie-meta">
              <strong>{movie.title}</strong>
              <span>
                {movie.genre} | {movie.year}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MovieRow
