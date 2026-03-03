import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import LayoutOne from './layout/LayoutOne';
import Home from './pages/Home';
import WhoWeAre from './components/WhoWeAre';
import WhatWeDo from './components/WhatWeDo';
import CSR from './components/CSR';
import Contact from './components/Contact';

function App() {
  
  const myRoute = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<LayoutOne />}>
          <Route index element={<Home />}></Route>
          <Route path='/whoweare' element={<WhoWeAre />} />
          <Route path='/whatwedo' element={<WhatWeDo />} />
          <Route path='/csr' element={<CSR />} />
          <Route path='/contact' element={<Contact />} />
          
        </Route>
      </Route>
    )
  );

  return <RouterProvider router={myRoute} />
}

export default App
