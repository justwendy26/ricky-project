import React, { useContext } from 'react'
import { Link } from 'react-router'
import Button from './Button'
import { DataContext } from '../context/FetchContext'

function Navigation() {
  const { count, setCount } = useContext(DataContext);

  return (
    <nav className='h-14 flex items-center justify-between bg-gray-400 text-white px-6 m-2'>
      {/* hamburger for mobile screens */}
        <div className="flex md:hidden flex-col gap-2">
          <div className="h-1 bg-black w-10"></div>
          <div className="h-1 bg-black w-10"></div>
          <div className="h-1 bg-black w-10"></div>
        </div>
        <div className='hidden md:flex items-center gap-4'>
            <Link to={'/'}>Home</Link>
            <Link to={'/characters'}>Characters</Link>
            <Link to={'/form'}>Form</Link>
            <Link to={'/settings'}>Settings</Link>
        </div>
        <button onClick={() => setCount(count + 1)}>Cart Items: { count }</button>
    </nav>
  )
}

export default Navigation