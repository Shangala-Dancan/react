import './App.css';
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Navbar from './components/Navbar';
import Makepayment from './components/Makepayment';


function App() {
  return (
    <div className="App">
      <Navbar/>
      <header className="App-header">
        
       <h2>welcome to soko garden</h2>
       
      </header>

      <Router>
        <Routes>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/signin' element={<Signin/>}/>
          <Route path='/addproduct' element={<Addproduct/>}/>
          <Route path='/' element={<Getproduct/>}/>
          <Route path='/payment' element={<Makepayment/>}/>
        </Routes>

      </Router>
      
    </div>
  );
}

export default App;
