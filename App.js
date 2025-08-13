
import './App.css';
import Home from './Pages/Home/Home';
import Checkout from './Pages/Checkout/Checkout'
import Product from './Pages/Product/Product'
import Contact from './Pages/Contact/Contact'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Router>
        <div>
          <Routes>
            <Route path ='/' element = {<Home></Home>}></Route>
            <Route path ='/Product' element = {<Product></Product>}></Route>
            <Route path ='/Checkout' element = {<Checkout></Checkout>}></Route>
            <Route path ='/Contact' element = {<Contact></Contact>}></Route>
          </Routes>
        </div>
      </Router>
     
    </div>
  );
}

export default App;
