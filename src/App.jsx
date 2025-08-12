import Header from './components/Header/Header'
import Banner from './components/Banner/Banner'
import './App.css'
import { Outlet } from 'react-router-dom'

function App() {


  return (
    <>
      <Header></Header>
      <Banner></Banner>
      <Outlet></Outlet>
    </>
  )
}

export default App
