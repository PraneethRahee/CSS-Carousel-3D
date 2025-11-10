import React from 'react'
import './App.css'
import dragon1 from './assets/dragon_1.jpg'
import dragon2 from './assets/dragon_2.jpg'
import dragon3 from './assets/dragon_3.jpg'
import dragon4 from './assets/dragon_4.jpg'
import dragon5 from './assets/dragon_5.jpg'
import dragon6 from './assets/dragon_6.jpg'
import dragon7 from './assets/dragon_7.jpg'
import dragon8 from './assets/dragon_8.jpg'
import dragon9 from './assets/dragon_9.jpg'
import dragon10 from './assets/dragon_10.jpg'
import modelImage from './assets/model.png'

const App = () => {
  return (
    <div className="banner">
      <div className="slider" style={{'--quantity': '10'}}>
        <div className="item" style={{'--position': '1'}}>
          <img src={dragon1} alt="image 1" />
          </div>
          <div className="item" style={{'--position': '2'}}>
            <img src={dragon2} alt="image 2" />
          </div>
          <div className="item" style={{'--position': '3'}}>
            <img src={dragon3} alt="image 3" />
          </div>
          <div className="item" style={{'--position': '4'}}>
            <img src={dragon4} alt="image 4" />
          </div>
          <div className="item" style={{'--position': '5'}}>
            <img src={dragon5} alt="image 5" />
          </div>
          <div className="item" style={{'--position': '6'}}>
            <img src={dragon6} alt="image 6" />
          </div>
          <div className="item" style={{'--position': '7'}}>
            <img src={dragon7} alt="image 7" />
          </div>
          <div className="item" style={{'--position': '8'}}>
            <img src={dragon8} alt="image 8" />
          </div>
          <div className="item" style={{'--position': '9'}}>
            <img src={dragon9} alt="image 9" />
          </div>
          <div className="item" style={{'--position': '10'}}>
            <img src={dragon10} alt="image 10" />
          </div>
      </div>
      <div className="content">
        <h1 data-content="CSS ONLY">CSS ONLY</h1>
        
        <div className="model"  style={{backgroundImage: `url(${modelImage})`}}></div>
      </div>
    </div>
  )
}

export default App

