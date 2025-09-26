import { BrowserRouter } from "react-router-dom";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import App from "./App";
import Page from "./newPage";

function Menu() {

    return <BrowserRouter>
    
        <Routes>

            <Route path="/" element={<App/>}/>
            <Route path="/newPage/:objectId" element={<Page/>}/>

        </Routes>
    
    </BrowserRouter>    
    
}
export default Menu;