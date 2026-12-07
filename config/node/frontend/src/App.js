import {RouterProvider} from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Services from "./pages/Services";
import ListOfItems from "./pages/ListOfItems";
import NewUser from "./pages/NewUser";

function App() {
  return (
    <div className="App">
        {/*<RouterProvider router={routers}/>*/}

        <Home/>
        <Services/>
        <Map/>
        <ListOfItems/>
        <NewUser/>
        <About/>

    </div>
  );
}

export default App;
