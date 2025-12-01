export default function Login() {
  return (
    <>
      <div className="bg-blue-400 h-screen flex items-center justify-center">
        
        <div className="w-[500px] h-[500px] bg-white backdrop-blur-md shadow-xl rounded-2xl p-8">
          
          <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
            Login
          </h1>

          <div className="space-y-5">
            
            <h1 className="text-2xl font-thin">Your Email:</h1>
            <input className="border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none shadow-sm w-full"type="text" placeholder="Email / Username"/>

            <h1 className="text-2xl font-thin">Password:</h1>
            <input className="border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none shadow-sm w-full" type="password" placeholder="Password"/>

            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl py-3 text-lg font-semibold shadow-lg transition duration-300 ease-in-out transform hover:scale-105 active:scale-95">Login</button>

          </div>
        </div>

      </div>
    </>
  );
}
