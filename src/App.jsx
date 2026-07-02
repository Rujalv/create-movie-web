
import './css/App.css'
import MovieCard from './Components/MovieCard'
import Navbar from './Components/Navbar';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import { MovieProvider } from './contexts/MovieContext';
import { Routes,Route } from 'react-router-dom';



function App() {
  const movieNumber=2;
  
return (
  <MovieProvider>
    <Navbar/>

    <main className='main-contant'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/favorites' element={<Favorites/>}/>
      </Routes>
    </main>

  </MovieProvider>

  )
}

export default App;
