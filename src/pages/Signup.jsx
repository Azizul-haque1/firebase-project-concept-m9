import React, { useState } from "react";
import { Link } from "react-router";
import MyContainer from "../components/MyContainer";
import { FaEye } from "react-icons/fa";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { toast } from "react-toastify";
import { IoEyeOff } from "react-icons/io5";



const Signup = () => {
    const [show, setShow] = useState(false)

    const handleSignUp = (e) => {
        e.preventDefault()
        const displayName = e.target.name.value;
        const photoURL = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log({ displayName, photoURL, email, password });

        // const passLetter = 

        const regExp = /^.{8,}$/;
        const spacialCharRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).+$/

        if (email.length)

            if (!regExp.test(password)) {
                toast.error("Password must be at least 8 characters or longer");
                return;
            }

        if (!/^(?=.*[a-z])(?=.*[A-Z]).+/.test(password)) {
            return toast.error('Password must contain at least one uppercase and one lowercase letter')

        }
        if (!spacialCharRegex.test(password)) {
            return toast.error("Password must contain at least one special character.");

        }



        createUserWithEmailAndPassword(auth, email, password)
            .then(res => {
                console.log(res.user);
                const user = res.user;
                user.phoneNumber = 1231230

                updateProfile(user, { displayName, photoURL })
                    .then(() => {
                        sendEmailVerification(auth.currentUser)
                            .then(res => {
                                console.log(res);
                                toast('Please check your email to validate  your account')

                            })
                    })
                    .catch(err => {
                        console.log(err);
                    })
            })
            .catch(error => {
                // Get error code and message from Firebase
                const errorCode = error.code;

                let message = "";

                // Map Firebase error codes to friendly messages
                switch (errorCode) {
                    case "auth/email-already-in-use":
                        message = "This email is already in use.";
                        break;
                    case "auth/invalid-email":
                        message = "Invalid email address.";
                        break;
                    case "auth/operation-not-allowed":
                        message = "Operation not allowed. Contact support.";
                        break;
                    case "auth/weak-password":
                        message = "Password is too weak.";
                        break;
                    default:
                        message = "Error: " + error.message;
                }

                toast.error(message);
            })

    }
    return (
        <div className="min-h-[96vh] flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 relative overflow-hidden">
            {/* Animated floating circles */}
            <div className="absolute inset-0">
                <div className="absolute w-72 h-72 bg-pink-400/30 rounded-full blur-2xl top-10 left-10 animate-pulse"></div>
                <div className="absolute w-72 h-72 bg-purple-400/30 rounded-full blur-2xl bottom-10 right-10 animate-pulse"></div>
            </div>

            <MyContainer>
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-6 lg:p-10 text-white">
                    {/* Left section */}
                    <div className="max-w-lg text-center lg:text-left">
                        <h1 className="text-5xl font-extrabold drop-shadow-lg">
                            Create Your Account
                        </h1>
                        <p className="mt-4 text-lg text-white/80 leading-relaxed">
                            Join our community and unlock exclusive features. Your journey
                            begins here!
                        </p>
                    </div>

                    {/* Signup form */}
                    <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">
                        <h2 className="text-2xl font-semibold mb-6 text-center text-white">
                            Sign Up
                        </h2>

                        <form onSubmit={handleSignUp} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    placeholder="Name"
                                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Photo</label>
                                <input
                                    name="photo"
                                    type="text"
                                    placeholder="Photo url here"
                                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="example@email.com"
                                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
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

                            <button type="submit" className="my-btn w-full">
                                Sign Up
                            </button>

                            <div className="text-center mt-3">
                                <p className="text-sm text-white/80">
                                    Already have an account?{" "}
                                    <Link
                                        to="/signin"
                                        className="text-pink-300 hover:text-white font-medium underline"
                                    >
                                        Sign in
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </MyContainer>
        </div>
    );
};

export default Signup;
