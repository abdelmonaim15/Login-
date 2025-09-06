import React, { useState } from 'react'

const Login = () => {
    const [isLoginmode , setIsLoginmode] = useState(true);
  return (
    <div className='w-[430px] bg-white p-8 rounded-2xl shadow-lg'>
      {/* Header title*/}
      <div className='flex justify-center mb-4'>
         <h1 className='font-semibold text-3xl text-center'>{isLoginmode ? "Login" : "Sign Up"}</h1>
      </div>
     

      {/* Tap controls */}
      <div className='relative flex h-12 border border-gray-300 rounded-full overflow-hidden mb-3'>
        <button onClick={() => setIsLoginmode(true)} className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginmode ? "text-white" : "text-black"}`}> Login </button>
        <button onClick={() => setIsLoginmode(false)} className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginmode ? "text-white" : "text-black"}`}> Sign up </button>
        <div className={`absolute top-0 h-full rounded-full w-1/2 bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-200 ${isLoginmode ? "left-0" : "left-1/2"}`}></div>
      </div>
        {/* form section  */}
        <form>
            { !isLoginmode && (
                <input type="text" placeholder="Name" required className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-300 placeholder-gray-300'/>
            ) }

            {/* shared input field */}

            <input type="email" 
                   placeholder="Email Adress" required 
                   className='w-full p-3 border-b-2 border-gray-300 outline-none
                              focus:border-cyan-300 placeholder-gray-300'/>
            <input type="password" 
                   placeholder="Password" 
                   className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-300 placeholder-gray-300'
                   required 
            />

            {/* Sign Up field */}

            {!isLoginmode && (
                <input type="password" 
                       placeholder="Confirm Password" 
                       required className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-300 placeholder-gray-300'
                />
            )}

            {/* Forget password for login */}

            {isLoginmode && (
                <div className='text-right'>
                    <p className='text-cyan-600 underline mt-5'>Forget password?</p>
                </div>
            )}

            {/* shared button */}

            <button className='w-full p-3 bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-200 text-white rounded-full text-lg font-medium my-5  hover: opacity-90 transition '>{isLoginmode ? "Login" : "Sign UP"}</button>

            {/* Switch link */}

            <p className='text-center text-gray-600 '>{isLoginmode ? "Don't have an account" : "Already have an account"}
               <a href="#" onClick={(e) => setIsLoginmode(!isLoginmode) } className='text-cyan-600 underline'>
                 {isLoginmode ? "Sign up now" : "Login"}
              </a>
            </p> 
             
            
        </form>
      </div>


  )
}

export default Login
