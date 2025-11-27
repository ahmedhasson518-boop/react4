import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Home from './Home';
import Nav from './Nav';
import Footer from './Footer';
import About from './About';
import Portfolio from './Portfolio';
import Contact from './Contact';

export default function App() {



    let routes=createBrowserRouter([
        {path:'/' ,element:<Layout/>,
            children:[
            {index:true,element:<Home/>},
            {path:'start',element:<Home/>},
            {path:'about',element:<About/>},
            {path:'portfolio',element:<Portfolio/>},
            {path:'contact',element:<Contact/>}

        ]}
    ])





  return (
    
        <RouterProvider router={routes}/>
    
  )
}
