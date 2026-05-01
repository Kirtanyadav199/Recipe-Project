import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Recipe from './pages/Recipe'
import RecipeDetail from './pages/RecipeDetail'

const App = () => {
  return (
    <div className='h-screen w-screen bg-black' >
      <Navbar/>

      <Routes>
        <Route to='/' element={<Home/>}/>
         <Route to='/recipe' element={<Recipe/>}/>
          <Route to='/recipedetails' element={<RecipeDetail/>}/>


      </Routes>
    </div>
  )
}

export default App
