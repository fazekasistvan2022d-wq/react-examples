import { BrowserRouter, NavLink, Route, Router, Routes, useParams } from "react-router";
import UseMemoExample from "./components/UseMemoExample";

import "./App.css"
import { Container, Navbar, NavDropdown, Nav } from "react-bootstrap";
function App() {
    function Home(){
        return <main>HOME</main>
    }

    return (
        <>
        <BrowserRouter>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="/">ReactExamples</Navbar.Brand>

                        <Nav className="me-auto">
            <NavDropdown title="React Hooks" id="basic-nav-dropdown">
              <NavDropdown.Item href="/useMemo ">UseMemo</NavDropdown.Item>
              <NavDropdown.Item href="/customer/john">John</NavDropdown.Item>

            </NavDropdown>
          </Nav>
      </Container>
    </Navbar>
            

            <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/customer/:name" element={<UseMemoExample/>}></Route>
            <Route path="/useMemo" element={<UseMemoExample/>}></Route>
        </Routes>
        </BrowserRouter>
        </>
    );
}

export default App;
