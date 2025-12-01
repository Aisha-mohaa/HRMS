export default function Register() {
  return (
    <>
      <div className="bg-blue-400 h-screen flex items-center justify-center">
        
        <div className="w-[500px] h-[800px] bg-white backdrop-blur-md shadow-xl rounded-2xl p-8">
          
          <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">Register Form</h1>

          <div className="space-y-5">
            
            <h1 className="text-2xl font-thin">Your name:</h1>
            <input className="border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none shadow-sm w-full"type="text" placeholder="Enter your Name"/>

            <h1 className="text-2xl font-thin">Phone Number:</h1>
            <input className="border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none shadow-sm w-full" type="your name" placeholder="Enter your Phone Number:"/>
            <h1 className="text-2xl font-thin">Your Email:</h1>
            <input className="border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none shadow-sm w-full" type="text" placeholder="Enter your Email:"/>
            <h1 className="text-2xl font-thin">Password:</h1>
            <input className="border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none shadow-sm w-full" type="password" placeholder="Enter your password:"/>

            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl py-3 text-lg font-semibold shadow-lg transition duration-300 ease-in-out transform hover:scale-105 active:scale-95">Register</button>

          </div>
        </div>

      </div>
    </>
  );
}
