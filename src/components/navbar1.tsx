import Link from 'next/link';
import { ModeToggle } from './theme/ModeToggle';

const Navbar1 = () => {
  return (
    <nav className='flex justify-around w-full bg-lime-300'>
      <ul className='flex gap-3 m-2'>
        <li className='bg-cyan-500 p-3 rounded-md'><Link href={"/"}>Home</Link></li>
        <li className='bg-cyan-500 p-3 rounded-md'><Link href={"/next-level"}>Next-Level</Link></li>
        <li className='bg-cyan-500 p-3 rounded-md'><Link href={"/pHero"}>PHero</Link></li>
      </ul>
      <ModeToggle ></ModeToggle>
    </nav>
  );
};

export default Navbar1;