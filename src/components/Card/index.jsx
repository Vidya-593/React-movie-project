import './index.css'
import MovieDetails from '../Container/index.jsx'
const moviesList = [
    {
        uniqueNo: 1,
        imgUrl: "https://th-i.thgim.com/public/entertainment/movies/khrwfv/article69908639.ece/alternates/FREE_1200/Nani.jpeg",
        movieName: "The Paradise",
        heroName: "Nani",
        heroineName: "Sonali Kulkarni",
        director: "Srikanth Odela"
    },
    {
        uniqueNo: 2,
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1FX81OXBl5TNp99Od4suI7JnAxkFYv5IydFky6fzd5A&s=10",
        movieName: "Vrushakarma",
        heroName: "Naga Chaitanya",
        heroineName: "Meenakshi Chaudhary",
        director: "Karthik Dandu"
    },
    {
        uniqueNo: 3,
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ02a3JGNJux6XfOEELuPembq7oQ095KG3Bq4aTeXD2ojYc1_jCxmxqfl37&s=10",
        movieName: "Alias Rukmini",
        heroName: "Nithiin",
        heroineName: "Aafiya Sayed",
        director: "Muralikanth Devasoth"
    },
    {
        uniqueNo: 4,
        imgUrl: "https://m.media-amazon.com/images/M/MV5BNWEwMTZkNmYtYTBhNi00ZmU1LWExM2EtNmJlNjU2ZGM2ZTk3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        movieName: "Bhogi",
        heroName: "Sharwanand",
        heroineName: "Anupama Parameswaran",
        director: "Not confirmed"
    },
    {
        uniqueNo: 5,
        imgUrl: "https://m.media-amazon.com/images/M/MV5BYzVkMzhiZDgtMWNjMS00NzJmLTk1NjItOWRiNDg4M2YwYmVjXkEyXkFqcGc@._V1_.jpg",
        movieName: "Aakasamlo Oka Tara",
        heroName: "Dulquer Salmaan",
        heroineName: "Satvika Veeravalli",
        director: "Not confirmed"
    },
    {
        uniqueNo: 6,
        imgUrl: "https://m.media-amazon.com/images/M/MV5BYTY5ZWY1MDUtNDBjMy00MGZjLWIzOGMtY2I5ZTY5OWIxYWE1XkEyXkFqcGc@._V1_.jpg",
        movieName: "ENE Repeat",
        heroName: "Vishwak Sen",
        heroineName: "Not confirmed",
        director: "Not confirmed"
    },
    {
        uniqueNo: 7,
        imgUrl: "https://cdn.district.in/movies-assets/images/cinema/_Poster-7e11a9f0-7ea0-11f1-b643-5bca1f306a1b.jpg",
        movieName: "Don't Trouble the Trouble",
        heroName: "Fahadh Faasil",
        heroineName: "Ssara Palekar",
        director: "Shashank Yeleti"
    },
    {
        uniqueNo: 8,
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiNb-NrtygQG6vi18HIm64H3j9oeD_1hR0ddnXNzWrkg&s=10",
        movieName: "Sigma",
        heroName: "Sundeep Kishan",
        heroineName: "Faria Abdullah",
        director: "Jason Sanjay"
    },
    {
        uniqueNo: 9,
        imgUrl: "https://upload.wikimedia.org/wikipedia/en/6/62/Garividi_Lakshmi_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
        movieName: "Garividi Lakshmi",
        heroName: "Rag Mayur",
        heroineName: "Anandhi",
        director: "Gowri Naidu Jammu"
    },
    {
        uniqueNo: 10,
        imgUrl: "https://cdn.district.in/movies-assets/images/cinema/ittlu-arjun-6295f3d0-d84a-11f1-9fac-5da58c48cdb6.jpg",
        movieName: "Itlu Arjuna",
        heroName: "Aniesh Reddy",
        heroineName: "Anaswara Rajan",
        director: "Mahesh Uppala"
    }
];


const Card = () => {
    return (
        <div className='movies-container'>
            <h1>MOVIES</h1>
            <div className='movies-container'>
                {moviesList.map((eachitem) => (
                    <MovieDetails moviesList={eachitem} key={eachitem.uniqueNo} />
                ))}
            </div>
        </div>
    )
}
export default Card