import { useState } from "react";

const AddAddress = () => {
  const [address, setAddress] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    street: "",
    city: "",
    state: "",
    postalcode: "",
    country: "",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Address submitted:", address);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-primary">
      <form
        onSubmit={handleSubmit}
        className="bg-white text-gray-500 max-w-[500px] mx-4 md:p-6 p-4 text-left text-sm rounded shadow-[0px_0px_10px_0px] shadow-black/10"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Add Address
        </h2>

        <input
          className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
          type="text"
          name="fullName"
          value={address.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          required
        />

        <input
          className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
          type="text"
          name="phoneNumber"
          value={address.phoneNumber}
          onChange={handleChange}
          placeholder="Phone Number"
          required
        />
        <input
  className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
  type="email"
  name="email"
  value={address.email}
  onChange={handleChange}
  placeholder="Email"
  required
/>

<input
  className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
  type="text"
  name="street"
  value={address.street}
  onChange={handleChange}
  placeholder="Street"
  required
/>

<input
  className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
  type="text"
  name="city"
  value={address.city}
  onChange={handleChange}
  placeholder="City"
  required
/>

<input
  className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
  type="text"
  name="state"
  value={address.state}
  onChange={handleChange}
  placeholder="State"
  required
/>

<input
  className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
  type="text"
  name="postalcode"
  value={address.postalcode}
  onChange={handleChange}
  placeholder="Postal Code"
  required
/>

<input
  className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/30 outline-none rounded py-2.5 px-3"
  type="text"
  name="country"
  value={address.country}
  onChange={handleChange}
  placeholder="Country"
  required
/>

        <button
          className="w-full my-3 bg-primary active:scale-95 transition py-2.5 rounded text-white"
        >
          Add Address
        </button>
      </form>
    </div>
  );
};

export default AddAddress;