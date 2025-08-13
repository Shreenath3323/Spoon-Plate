import './App.css';
import  Header  from './component/Header';
import Login from './Pages/Login';
import Menu from './Pages/Menu';
import {BrowserRouter as Router,Routes ,Route , Link} from "react-router-dom";
import {useState} from 'react';
import MyCart from './Pages/MyCart';
import About from './Pages/About';
import Gallery from './Pages/Gallery';


export default function App() {

  const[cartItems,setCartItems]=useState([]);

  const addToCart = (item) => {

    

    const exists = cartItems.some(cartItem => cartItem.name === item.name);
  
  if (!exists) {
    setCartItems(prevItems => [...prevItems, { ...item, quantity: 1 }]);
  }

  
  };

 




  return (
    <>
    <Router>
      <Header/>
      <Routes>
        <Route exact path='/' element={<Login/>}/>
        <Route exact path='/menu' element={<Menu addToCart={addToCart} />}/>
        <Route exact path='/mycart' element={<MyCart cartItems={cartItems} setCartItems={setCartItems}/>}/>
        <Route exact path='/about' element={<About/>}/>
        <Route exact path='/gallery' element={<Gallery/>}/>
       
      </Routes>
    </Router>
      
      
    </>
  );
}

