import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router';
import Home from "./pages/Home";
import CharacterList from "./pages/CharacterList";
import CharacterDetail from "./pages/CharacterDetail";
import NotFound from "./pages/NotFound";
import Navigation from './components/Navigation';
import Form from "./pages/Form";
import TabSwitch from './pages/TabSwitch';

const App = () => {
  const [cartCount, setCartCount] = useState(0);

  return (
    <BrowserRouter>
      <Navigation/>
      <Routes>
        <Route path='/' element={ <Home/> } />
        <Route path='/characters' element={ <CharacterList/> } />
        <Route path='/characters/:id' element={ <CharacterDetail/> } /> 
        <Route path='/form' element={ <Form cartCount={cartCount} setCartCount={setCartCount} /> } />
        <Route path='/settings' element={ <TabSwitch/> } />
        <Route path='*' element={ <NotFound/> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App