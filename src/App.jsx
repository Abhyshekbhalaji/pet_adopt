import AdopterData from './components/AdopterData';
import Header from './components/Header';
import PetAdoptionForm from './components/PetAdoptionForm';
import "./myApp.css";
import {BrowserRouter , Routes,Route} from 'react-router-dom';
import { useState,useEffect} from 'react';
  import { Link } from "react-router-dom";
const App = () => {

    const [data, setData]=useState([]);
    console.log(data);

    useEffect(() => {
    console.log("Data updated:", data);
  }, [data]);

    return (
    <div
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1950&q=80')",
         minHeight: "100vh",  
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",  
        backgroundPosition: "center",
      
      }}
    >
      <Header message={"Pet Adoption Form"} />

      <Routes>
      <Route path="/"  element ={<PetAdoptionForm  setData={setData} />}/>
       <Route path="/adoptionDetails"  element ={<AdopterData data={data}/>}/>
      </Routes>
      

       
  
     
    


    </div>
  );
};
export default App;
