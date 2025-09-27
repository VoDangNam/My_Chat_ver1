export default function App() {
  return (
    <>
    <div className="flex justify-center items-center min-h-screen ">

    <div className="flex flex-row w-[1000px] h-[500px] ">
      <div className="basis-2/4 bg-[url('/avtLogin.png')] bg-cover bg-center rounded-l-3xl"> </div>

      <div className="basis-2/4 bg-blue-200 flex flex-col pt-[80px]">
      <h1 className="text-3xl font-bold text-center m-6 font-serif">Wellcome</h1>
      
      <input  type="email" className="w-[300px] h-8 pl-2 ml-[100px] rounded-md mt-[10px] placeholder:text-sm" placeholder="Email" />
      <input type="password" placeholder="Password" className="w-[300px] h-8 pl-2 ml-[100px] rounded-md mt-8 placeholder:text-sm" />
      <button className="w-[300px] h-8 bg-blue-950 mt-8 pl-2 ml-[100px] rounded-xl text-white hover:bg-blue-800 font-serif">Login</button>
     <span className="px-3 text-black text-sm text-center mt-3">OR</span>
     <button className="w-[300px] h-8 bg-white pl-2 ml-[100px] rounded-xl hover:bg-red-500 hover:text-white  text-red-950 mt-4 font-serif">Login With GG</button>
      <span className="px-3 text-black text-sm text-center mt-3">Don't have an account? <a href="#" className="text-blue-950 hover:text-blue-600">Sign Up</a></span>
      </div>

    
     </div>

    </div>
   
    </>
  
  )
}