import './App.css'
import Herosection from './Components/Herosection';
import Navbar from './Components/Navbar';
import Skillsection from './Components/Skillsection';
import Projects from './Components/Projects'
import Contacts from './Components/Contacts';

function App() {

  return (
       <section>
        <Navbar />
        <Herosection />
        <Skillsection />  
        <Projects />
        <Contacts />
        <footer>© 2026 — built with React by Idriss.dev all right reserved.</footer>
       </section>
  )
}

export default App
