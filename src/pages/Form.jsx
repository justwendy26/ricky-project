import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

function Form() {
  
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullname) {
        toast.error('Enter a name please')
    }
    if (!formData.email) {
        toast.error('Enter an email address')
    }
    toast.success('Form submitted successfully!')
    console.log(formData);
  }

  return (
    <div className="h-screen flex items-center justify-center bg-pink-200">
        <ToastContainer/>
      <form onSubmit={handleSubmit} className="bg-white p-5 flex flex-col justify-center items-center rounded-lg">
        <div>
          <label htmlFor="fullname">Full name:</label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            value={formData.name}
            onChange={handleChange}
            className="h-10 block border border-pink-400 outline-none focus:border-2 rounded-sm px-2 my-2"
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={handleChange}
            value={formData.email}
            className="h-10 block border border-pink-400 outline-none focus:border-2 rounded-sm px-2 my-2"
          />
        </div>
        <button className="h-10 w-full bg-pink-500 text-white rounded-md my-3 cursor-pointer">
          Submit
        </button>
        {/* <button onClick={() => setCount(count + 1)} type="button" className="h-10 w-full bg-gray-500 text-black rounded-md my-3 cursor-pointer">
          Add to Cart
        </button> */}
      </form>
    </div>
  );
}

export default Form;
