import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-white h-[12%] w-screen flex items-center justify-between text-3xl absolute top-0 left-0 font-semibold' >
      <Link className='ml-2' to='/' >RecipeBook</Link>
     <div className='flex gap-5 mr-3'>
         <Link to='/' >Recipe</Link>
         <Link to='/recipe' >Recipedetails</Link>
     </div>
        
    </div>
  )
}

export default Navbar
