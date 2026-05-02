import { useRef } from "react";

function App() {
  return (
    <div className="text-white bg-[#00274e] h-screen flex flex-col items-center">
      <h1 className="text-2xl my-20">
        <span className="text-blue-300">Webinar</span>.gg
      </h1>
      <h2 className="text-2xl font-bold">Verify Your Age</h2>
      <p className="opacity-[0.5] text-sm mt-15 mb-4">
        Please confirm your birth year. This data will not be stored.
      </p>
      <div>
        <input
          className="bg-[#18395f] h-10 w-75 rounded-lg placeholder-gray-500 px-5"
          type="text"
          placeholder="Your Birth Year"
        />
      </div>
      <button className="mt-5 mb-5 hover:bg-green-400 bg-[#738aa0] px-20 py-2 font-semibold rounded-lg">
        Continue
      </button>
      <Otp/>
    </div>
  );
}

function Otp(){
  let ref1 = useRef()
  let ref2 = useRef()
  let ref3 = useRef()
  let ref4 = useRef()
  let ref5 = useRef()
  let ref6 = useRef()

  return <div className="flex gap-1">
      <SubOtp reference={ref1} onUnDone={()=>{}} onDone={()=>{ref2.current.focus()}}/>
      <SubOtp reference={ref2} onUnDone={()=>{ref1.current.focus()}} onDone={()=>{ref3.current.focus()}}/>
      <SubOtp reference={ref3} onUnDone={()=>{ref2.current.focus()}} onDone={()=>{ref4.current.focus()}}/>
      <SubOtp reference={ref4} onUnDone={()=>{ref3.current.focus()}} onDone={()=>{ref5.current.focus()}}/>
      <SubOtp reference={ref5} onUnDone={()=>{ref4.current.focus()}} onDone={()=>{ref6.current.focus()}}/>
      <SubOtp reference={ref6} onUnDone={()=>{ref5.current.focus()}} onDone={()=>{}}/>
    </div >
}

function SubOtp({reference, onDone, onUnDone}){
  return <input ref={reference} onKeyDown={(e)=>{
    if(e.key == "ArrowLeft"){
      onUnDone()
    }else if(e.key == "ArrowRight"){
      onDone()
    }
  }} onChange={(e)=>{
    if(e.target.value.length){
    onDone()
  }else if(!e.target.value.length){
    onUnDone()
  }
  }} type="text" className="h-10 w-12 p-4 bg-[#18395f] rounded-lg outline-none text-white" />
}

export default App;
