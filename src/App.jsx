
import { Suspense } from 'react'
import './App.css'
// import Countries from './components/Countries/Countries'
import Countries from '../components/Countries'
function App() {
  const countriesPromise=fetch('https://openapi.programming-hero.com/api/all')
  .then (res => res.json())
  return (
    
    <>
    <Suspense fallback={<p>wait for a message...</p>}>
        <Countries countriesPromise={countriesPromise}>

        </Countries>

    </Suspense>


<h1>React the world on the go...</h1>
    </>
  )
}

export default App
