import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import MovieCard from './MovieCard'
import { MOVIES } from './movies.data'

interface useOutletContext {
  debouncedSearch: string
}

function App() {
  const { debouncedSearch } = useOutletContext<useOutletContext>()

  const movies = useMemo(() => {
    return MOVIES.filter(movie => 
      movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
  }, [debouncedSearch])

  return (
    <div>
      <main className='flex gap-6'>
        {movies.length ? movies.map(movie => (
            <MovieCard 
              key={movie.name}
              movie={movie}
            />
          )) : <p>Movies is not found</p>
        }
      </main>
    </div>
  )
}

export default App