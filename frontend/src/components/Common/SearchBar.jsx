
import React, { useState } from 'react'
import { HiMagnifyingGlass, HiMiniXMark } from 'react-icons/hi2'

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSearchToggle = () => {
    setIsOpen(!isOpen);
  }

  const handleSearch = (e)=> {

    e.preventDefault()
    setIsOpen(false)
    console.log("seaerchTerm :", searchTerm)

  }

  return (
    <div className={`flex justify-center items-center transition-all duration-300 ${
      isOpen
        ? "absolute top-0 left-0 h-24 z-50 w-full bg-white"
        : "w-auto"
    }`}>

      {isOpen ? (
        <form onSubmit={handleSearch} className='relative flex items-center justify-center w-full'>

          <div className='relative w-1/2'>

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder='Search'
              className='w-full pl-4 pr-12 py-2 bg-gray-100 rounded-lg focus:outline-none placeholder:text-gray-700'
            />

            {/* Search Icon */}
            <button
              type='submit'
              className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800'
            >
              <HiMagnifyingGlass className='w-6 h-6' />
            </button>

          </div>

          <button
            type='button'
            onClick={handleSearchToggle}
            className='absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-600 hover:text-gray-800'
          >
            <HiMiniXMark className='w-6 h-6'/>
          </button>

        </form>
      ) : (
        <button onClick={handleSearchToggle}>
          <HiMagnifyingGlass className='h-6 w-6' />
        </button>
      )}

    </div>
  )
}

export default SearchBar
