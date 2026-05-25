import React from "react";


function Heading({heading}){
    return(<>
    
<div className="heading h-10 w-full flex justify-center items-center">
<h1 className="text-2xl font-bold text-gray-500">{heading}</h1>
</div>
    
 
    </>)
}

export default Heading;