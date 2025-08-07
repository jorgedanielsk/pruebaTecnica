import './App.css'
import { CompHeader, CompImg } from './componentsHeader/CompHeader.jsx'
import { CompBody } from './componentsBody/CompBody.jsx'

export default function App() {

  return (
    <div className="App">

      <CompHeader showImg={true} imgName="fondoCampo.jpg" classImg='img-fondo' />

      <CompBody />

    </div>
  )
}


