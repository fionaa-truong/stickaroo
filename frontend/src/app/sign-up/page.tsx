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

  return (
    <div className="flex flex-col min-h-screen">
          <CustomerNavbar />
          {/* <AdminNavbar />
          <SellerNavbar /> */}

        <div className="flex-1 flex flex-col justify-center items-center p-5">


            <h1 className="text-magenta text-2xl font-medium text-center">Register for Stickaroo</h1>

            <div className="bg-baby-pink rounded-md shadow-md shadow-rose p-6 w-full max-w-screen-md">
                <div className="flex justify-center gap-4">
                    <label className="text-taffy flex items-center gap-1">
                        Customer
                        <input className="accent-taffy" type="radio" name="userSelect" value={"Customer"} onChange={() => setType("Customer")}></input>
                    </label>
            

                    <label className="text-taffy flex items-center gap-1">
                        Seller
                        <input className="accent-taffy " type="radio" name="userSelect" value={"Seller"} onChange={() => setType("Seller")}></input>
                    </label>
                    

                    <label className="text-taffy flex items-center gap-1">
                        Admin
                        <input className="accent-taffy" type="radio" name="userSelect" value={"Admin"} onChange={() => setType("Admin")}></input>
                    </label>

                
                    
                </div>

                <div className="grid grid-cols-2 gap-2">

                    <div className="col-span-1 grid grid-cols-1">
                        <label className="col-span-1 text-rose">
                            First Name
                        </label>
                        <input className="rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="first-name"></input>
                    </div>
                        
                    
                    <div className="col-span-1 grid grid-cols-1">
                        <label className="col-span-1 text-rose">
                            First Name
                        </label>
                        <input className="rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="last-name"></input>
                    </div>

                        <label className="col-span-2 text-rose">
                            Email
                        </label>
                        <input className="col-span-2 rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="email"></input>


                        <label className="col-span-2 text-rose">
                            Password
                        </label>
                        <input className="col-span-2 rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="password"></input>
                        

                        <label className="col-span-2 text-rose">
                            Phone Number
                        </label>
                        <input className="col-span-2 rounded-sm bg-yellow-50 opacity-70 border-2 border-taffy" type="text" name="phone"></input>
                        
                    
                </div>

                <div className="flex justify-center mt-5">
                    <button className="bg-lavender shadow-sm shadow-grape-jelly p-2 rounded-md">Create Account</button>
                </div>
                    

            </div>
        </div>

        
          
    </div>
  );
}
