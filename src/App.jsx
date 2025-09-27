
import './App.css'
import FolderStructure from './components/FolderStructure'
import { folderlist } from './utils/StaticData'

function App() {
return(
  <div className='Parent_container'>
  <div className='left_container'>
    <strong className='file_label'>Explorer</strong>
    <FolderStructure list={folderlist} />
  </div>
  </div>
)
}

export default App
