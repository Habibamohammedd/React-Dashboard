
import './index.css'
import Topbar from './Topbar'
import Content from './Content'
import Sidebar from './Sidebar'

function App() {
  return (
    <div className="App">
      <Sidebar />
      <div className="main">
        <Topbar />
        <Content />
      </div>
    </div>
  );
}


export default App;
