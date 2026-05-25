import React from "react";

function Education({colledgeName, pclass, duraction, result,color}) {
  return (
    <>
      <div className="education-card min-w-60 transition-shadow  border relative overflow-hidden border-gray-200 p-6 rounded-2xl shadow-lg hover:shadow-2xl  ">
        
        <h1 className="font-bold text-xl text-gray-800">
          {colledgeName}
        </h1>

        <p className="text-sm text-gray-600 mt-2">
          {pclass}
        </p>

        <p className="text-sm text-gray-500 mt-1">
          {duraction}
        </p>

        <p className="font-medium text-gray-700 mt-3">
          {result}
        </p>
        <div className="shape absolute -bottom-15  w-60 h-20 -rotate-12 rounded-2xl -right-10" style={{backgroundColor:`${color}`}}></div>
        <div className="shape absolute -top-18  w-60 h-20 -rotate-12 rounded-2xl -left-10" style={{backgroundColor:`${color}`}}></div>
 
      </div>
    </>
  );
}

export default Education;