import { HomeIcon } from "@primer/octicons-react";
import Link from "next/link";

export const Navbar = () => {
    return (
        <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-gray-800">
            
            <Link href="/">
            <HomeIcon size={32} />
            <span>HOME</span></Link>
            <div className="flex flex-1 "></div>

            <Link href="/about" className="mr-2">About </Link>
            <Link href="/price" className="mr-2">Price</Link>
            <Link href="/contact" className="mr-2">Contact</Link>
        </nav>
    )
}