import React from "react";

function ContactUs(){
    return(<>
    <div className="contact-us w-full min-h-100  flex justify-center">
    <form action="" className="flex flex-col gap-5 w-200">
    <div className="flex gap-3 w-full flex-col">
        <input type="text" placeholder="Your name" className="h-9 border  border-t-green-400 border-b-yellow-500 transition-shadow border-r-red-600 border-l-blue-600 w-full rounded-2xl text-start pl-3 shadow " />
    </div>
    <div className="flex gap-3 flex-col">
        <input type="text" placeholder="Your number or email" className="h-9 border  border-t-green-400 border-b-yellow-500 transition-shadow border-r-red-600 border-l-blue-600 rounded-2xl text-start pl-3 shadow w-full" />
    </div>
    <div className="flex gap-3 flex-col">
        <textarea  name="" placeholder="your message" className=" p-2 border border-t-green-400 border-b-yellow-500 transition-shadow border-r-red-600 border-l-blue-600 h-20 shadow border-gray-400 w-full rounded-2xl"  id=""></textarea>
    </div>
    <button className=" h-10 w-20 rounded-2xl m-auto mt-0 shadow-xl hover:shadow-2xl border-gray-500 border"><p>send</p></button>
    </form>
    </div>
    
    
    </>)
}

export default ContactUs;