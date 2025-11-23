import MouseHoverEffect from "../components/MouseHoverEffect";
import {motion} from "framer-motion";
import SparkAnimation from "../components/SparkAnimation";
export default function Maincard(){
   
    return(
      <div className="flex justify-center items-center bg-[url('/pic4.jpg')] bg-cover">

       <MouseHoverEffect>
        <div className="flex w-[10in] h-[7in] bg-white shadow-blue shadow-lg mt-4 rounded-lg relative">

            <div className="absolute w-[2in] h-[7in] left-[0.03in] bg-[url('/pattern1.jpg')] bg-cover z-100 overflow-hidden">
      
              <div className="flex flex-col justify-center align-center ">
              <div className="ml-5 mt-10 w-28 h-36 bg-black p-2 rotate-[-5.5deg] relative">
                   <img src="/polaroid1.jpg" alt="pic1" className="w-full h-24 object-cover"/>
                   <SparkAnimation scalearr={[1,1.5,1]} className="absolute top-[-8px] left-[-6px] w-10 h-10 " path="/sparkley.png" />
                    
              </div>
               <div className="ml-3 mt-10 w-28 h-36 bg-black p-2 rotate-[5.5deg] relative">
                   <img src="/polaroid2.jpg" alt="pic1" className="w-full h-24 object-cover"/>
                   <SparkAnimation scalearr={[1,1.5,1]} className="absolute w-10 h-10"  path="/sparkley.png"/>
                   {/* <img className="absolute w-10 h-10 " src="/sparkley.png"></img> */}
              </div>
               <div className="ml-5 mt-10 w-28 h-36 bg-black p-2 rotate-[-16.5deg] relative">
                   <img src="/polaroid3.jpg" alt="pic1" className="w-full h-24 object-cover"/>
                    <SparkAnimation scalearr={[1,1.5,1]} className="absolute w-10 h-10 left-16 bottom-[-8px]" path="/sparkley.png" />
                  
                 
              </div>

               <button className="mt-10 ml-8 w-28 h-12 bg-pink-500 text-white rounded-xl hover:bg-pink-500"> 
                Add more photos here!!
               </button>

              </div>


            </div>

               
        </div>
</MouseHoverEffect>

      </div>

    );


}