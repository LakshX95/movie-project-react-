function MovieCard({ movie }) {

    function onClickfavorite() {
        alert("Clicked!")
    }

    return(
        <div className="movie-card">
            <div className="movie-poster">
                <img src={movie.url} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={onClickfavorite}>
                        ❤️
                    </button>
                </div>
            </div>
            <div className="movie-details">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    )
}

export default MovieCard;