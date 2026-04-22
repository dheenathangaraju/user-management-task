import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/slices/authSlice';
import { getUsers } from '../services/api';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const dispatch = useDispatch();

    const handleLogin = async () => {
        const users = await getUsers();
        const user = users.find(

            (u) => u.email === email && u.favoriteFruit === password
        );
        if (user) {
            dispatch(loginSuccess(user))
            localStorage.setItem("auth", "true");
            navigate("/dashboard");
        }
        else {
            alert("Invalid input");
        }
    };

    useEffect(() => {
        const auth = localStorage.getItem("auth");
        console.log('auth: ', auth);
        if (auth) {
            navigate("/dashboard");
        }
    }, [])

    return (
        <div >
            <div className="h-screen bg-[url('./assets/image333.avif')] bg-cover bg-center">
                <div className="flex w-full h-full ">
                    <div className="w-[40%] h-full "></div>
                    <div className=" relative w-[60%] h-full">
                        <div className="absolute inset-0 bg-gray-600/70"></div>
                        <div className="relative z-10 space-y-4  h-full flex items-center justify-center">
                            <div className="relative z-[1] flex items-center flex-col gap-20 ">
                                <div className="text-white  font-bold text-5xl ">User Management Dashboard</div>
                                <div className="text-white font-bold text-5xl font-bold text-white mb-6 text-center">Login</div>
                                <div className="flex items-center flex-col">
                                    <div className="mb-4 w-100">
                                        <label className="block text-gray-300 text-2xl mb-2 font-bold ">Email</label>
                                        <input
                                            type="email"
                                            placeholder="Enter your Email"
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-100 mt-1 px-4 py-2 rounded-lg bg-white text-black placeholder-gray focus:outline-none focus:ring-2 focus:ring-red-500 font-bold"
                                        />
                                    </div>
                                    <div className="mb-4 relative  w-100">
                                        <label className="block text-gray-300 text-2xl  mb-2 font-bold">Password</label>
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            onChange={(e) => setPassword(e.target.value)}
                                            className=" w-100 mt-1 px-4 py-2 rounded-lg bg-white text-black placeholder-gray focus:outline-none focus:ring-2 focus:ring-red-500  font-bold"
                                        />
                                    </div>
                                    <div className="text-right text-sm text-gray-100 mb-4 cursor-pointer"> Forgot password?  </div>
                                    {/* <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition"> Login →  </button> */}

                                    <div className="flex items-center my-5">
                                        <div className="flex-1 h-px bg-gray-500"></div>
                                        <span className="px-3 text-white text-sm">or continue with</span>
                                        <div className="flex-1 h-px bg-gray-500"></div>
                                    </div>


                                    <button
                                        type="button"
                                        className="w-full bg-white text-black py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-200 transition"
                                    >
                                        <img
                                            src="https://www.svgrepo.com/show/475656/google-color.svg"
                                            className="w-5 h-5"
                                        />
                                        Google
                                    </button>

                                    <p className="text-center text-white text-sm mt-5">Don’t have an account?{" "}

                                        <span className="text-red-400 cursor-pointer">Register here</span>
                                    </p>


                                    <button
                                        onClick={handleLogin}
                                        className="w-full bg-red-600 hover:bg-red-900 text-white py-2 rounded-lg font-semibold transition">Login →</button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>


            </div>
        </div>
    )
}

export default Login