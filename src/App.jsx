import React from 'react'
import useTheme from './context/ThemeModeContext'

const App = () => {

  const {Mode, DarkMode, LightMode} = useTheme();
  return (
    <div>
      <h1>hello mam <p>lorem*10000</p></h1>
    </div>
  )
}

export default App
