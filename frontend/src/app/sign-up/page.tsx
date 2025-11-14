"use client"

import { useEffect, useState } from "react";
import CustomerNavbar from "../../components/navbars/customerNavbar";

export default function Signup() {

    // Customer, Seller, Admin
    const [typeUser, setType] = useState("Customer");
    const [userFname, setFName] = useState("");
    const [userLname, setLName] = useState("");
    const [userEmail, setEmail] = useState("");
    const [userPass, setPass] = useState("");
    const [userPhone, setPhone] = useState("");


    const handleSignup = async () => {
        const formData = new FormData();
        formData.append("first_name", userFname);
        formData.append("last_name", userLname);
        formData.append("email", userEmail);
        formData.append("password", userPass);
        formData.append("phone_number", userPhone);
        formData.append("user_type", typeUser);

        try{
            const res = await fetch("http://localhost:5000/users", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            console.log(data);

            if (res.ok) {
                alert("Account created successfully!");
            }else {
                alert("Signup failed: " + data.error);
            }
        } catch (err) {
            console.error(err);
            alert("Signup failed: network error");
        }
    };

  return (
    <div className="flex flex-col min-h-screen">
          <CustomerNavbar />
          {/* <AdminNavbar />
          <SellerNavbar /> */}

        <div className="flex-1 flex flex-col justify-center items-center p-5">


            <h1 className="text-magenta text-2xl font-medium text-center">Register for Stickaroo</h1>

            {/* <p>{userFname}</p> */}
            <div className="bg-baby-pink rounded-md shadow-md shadow-rose p-6 w-full max-w-screen-md">
                <div className="flex justify-center gap-4">
                    <label className="text-taffy flex items-center gap-1">
                        Customer
                        <input className="accent-taffy" type="radio" name="userSelect" value={"Customer"} onChange={() => setType("Customer")} checked={typeUser === "Customer"}></input>
                    </label>
            

                    <label className="text-taffy flex items-center gap-1">
                        Seller
                        <input className="accent-taffy " type="radio" name="userSelect" value={"Seller"} onChange={() => setType("Seller")} checked={typeUser === "Seller"}></input>
                    </label>
                    

                    <label className="text-taffy flex items-center gap-1">
                        Admin
                        <input className="accent-taffy" type="radio" name="userSelect" value={"Admin"} onChange={() => setType("Admin")} checked={typeUser === "Admin"}></input>
                    </label>

                
                    
                </div>

                <div className="grid grid-cols-2 gap-2">

                    <div className="col-span-1 grid grid-cols-1">
                        <label className="col-span-1 text-rose">
                            First Name
                        </label>
                        <input className="rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="first-name" onChange={(e) => setFName(e.target.value)}></input>
                    </div>
                        
                    
                    <div className="col-span-1 grid grid-cols-1">
                        <label className="col-span-1 text-rose">
                            Last Name
                        </label>
                        <input className="rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="last-name" onChange={(e) => setLName(e.target.value)}></input>
                    </div>

                        <label className="col-span-2 text-rose">
                            Email
                        </label>
                        <input className="col-span-2 rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="email" name="email" onChange={(e) => setEmail(e.target.value)}></input>


                        <label className="col-span-2 text-rose">
                            Password
                        </label>
                        <input className="col-span-2 rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="password" name="password" onChange={(e) => setPass(e.target.value)}></input>
                        

                        <label className="col-span-2 text-rose">
                            Phone Number
                        </label>
                        <input className="col-span-2 rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="phone" onChange={(e) => setPhone(e.target.value)}></input>
                        
                    
                </div>

                <div className="flex justify-center mt-5">
                    <button className="bg-lavender shadow-sm shadow-grape-jelly p-2 rounded-md hover:bg-magenta ease-in-out duration-150" onClick={handleSignup}>Create Account</button>
                </div>
                    

            </div>
        </div>

        
          
    </div>
  );
}
