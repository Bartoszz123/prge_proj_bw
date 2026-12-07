import {RouterProvider} from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Services from "./pages/Services";
import ListOfItems from "./pages/ListOfItems";
import NewUser from "./pages/NewUser";
import routes from './routes/Router';

function App() {
  return (<div className="App">
        <RouterProvider router={routes}/>
    </div>
  );
}

export default App;
