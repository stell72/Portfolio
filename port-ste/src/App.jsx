import { useState } from 'react'
import { Home } from './page/home'
import { AboutMe } from './page/AboutMe'
import { Projets } from './page/projets'
import { Skills } from './page/skills'
import { Contact } from './page/contact'
import { Header } from './components/header'
import './App.css'

function App() {

  return (
    <>
      <Header/>
      <Home/>
      <AboutMe/>
      <Projets/>
      <Skills/>
      <Contact/>
    </>
  )
}

export default App
