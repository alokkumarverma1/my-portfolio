import React from "react";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function TCard({name,fulldata, percentage ,pathColor}) {
  return (
    <>
    <div className="tcard h-40 w-60 border border-gray-100 rounded-br-3xl rounded-tl-3xl overflow-hidden relative bg-white shadow-md hover:shadow-xl transition-shadow p-3">
    <div className="up flex mb-2 justify-start gap-3 items-center">
      <div className="circle h-10 w-10 rounded-full"><CircularProgressbar value={ percentage} text= {`${percentage}%`} styles={buildStyles({pathColor:`${pathColor}`,textColor:`${pathColor}`, textSize:"30px" ,})}></CircularProgressbar></div>
      <div className="data font-semibold text-2xl">{name}</div>
    </div>
    <div className="full-data text-[13px]">
      {fulldata}
    </div>
{/* extra shape */}
<div className="first h-30 w-40 rounded-full absolute -bottom-23  -right-23 " style={{backgroundColor:pathColor}}></div>

    </div>
    </>
  );
}

export default TCard;