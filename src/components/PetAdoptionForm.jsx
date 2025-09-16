// PetAdoptionForm.jsx
import React, { useState } from "react";
import {Link} from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast';


const PetAdoptionForm = ({setData}) => {
  const notify = () => toast(' ✅ Thank you!! Form has been submitted');
  const inputStyles={
          width: "100%",
          marginTop: "6px",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "8px",
        };

    const invalidStyles={
      width: "100%",
          marginTop: "6px",
          padding: "10px",
          border: "2px solid red",
          borderRadius: "8px",
    }
  const [formData, setFormData] = useState({
      fullName: "",
      email: "",
      phone: "",
      breed: "",
      petType: "",
      petName: "",
    });
const [errors,setErrors]= useState({});

  const handleChange = (e) => {
    const {name,value}=e.target;
    console.log(name)
 setFormData((prev) => ({ ...prev, [name]: value }));
    const errorMessage = checkField(name, value);

  if (errorMessage) {
    setErrors((prev) => ({ ...prev, [name]: errorMessage }));
  } else {
    setErrors((prev) => {
      const { [name]:removed, ...rest } = prev; // remove previous error
      return rest;
    });
    
  }}
  function checkField(name,val){
      if(name ==='fullName' || name ==='petType' ||name==='petName'){
        if(val.length<3){
            return true;
        }
      }
      if(name==='email'){
        if(val.length==0 || (!/\S+@\S+\.\S+/.test(val))){
          return true;
        }
      }
      if(name=='phone'){
        return val.length===10;
      }
      if(name==='petType'){
        if(val=='-- Select a Pet --'){
          return true;
        }
      }
      return false;
  }

  function validateFormData(data){
    let currErrors={};
    if(data.fullName.length<3){
        currErrors.fullName=true;
    }
    if(data.petName.length<3){
        currErrors.petName=true;
    }
    if(data.email.length==0 || (!/\S+@\S+\.\S+/.test(data.email))){
        currErrors.email=true;
    }


    return currErrors;
  }



  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    let validation=validateFormData(formData);

if(validation.length==0){
  setData((prev)=> [...prev,formData]);
    notify();
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      breed: "",
      petType: "",
      petName: "",
    });
}
setErrors(validation)
    
  };

  return (
   
<div
  style={{
    minHeight: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  overflow:"hidden",
    padding: "20px",
  }}
>
  <Toaster position="top-center" reverseOrder={false} toastOptions={{
   duration:2000,
      style: {
       color: 'green',
      },

    error: {
      style: {
        background: 'red',
      },
    },
  }} />
  <form
    onSubmit={handleSubmit}
    style={{
      backgroundColor: "#f4cc707d",
      padding: "24px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      width: "100%",
      maxWidth: "500px",
      height:"auto"
    }}
  >


    <div style={{ marginBottom: "16px" }}>
      <label style={{  display: "flex", flex:"flex-start",fontSize: "14px", fontWeight: "600"  }}>
        Full Name
      </label>
      <input
        type="text"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        required
        style={errors.fullName?invalidStyles:inputStyles}
      />
        {errors.fullName && <p style={{ color: 'red',display:'flex',justifyContent:'flex-end',fontWeight:'600',
          fontStyle:"italic",fontSize:"14px"
         }}>Full Name is less than 3 characters</p>}
    </div>

    <div style={{ marginBottom: "16px" }}>
      <label style={{  display: "flex", flex:"flex-start",fontSize: "14px", fontWeight: "600" }}>
        Email
      </label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
        style={errors.email?invalidStyles:inputStyles}
      />
      {errors.email && <p style={{ color: 'red',display:'flex',justifyContent:'flex-end',fontWeight:'600',
          fontStyle:"italic",fontSize:"14px"
         }}>Email is invalid</p>}
    </div>

    <div style={{ marginBottom: "16px" }}>
      <label style={{  display: "flex", flex:"flex-start",fontSize: "14px", fontWeight: "600" }}>
        Phone Number
      </label>
      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        required
         style={errors.phone?invalidStyles:inputStyles}
      />
       {errors.phone && <p style={{ color: 'red',display:'flex',justifyContent:'flex-end',fontWeight:'600',
          fontStyle:"italic",fontSize:"14px"
         }}>Phone is invalid</p>}
    </div>

    <div style={{ marginBottom: "16px" }}>
      <label style={{ display: "flex", flex:"flex-start",fontSize: "14px", fontWeight: "600" }}>
       Breed
      </label>
      <input
        name="breed"
        value={formData.breed}
        onChange={handleChange}
        required
         style={errors.breed?invalidStyles:inputStyles}
      />
       {errors.breed && <p style={{ color: 'red',display:'flex',justifyContent:'flex-end',fontWeight:'600',
          fontStyle:"italic",fontSize:"14px"
         }}>Breed is less than 3 characters</p>}
    </div>

    <div style={{ marginBottom: "16px" }}>
      <label style={{ display: "flex", flex:"flex-start",fontSize: "14px", fontWeight: "600" }}>
        Pet Type
      </label>
      <select
        name="petType"
        value={formData.petType}
        onChange={handleChange}
        required
         style={errors.petType?invalidStyles:inputStyles}
      >
         
        <option value="">-- Select a Pet --</option>
        <option value="dog">Dog </option>
        <option value="cat">Cat </option>
        <option value="rabbit">Rabbit</option>
        <option value="bird">Bird</option>
      </select>
      {errors.petType && <p style={{ color: 'red',display:'flex',justifyContent:'flex-end',fontWeight:'600',
          fontStyle:"italic",fontSize:"14px"
         }}>Please select an option</p>}
    </div>

    <div style={{ marginBottom: "16px" }}>
      <label style={{display: "flex", flex:"flex-start",fontSize: "14px", fontWeight: "600" }}>
      Pet Name
      </label>
      <input
        name="petName"
        value={formData.petName}
        onChange={handleChange}
        required
       style={errors.petName?invalidStyles:inputStyles}
      />
       {errors.petName && <p style={{ color: 'red',display:'flex',justifyContent:'flex-end',fontWeight:'600',
          fontStyle:"italic",fontSize:"14px"
         }}>Pet name is less than 3  characters</p>}
    </div>

    <button
      type="submit"
      style={{
        cursor:"pointer"
      }}
    >
      Submit Application
    </button>
       <Link
  to="/adoptionDetails"
  style={{
    textDecoration: "none",
    display: "inline-block", 
  }}
>
  <button
    type="button"
    style={{
      cursor: "pointer",
      padding: "10px 20px",
      border: "none",
      borderRadius: "8px",

    }}
  >
   Adoption Details
  </button>
</Link>
  </form>
 
  
</div>

    
  );
};

export default PetAdoptionForm;
