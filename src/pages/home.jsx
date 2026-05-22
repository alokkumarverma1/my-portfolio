import React from "react";


function Home(){
    return(<>
    
{/* hero section  */}
<div className="herosection h-screen w-full flex pt-10 sm:p-0 justify-center items-start sm:items-center">
<div className="center-header h-100 sm:h-[90%] w-[90%]  rounded-2xl shadow-2xl relative flex sm:justify-center flex-col items-start sm:items-center drop-shadow-black hover:shadow-2xl transition-shadow ">
    <img src="hh.png" className=" hidden sm:block h-full w-full rounded-2xl absolute top-0 right-0 -z-20" alt="" />
       <div className="first-row h-30  sm:h-40 w-full flex justify-center items-center text-3xl sm:text-6xl font-bold">
        <h1 className=" font-stretch-semi-expanded"> Hi, I'm Alok</h1>
      </div>
      <div className="secend-row h-60  sm:h-40 w-full flex flex-col justify-center items-center text-center p-5 sm:pr-30 sm:pl-30">
       <h1>I’m Alok, a passionate Full Stack Developer focused on building modern,
       responsive, and scalable web applications using React, Java, and Spring Boot.
       I enjoy solving real-world problems through clean code and continuous learning.</h1>

{/* contact icons */}
         <div className="contect-section flex justify-center items-center gap-3 mt-5">
             <div className=" h-11 w-11 z-50 bg-blue-300 text-white hover:text-black shadow-md hover:shadow-xl hover:bg-gray-200  rounded-2xl flex justify-center items-center"><i class="fa-brands fa-linkedin text-2xl"></i></div>
             <div className=" h-11 w-11 z-40 bg-green-200 text-white hover:text-black shadow-md hover:shadow-xl hover:bg-gray-200 rounded-2xl flex justify-center items-center"><i class="fa-brands fa-github text-2xl"></i></div>
             <div className=" h-11 w-11 z-40 bg-orange-300 text-white hover:text-black shadow-md hover:shadow-xl hover:bg-gray-200  rounded-2xl flex justify-center items-center"><p><i class="fa-brands fa-square-instagram text-2xl"></i></p></div>
             <div className=" h-11 w-11 z-40 bg-red-300 shadow-md text-white hover:text-black hover:shadow-xl hover:bg-gray-200  rounded-2xl flex justify-center items-center"><p><i class="fa-solid fa-envelope text-2xl"></i></p></div>
         </div>
    </div>
    {/* animation shape */}
    <div className="hero-animation-shape hidden sm:block absolute top-0  w-full h-full overflow-hidden rounded-2xl border border-gray-200">
         <div className="h-50 hero-shape w-40 rounded-2xl bg-green-200 animate-spin absolute shadow-xl -bottom-10 -left-10 " style={{animationDuration:"5s"}}></div>
         <div className="h-50 w-40 hero-shape rounded-2xl bg-orange-300  animate-spin absolute shadow-xl -bottom-10 -right-10 " style={{animationDuration:"5s"}}></div>
         <div className="h-50 w-40 rounded-2xl bg-blue-300 animate-spin absolute shadow-xl  -top-30 left-10 " style={{animationDuration:"5s"}}></div>
         <div className="h-50 w-40 rounded-2xl bg-red-300 animate-spin absolute shadow-xl  -top-30 right-10 " style={{animationDuration:"5s"}}></div>
    </div>
</div>
</div>

{/* body section of home page */}
<div className="body min-h-200 w-full">



</div>
    
    </>)
}

export default Home;