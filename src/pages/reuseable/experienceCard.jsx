import React from "react";

function ExperienceCard({compnayName,time,about1,about2,about3,about4,color}){
    return(<>
    <div className="experience-card min-h-70 relative overflow-hidden sm:h-70 min-w-50 max-w-100 border-gray-500 p-5 justify-start rounded-2xl flex flex-col shadow-xl hover:shadow-2xl transition-shadow">
     <h1 className="font-bold text-xl mt-1">{compnayName}</h1>
     <p className="text-[12px] text-gray-500">{time}</p>
      <ul className="list-disc pl-5 mt-3 text-sm space-y-2">
          <li>{about1}</li>
          <li>{about2}</li>
          <li>{about3}</li>
          <li>{about4}</li>
        </ul>
     <div className="down-shape w-full bg-green-500 h-20 absolute -bottom-18 right-0" style={{backgroundColor: `${color}`}}></div>
     <div className="animate-shape h-10 w-60 absolute rounded-full bg-green-400 shadow -top-7 -right-7" style={{backgroundColor: `${color}`}}></div>
    </div>
    </>)
}

export default ExperienceCard;