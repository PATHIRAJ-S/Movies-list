import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import MovieList from './components/MovieList.jsx'
import Footer from './components/Footer.jsx'
import './styles/App.css'

const movies = [
  {
    id: 1,
    title: "Leo",
    year: 2023,
    rating: 8.2,
    genre: "Action",
    duration: "2h 44m",
    language: "Tamil",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuNgsWzL91B8ayjImzSZKGjRo_lWRAPh_iRONRKG-qNQ&s=10",
    description: "A calm cafe owner discovers dark secrets from his past when a gang of criminals starts hunting him down."
  },
  {
    id: 2,
    title: "Jailer",
    year: 2023,
    rating: 7.6,
    genre: "Action",
    duration: "2h 48m",
    language: "Tamil",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWyHgGZhHyX0p3TnWyeVb0i7o9CyaRXSdSMxh69y84dQ&s=10",
    description: "A retired jailer sets out on a mission to save his son and takes down a dangerous smuggling gang."
  },
  {
    id: 3,
    title: "Vikram",
    year: 2022,
    rating: 8.4,
    genre: "Thriller",
    duration: "2h 55m",
    language: "Tamil",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS49GXzAWgjJg0CfxiCLguYmDl8QXX8AtXY4cDLtNOSIQ&s=10",
    description: "A black ops team investigates a series of murders that leads them to a massive drug racket."
  },
  {
    id: 4,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: "Sci-Fi",
    duration: "2h 28m",
    language: "English",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    description: "A skilled thief is given a chance to erase his past crimes by planting an idea into a target's mind."
  },
  {
    id: 5,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: "Action",
    duration: "2h 32m",
    language: "English",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces his greatest challenge yet when the Joker plunges Gotham into chaos."
  },
  {
    id: 6,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    genre: "Sci-Fi",
    duration: "2h 49m",
    language: "English",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A team of explorers travel through a wormhole in space to ensure humanity's survival."
  },
  {
    id: 7,
    title: "RRR",
    year: 2022,
    rating: 8.9,
    genre: "Action",
    duration: "3h 7m",
    language: "Telugu",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5EVKzT7Q76aQO20t933sVRyMaKFlnNaSNqCfkl51YMw&s=10",
    description: "Two revolutionaries fight against British rule in this fictional story of friendship and sacrifice."
  },
  {
    id: 8,
    title: "Pushpa: The Rise",
    year: 2021,
    rating: 7.6,
    genre: "Action",
    duration: "2h 59m",
    language: "Telugu",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6ly3al1YkzIRNOdtakS4X2JguuhNJ3jVgQfTjiy6EMg&s=10",
    description: "A laborer rises through the ranks of a red sandalwood smuggling syndicate."
  },
  {
    id: 9,
    title: "3 Idiots",
    year: 2009,
    rating: 8.4,
    genre: "Comedy",
    duration: "2h 50m",
    language: "Hindi",
    poster: "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    description: "Two friends search for their long lost companion who inspired them to think differently in college."
  },
  {
    id: 10,
    title: "Dangal",
    year: 2016,
    rating: 8.4,
    genre: "Drama",
    duration: "2h 41m",
    language: "Hindi",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD95WTECjD-culSRE59InBGqkzG9-nopa73Y1q9Mvdbg&s=10",
    description: "A former wrestler trains his daughters to become India's first world-class female wrestlers."
  },
  {
    id: 11,
    title: "Spider-Man: No Way Home",
    year: 2021,
    rating: 8.2,
    genre: "Action",
    duration: "2h 28m",
    language: "English",
    poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    description: "Peter Parker seeks help from Doctor Strange after his identity is revealed to the world."
  },
  {
    id: 12,
    title: "Kantara",
    year: 2022,
    rating: 8.3,
    genre: "Drama",
    duration: "2h 30m",
    language: "Kannada",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT40GAlBcgUKh7vOt95a0ftnZ_Au11v1msYkvsqnd5law&s=10",
    description: "A small village clashes with a forest officer over land that holds a mysterious divine power."
  },
  {
    id: 13,
    title: "The Godfather",
    year: 1972,
    rating: 9.2,
    genre: "Crime",
    duration: "2h 55m",
    language: "English",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son."
  },
  {
    id: 14,
    title: "Master",
    year: 2021,
    rating: 7.3,
    genre: "Action",
    duration: "2h 59m",
    language: "Tamil",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2o1zscGAQj4ukylCYIyInxNJaAgU7XcndTOSJZzu8Vg&s=10",
    description: "An alcoholic professor is sent to a juvenile school where he clashes with a dangerous gangster."
  }
]

function App() {
  const [searchText, setSearchText] = useState("")

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <div className="app">
      <Header />
      <SearchBar searchText={searchText} setSearchText={setSearchText} />
      <MovieList movies={filteredMovies} />
      <Footer />
    </div>
  )
}

export default App
