
import bgm from './assets/bgm.mp4'
import anexa from './assets/anexa.png'
import anexaLogo from './assets/anexaLogo.png'

import './App.css'
import MyComponent from './pages/partner'

function App() {


  return (
    <>


     
    
        <div className="hero">
<video src={bgm}  className="header-video"     muted playsInline/>
         
        <div className='navbar'>
        <img src={anexa}  className='logo' alt="Logo" />
        
        <ul className='nav-items'>
          <li>HOME</li>
          <li>ABOUT US</li>
          <li>OUR FOUNDATION</li>
          <li>BUSINESS PLAN</li>
        </ul>
        <button className='button-header'>START NOW</button>
        </div>

        <div className='center-hero'>
        <img src={anexaLogo}  className='anexa-logo' alt="anexa-logo" />
        <p>Welcome to Anexa </p>
        </div>

      <div className='hero-content'>
        <h1 className='hero-title'>BECOME A EXCHANGE PARTNER</h1> 
        
        <p className='hero-para'>Anexa LP is a dedicated Liquidity Provider Programme which gives you the chance to become an Exchange Partner. It is designed as a Hybrid Decentralized Platform to solve the liquidity and revenue stability problem by building a community-powered liquidity layer.</p>
      </div>

      <div >
        <button className='hero-button'>Become a liquidity partner</button>
      </div>        
   
          
      </div> 
      


      

    <MyComponent />
    </>
  )
}

export default App
