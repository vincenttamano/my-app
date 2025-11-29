import Image from "next/image";

export default function aboutPage(){
    return(
     <>
        <Image src="/images/rizzler.jpg" alt="Next.js Logo"
         width={300} height={370} 
        className="rounded-md object-contain p-4" />
        <p>This is the About page.</p>
     </>
    );
}

