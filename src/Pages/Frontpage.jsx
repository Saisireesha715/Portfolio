import Border from "../assets/Border.svg";
import {motion} from "framer-motion";
import { useRef } from "react";
import TypingEffect from "../components/TypingEffect";
import MouseHoverEffect from "../components/MouseHoverEffect";
export default function Frontpage() {
 

  
  return (
    <div className="flex justify-center items-center  bg-[url('/pic4.jpg')] bg-repeat bg-left bg-cover" >
     
      <MouseHoverEffect confettiCount={3}>
      <div  className=" relative flex bg-white w-[5in] h-[7in] rounded-lg shadow-blue-400 shadow-lg overflow-hidden mt-6" >
        <motion.img
          src="/Adobe Express - file (2).png"
          
          className="absolute w-[5in] h-[6.79in] top-[0.1in]"
        ></motion.img>
        <motion.img
          src="/Adobe Express- file (5).png"
          animate={{
            scale:[0,4,1]
          }}
          transition={{
            duration:0.5,
            delay:50*0.08
            

          }}
          className="absolute w-[0.57in] h-[0.61in] left-[3in] top-[1in] rotate-[93.6] "
        ></motion.img>
        <div className="absolute w-[342px] h-[149px] top-[149px] left-[70px]">
           
          <TypingEffect text=  {`You are \n Invited`} speed={0.10} className="rock-salt-regular text-[#0b4e9d] text-[53px] text-center"/>
        
          
    </div>
        
        <div className="absolute w-[256px] h-[61.44px] top-[299px] left-[112px]">
         

          <TypingEffect text={`To celebrate Olivia’s \n 25th birthday`} speed={0.08} className=" allura-regular text-[#0b4e9d] text-[23px] text-center text-bold mt-2" delay={19*0.08}/>
        </div>

        <img
          src="/Adobe Express - file (4).png"
          className="absolute w-[1.91in] h-[2.15in] left-[1.45in] top-[3.76in]"
        ></img>
        <motion.img
          src="/beach.png"
          animate={{
            rotate:360
          }}
          transition={{
            duration:4,
            repeat:Infinity,
            repeatType:"mirror"
          }}
          className="absolute w-[0.93in] h-[0.92in] left-[3.57in] top-[3.66in]"
        ></motion.img>
        <motion.img
          src="/sparkle.png"
          animate={{
            
            scale:[-1,1]
          }}
          transition={{
            duration:2,
            repeat:Infinity,
            repeatType:"reverse"
            
          }}
          className="absolute w-[0.64in] h-[0.81in] left-[1.18in] top-[0.38in]"
        ></motion.img>
        <img
          src="/heart.png"
          className="absolute w-[0.5in] h-[1.14in] left-[0.68in] top-[5.08in]"
        ></img>

        <motion.img
          src="/Adobe Express - file (1).png"
          animate={{
            rotate:[-10,20],
            y:[-10,10]
          }}
          transition={{
            duration:2,
            repeat:Infinity,
            ease:"easeInOut",
            repeatType:"reverse"
          
          }}
          className="absolute w-[1.1in] h-[1.13in] left-[-0.09in] top-[3.2in]"
        ></motion.img>
      </div>
      </MouseHoverEffect>
      
    </div>
  );
}
