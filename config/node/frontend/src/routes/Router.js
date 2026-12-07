import {createBrowserRouter, createHashRouter} from 'react-router-dom'
import {Home, About, ListOfItems, Map, NewUser, Services} from './LazyImports';

import ListOfItems from "../pages/ListOfItems";
import NewUser from "../pages/NewUser";
import Map from "../pages/Map";
import Services from "../pages/Services";
import About from "../pages/About";
import Home from "../pages/Home";


const routes = createBrowserRouter( [
    {
        path: '/',
        element: <Home/>
    },
    {
        path: '/about',
        element: <About/>
    },
    {
        path: '/listofitems',
        element: <ListOfItems/>
    },
    {
        path: '/map',
        element: <Map/>
    },
    {
        path: '/newuser',
        element: <NewUser/>
    },
    {
        path: '/services',
        element: <Services/>
    },
    {
        path: '*',
        element: <div> 404 - strona nie istnieje </div>
    }
])
export default routes;