'use strict'
const Tab= ({active="Home"})=>{
    return(
        <div target="mobile" className="flex gap-4 gradient-blue-230-red-100 p-2 scroll-x">
           <button action='nav:Home' className={`${active==="Home" ? "bg-blue-150" : "bg-orange-150"} rounded-2xl`}>Home</button>
           <button action='nav:About' className={`${active=== "About" ? "bg-blue-150" :"bg-orange-150"} rounded-2xl`}>About</button>
           <button action='nav:Contact' className={`${active === "Contact" ? "bg-blue-150" :"bg-orange-150"} rounded-2xl`}>Contact</button>
        </div>

    )
}
module.exports={Tab}