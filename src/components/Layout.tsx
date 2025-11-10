import { useMemo, useState } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { useTheme } from "../hooks/useTheme"
import { useDebounce } from "../hooks/useDebounce"

export function Layout() {
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearch = useDebounce(searchTerm, 500) 
  const isHomePage = useMemo(() => pathname === '/', [pathname])
   
  return (
    <div className='min-h-screen w-full bg-white dark:bg-black 
    text-black dark:text-white px-6 py-5'>
      <header className="mb-10 flex items-center justify-between">
        <Link to='/'>
          <img 
            src="/netflix-logo.png" 
            alt="Netflix" 
            className='h-16 w-auto'
          />
        </Link>

        {isHomePage && (
          <div className='flex items-center gap-3'>
            <input 
              type="search" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder='Search...'
              className='border border-black/15 dark:border-white/15 px-2 
              py-1 rounded outline-0'
            />

            <button
              onClick={toggleTheme}
              className='flex items-center gap-2 text-sm px-3 py-1 rounded border border-white/20
              bg-black dark:bg-transparent text-white dark:text-white 
              hover:bg-gray-800 dark:hover:bg-white/20 
              transition-all duration-200 w-24'
            >
              {theme === 'dark' ? (
                <>
                  <span>☀️</span>
                  <span>Light</span>
                </>
              ) : (
                <>
                  <span>🌙</span>
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        )}
      </header>
      
      <Outlet context={{ debouncedSearch }} />
    </div>
  )
}