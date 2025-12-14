import './App.css'
import Header from './components/custom/Header'
import Hero from './components/custom/Hero'
import { Button } from './components/ui/button'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';

function App() {
  

  return (
   <div>
    <Header/>
    <Hero/>
   </div>
  )
}

export default App
