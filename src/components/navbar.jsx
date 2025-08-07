import React from "react";

const navbar =() => {
    return (
    <header className="flex-items-center justify-between py-4 px-5 lg:px-14">
        {/* logo */}
        <div className="flex-items-centre gap-1.5 text -2xl font-bold text-orange-500">
            <MdOutlineRestaurant/>
            <span>Bitehub</span>
        </div>

        {/* nav links */}
        <nav className="hidden md:flex space-x-8 font-medium">
            <a href="/" className=" hover:Text-orange-400 transition className=">Home</a>
            <a href="/" className=" hover:Text-orange-400 transition className=">Restaurant</a>
            <a href="/" className=" hover:Text-orange-400 transition className=">foods</a>
            <a href="/" className=" hover:Text-orange-400 transition className=">service</a>

        </nav>

        {/* Cart & Button */}
        <div className="flex items-center space-x-4">
            <button className="flex text-orange-400 text-al">
            <FaShoppingCart/></button>
            <button className="bg-otange-500 hover:bg-orange-600 transistion">Register Now</button>
        </div>
    </header>    
    )
}

export default navbar