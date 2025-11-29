import Link from "next/link";

export default function Header(){
    return(
     <header className="bg-blue-600 shadow-lg">
        <nav className="px-6 py-4">
            <ul className="flex gap-8 list-none m-0 p-0">
                <li><Link href="/" className="text-white font-semibold hover:text-blue-200 transition">Home</Link></li>
                <li><Link href="/about" className="text-white font-semibold hover:text-blue-200 transition">About</Link></li>
                <li><Link href="/contact" className="text-white font-semibold hover:text-blue-200 transition">Contact</Link></li>
            </ul>
        </nav>
     </header>
    );
}
