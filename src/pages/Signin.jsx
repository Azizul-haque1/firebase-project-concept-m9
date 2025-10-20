import React, { useState } from "react";
import { Link, useNavigate, } from "react-router";
import MyContainer from "../components/MyContainer";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { GithubAuthProvider, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { toast } from "react-toastify";

const googleProvider = new GoogleAuthProvider()
const githubProvider = new GithubAuthProvider()
const Signin = () => {
    const [user, setUser] = useState(null)
    const [show, setShow] = useState(false)
    const navigate = useNavigate()


    const handleSignIn = (e) => {
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;

        signInWithEmailAndPassword(auth, email, password)
            .then(res => {
                if (!res.user.emailVerified) {
                    return toast('Please Varifiy your account')
                }
                console.log(res.user);
                setUser(res.user)
                // navigate('/')

            })
            .catch(error => {
                console.log(error.message);
                const message = getFirebaseErrorMessage(error.code);
                toast.error(message);
            })


    }

    const hanleSignOut = () => {
        signOut(auth)
            .then(resutl => {
                console.log(resutl);
                toast.success('Sign Out successfully')
                navigate('/')
            })
            .catch(err => {
                console.log(err);
            })

    }
    const handleGoogleSignIn = () => {
        signInWithPopup(auth, googleProvider)
            .then(result => {
                console.log(result);
                setUser(result.user)
            })
            .catch(err => {
                console.log(err);
            })

    }

    const handleGithubSignIn = () => {
        signInWithPopup(auth, githubProvider)
            .then(res => {
                const _tokenResponse = res._tokenResponse
                const curentUser = res.user
                console.log(curentUser);
                _tokenResponse.photoURL = _tokenResponse.photoUrl
                console.log(_tokenResponse);
                setUser(_tokenResponse)

            })
            .catch(err => {
                console.log(err);
            })
    }

    const getFirebaseErrorMessage = (code) => {
        switch (code) {
            case 'auth/invalid-email':
                return 'Invalid email address.';
            case 'auth/user-disabled':
                return 'This user has been disabled.';
            case 'auth/user-not-found':
                return 'No user found with this email.';
            case 'auth/wrong-password':
                return 'Incorrect password.';
            case 'auth/too-many-requests':
                return 'Too many failed attempts. Try again later.';
            case 'auth/network-request-failed':
                return 'Network error. Please check your internet connection.';
            default:
                return 'Sign in failed. Please try again.';
        }
    };
    return (
        <div className="min-h-[calc(100vh-20px)] flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 relative overflow-hidden">
            {/* Animated glow orbs */}
            <div className="absolute inset-0">
                <div className="absolute w-72 h-72 bg-purple-400/30 rounded-full blur-xl top-10 left-10 animate-pulse"></div>
                <div className="absolute w-72 h-72 bg-blue-400/30 rounded-full blur-xl bottom-10 right-10 animate-pulse"></div>
            </div>

            <MyContainer>
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-6 lg:p-10 text-white">
                    {/* Left section */}
                    <div className="max-w-lg text-center lg:text-left">
                        <h1 className="text-5xl font-extrabold drop-shadow-lg">
                            Welcome Back
                        </h1>
                        <p className="mt-4 text-lg text-white/80 leading-relaxed">
                            Sign in to continue your journey. Manage your account, explore new
                            features, and more.
                        </p>
                    </div>

                    {/* Login card */}
                    <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">
                        {user ? (<div className="text-center space-y-3">
                            <img className=" rounded-full w-[100px] h-[100px] mx-auto " src={user?.photoURL || 'https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&q=70&fm=webp'} alt="" />

                            <h1>{user.email}</h1>
                            <button type="button" onClick={hanleSignOut} className="my-btn">LogOut</button>

                        </div>)
                            : (<form onSubmit={handleSignIn} className="space-y-5">
                                <h2 className="text-2xl font-semibold mb-2 text-center text-white">
                                    Sign In
                                </h2>

                                <div>
                                    <label className="block text-sm mb-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="example@email.com"
                                        className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"

                                    />
                                </div>

                                <div className="relative">
                                    <label className="block text-sm mb-1">Password</label>
                                    <input
                                        type={show ? 'text' : 'password'}
                                        name="password"
                                        placeholder="••••••••"
                                        className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"

                                    />
                                    <span onClick={() => setShow(!show)} className="absolute right-[8px] top-[36px] cursor-pointer z-50">
                                        {show ? <FaEye /> : <IoEyeOff />}
                                    </span>
                                </div>

                                <button className="my-btn ">
                                    Login
                                </button>

                                {/* Divider */}
                                <div className="flex items-center justify-center gap-2 my-2">
                                    <div className="h-px w-16 bg-white/30"></div>
                                    <span className="text-sm text-white/70">or</span>
                                    <div className="h-px w-16 bg-white/30"></div>
                                </div>

                                {/* Google Signin */}
                                <button onClick={handleGoogleSignIn}

                                    type="button"
                                    className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
                                >
                                    <img
                                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                                        alt="google"
                                        className="w-5 h-5"
                                    />
                                    Continue with
                                </button>

                                {/* github Signin */}
                                <button onClick={handleGithubSignIn}

                                    type="button"
                                    className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
                                >
                                    <img
                                        src="https://img.icons8.com/?size=100&id=LoL4bFzqmAa0&format=png&color=000000"
                                        alt="google"
                                        className="w-5 h-5"
                                    />
                                    Continue with
                                </button>

                                <p className="text-center text-sm text-white/80 mt-3">
                                    Don’t have an account?{" "}
                                    <Link
                                        to="/signup"
                                        className="text-pink-300 hover:text-white underline"
                                    >
                                        Sign up
                                    </Link>
                                </p>
                            </form>
                            )}
                    </div>
                </div>
            </MyContainer>
        </div>
    );
};

export default Signin;
