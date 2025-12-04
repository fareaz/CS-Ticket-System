import "./App.css";
import { ToastContainer } from "react-toastify";
import Container from "./components/container";
import Navbar from "./components/Navbar";
import Count from "./components/Count";
import Footer from "./components/footer";
import Main from "./Components/Main/Main";
import { Suspense } from "react";
import React, { use, useState } from "react";


const dataPromise = fetch("data.json").then((res) => res.json());

function App() {
  const data = use(dataPromise);
  const [value, setValue] = useState(data);

  return (
    <>
      <Container>
        <Navbar> </Navbar>
      </Container>
      <Container>
        <Count value={value}></Count>
      </Container>
      <Container>
        <Suspense fallback={<h3>Loading....</h3>}>
          <Main value={value} setValue={setValue}></Main>
        </Suspense>
      </Container>
      <Container>
        <Footer></Footer>
      </Container>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
