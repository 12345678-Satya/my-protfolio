import About from "./components/About"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import Project from "./components/Project"
import "./index.css"
const App = () => {
  return (
    <div id="App">
        <Navbar/>
        <Home/>
        <About/>
        <Project/>
        <Contact/>
        <Footer/>
        
    </div>
  )
}
export default App