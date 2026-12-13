import './index.css'
const MovieDetails = (props) => {
    const { moviesList } = props
    const { imgUrl, movieName, heroName, heroineName, director } = moviesList
    return (
        <div className='head'>
            <div className='sub'>
                <img src={imgUrl} alt="icon" />
                <ul>
                    <h1><li>MOVIE:{movieName}</li></h1>
                    <h2><li>Hero:{heroName}</li></h2>
                    <h2><li>Heroine:{heroineName}</li></h2>
                    <h2><li>Director:{director}</li></h2>
                </ul>
            </div>
        </div>
    )
}
export default MovieDetails
