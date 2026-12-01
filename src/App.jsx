import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Heading from './components/Heading'
import Button from './components/Button'


function App() {

  return (
    <>
      {/* <h1 className='bg-red-600'>Salman</h1> */}
      {/* <Heading text={"Hello"} /> */}
      <Button  btnText={"Don't Click"}/>
      <Button btnText={"Click"}/>
      <Button className={"bg-amber-500"} btnText={"Now Click"}/>
    </>
  )
}

export default App
