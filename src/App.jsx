import React from "react"
import { backgrounds } from "./backgrounds"
import SpotifyPlayer from "./components/SpotifyPlayer"

function App() {
  const [currentBgIndex, setCurrentBgIndex] = React.useState(0)

  
  // useEffect to change background image style of body
  React.useEffect(()=> {
    const bg = backgrounds[currentBgIndex].bg
    console.log(bg)
    console.log("effect ran")

    document.body.style.backgroundImage = `url(${bg})`
  },[currentBgIndex])

  function toggleThemes() {
    if (currentBgIndex === backgrounds.length-1) {
      setCurrentBgIndex(0)
    } else {
      setCurrentBgIndex(prev => prev+1)
    }
  }

  return (
  <>
    <header>
      <nav>
        {/* <a className="leftmost-a" href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a className="rightmost-a" href="#contact">Contact</a> */}
      </nav>

      <button
        className="theme-toggle-btn"
        onClick={toggleThemes}
      >theme</button>
    </header>

    <main>
      <div className="about-div">
        <h1>Hello There!</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum tempora labore aperiam ea inventore quos, atque vitae fugiat pariatur iusto commodi maiores fugit natus beatae perferendis eum repellendus. Corporis, fugit?</p>
      </div>
      <div class="player">
        <SpotifyPlayer src={backgrounds[currentBgIndex].song}/>
      </div>
    </main>
  </>
  )
}

export default App
