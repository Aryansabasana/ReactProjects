

import './App.css'
import Counter from './component/Counter'
import InputShow from './component/InputShow'
import Props from './component/Props'
import Toggle from './component/Toggle'

function App() {
 

  return (
    <>
    <Counter/>
    <Toggle/> 
    <InputShow/>
    <Props name="Aryan" user="Kamlesh"/>
    </>
  )
}

export default App
