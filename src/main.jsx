import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Dashboad from './Components/Dashboad.jsx'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './Components/Root.jsx';
import Homepage from './Homepage.jsx';
import Errorpage from './Errorpage.jsx';
import BookDetails from './Components/BookDetails.jsx'
import Booklist from './Booklist.jsx'
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
errorElement:<Errorpage></Errorpage>,
    children:[
      {

        path:'/',
      element:<Homepage></Homepage>
      },
      {
     path:'/booklist',
     element:<Booklist></Booklist>,
     loader:()=>fetch('/booksData.json')
      },
      {
      path:'/books/:BookId',
      element:<BookDetails></BookDetails>,
      loader:(params)=>fetch('/booksData.json')


      },
      {
        path:'/dashboad',
        element:<Dashboad></Dashboad>
      }
      
    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
