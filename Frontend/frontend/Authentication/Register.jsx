import {useState } from "react";
import {Link, useNavigate} from "react-router-dom";
import axios from 'axios' 
function Register(){
    const [firstname,setfirst] = useState("");
    const [lastname,setlast] = useState("");
    const [email,setemail] = useState("");
    const [password,setpassword] = useState("");
    const [mssg,setmssg] = useState("");
    const [remember,setremember] = useState(false);
    const navigate = useNavigate();

     function handleData(e){
            e.preventDefault();
            axios.post("http://localhost:3001/register",{firstname,lastname,email,password})
            .then(r=>{console.log(r);
                if(r.data === "Already"){
                    alert("Email has already registered.");
                }else{
                    navigate('/login');
                }
            })
            .catch(err=>console.log(err));
        
    }
    return (
        <div className="w-screen h-screen bg-[#ECE7E2] flex items-center justify-center rounded-2xl">
            <div className="w-[90%] h-[90%] bg-[#ECE7E2] flex items-center justify-center rounded-2xl">
                <div className="p-10 mx-5 w-[40%] h-[90%] bg-[#ffffff] flex flex-col  rounded-2xl">
                    <div className=" flex flex-col items-center">
                    <h1 className="text-2xl font-semibold">Create Account</h1>
                    <h1>Please enter your details</h1>
                    </div>
                    <form 
                     className="my-10 mx-5" 
                     onSubmit={handleData}>
                        <div className="flex flex-col mb-2">
                            <label
                            className="font-semibold"
                            htmlFor="firstname">Firstname</label>
                            <input 
                            className="outline-none"
                            type="text" 
                            name="firstname" 
                            id="firstname" 
                            value={firstname}
                            onChange={(e)=>setfirst(e.target.value)}
                            required
                            />
                        <div className="bg-black w-full h-[1px]"></div>
                        </div>

                        <div className="flex flex-col mb-2">
                            <label
                            className="font-semibold"
                            htmlFor="lastname">Lastname</label>
                            <input 
                            className="outline-none"
                            type="text" 
                            name="lastname" 
                            id="lastname" 
                            value={lastname}
                            onChange={(e)=>setlast(e.target.value)}
                            required
                            />
                        <div className="bg-black w-full h-[1px]"></div>
                        </div>

                        <div>                            
                        <label htmlFor="email" className="mt-2 font-semibold">Email</label><br />
                        <input 
                        id="email" 
                        type="email"
                        value={email}
                        onChange={(e)=>setemail(e.target.value)}
                        required
                        className="outline-none w-full"
                        />
                        <div className="bg-black w-full h-[1px]"></div>
                        </div>


                        <div className="mt-2">                            
                        <label htmlFor="password" className="font-semibold">Password</label><br />
                        <input 
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e)=>setpassword(e.target.value)}
                        className="outline-none"
                        required
                        />
                        <div className="bg-black w-full h-[0.5px]"></div>
                        </div>
                        <div className="flex flex-row justify-between">
                        <div className="flex flex-row gap-1 mt-5">
                        <input 
                        checked={remember}
                        onChange={(e)=>setremember(e.target.checked)}
                        type="checkbox"
                        />
                        
                        <h1>
                        Remember me
                        </h1>
                        </div>

                        </div>
                        
                        <button 
                        type="submit"
                        className="cursor-pointer w-[80%] mx-10 p-2 bg-[#2E2E2E] text-white rounded-3xl mt-5">
                            Sign Up
                        </button>

                        
                            <div className="flex flex-row gap-2 mt-5 px-23">
                                <h1>Already have an account ?</h1>
                                <Link 
                                to="/login"
                                className="font-medium">
                                Sign In
                                </Link>
                            </div>


                    </form>
                </div>
            </div>
        </div>
    )
}

export default Register