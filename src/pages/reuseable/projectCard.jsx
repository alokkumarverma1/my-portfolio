import React from "react";

function ProjectCard({name,details,color,allTech}){

  
    return(<>
    <div className="projectCard w-[90%] min-h-50 overflow-hidden relative shadow-md hover:shadow-xl transition-shadow rounded-2xl p-3 sm:p-10 flex justify-start items-start flex-col">
      <h1 className="font-bold text-xl mb-1">{name}</h1>
        <p>{details}</p>
        <div className="tech-area h-10 w-full flex gap-4 mt-2">
        {
         allTech?.map((data, index) => (
         <div className="tech h-6 flex justify-center text-[13px] items-center  min-w-30 pr-2 pl-2 rounded-2xl shadow border border-gray-300" style={{border:`1px solid ${color}`}}> <p key={index}>{data}</p></div>
         ))
        }
        </div>
        <div className="button-area mb-4 flex gap-10 mt-5">
        <button className=" project-button h-9 w-20  rounded-2xl text-center shadow-md border-gray-500 hover:shadow-2xl transition-shadow " style={{border:`1px solid ${color}`,backgroundColor:`${color}`} }>Explore</button>
         <button className=" project-button h-9 w-20 hover:shadow-xl transition-shadow rounded-2xl text-center shadow" style={{border:`1px solid ${color}`,backgroundColor:`${color}`}}>gitHub</button>
       </div>
       <div className="bottom-area w-full h-2 absolute bottom-0 left-0 rounded-t-full" style={{backgroundColor:`${color}`}}></div>
    </div>
    </>)
}

export default ProjectCard;