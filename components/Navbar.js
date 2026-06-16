import React from 'react'
import Link from 'next/link'

const Navbar = () => {  
    return (
        <nav className='h-16 bg-purple-700 flex justify-between px-3 items-center text-white'>
        <div className="logo font-bold text-lg">
          BitLinks
        </div> 
        <ul className='flex justify-center gap-4 item- center'>
                <Link href="/"><li>Home</li></Link>
                <Link href="/about"><li>About</li></Link>
                <Link href="/contact"><li>Contact Us</li></Link>
                <Link href="/generate"><li>Shorten </li></Link>  
                <li>
                <Link href="/generate"><button className= 'bg-purple-500 shadow-lg p-3'>Try Now</button></Link>
                <Link href="/github"><button className='bg-purple-500 shadow-lg p-3'>Github</button></Link>
                    </li>  
            </ul>
        </nav>
    )
}

export default Navbar
