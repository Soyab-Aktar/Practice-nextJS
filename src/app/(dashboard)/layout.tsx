import Link from 'next/link';
import { ReactNode } from 'react';

const Navbar1 = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <nav className='flex justify-around w-full bg-orange-300'>
        <ul className='flex gap-3 m-2'>
          {/* <li className='bg-cyan-500 p-3 rounded-md'><Link href={"/"}>Home</Link></li> */}
          <li className='bg-cyan-500 p-3 rounded-md'><Link href={"/next-level"}>Next-Level</Link></li>
          <li className='bg-cyan-500 p-3 rounded-md'><Link href={"/dashboard"}>Dashboard</Link></li>
        </ul>
      </nav>
      {children}
    </div>
  );
};

export default Navbar1;