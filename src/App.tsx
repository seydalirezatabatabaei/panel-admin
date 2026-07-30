

import './App.css'
import Layout from "./app/layout"
import DashboardHandeling from './components/Pages/Dashboard'
import { InputInline } from './components/searach/search'
import { SwitchDemo } from './components/switch/switch'

function App() {


  return (
    <div >
     

      <Layout ><DashboardHandeling /></Layout>
    </div>
  )
}

export default App
