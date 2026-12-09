import React from 'react';
import { Roboto } from 'next/font/google';
import Link from 'next/link';
import { htmlLessons } from '@/lib/html-lessons';

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
});
 

function Dashbar() {
return (
  <div className=" col-span-1 mt-8 hidden sm:hidden md:flex lg:flex ">
  <div className={roboto.className}>
    <h1 className="text-lg font-bold mb-4 text-white">HTML tutorial</h1>
    <nav aria-label="HTML lessons" className="pl-4 text-[#9ba1a6] cursor-pointer flex flex-col space-y-3">
      {htmlLessons.map((lesson) => (
        <Link
          key={lesson.id}
          href={`/cources/html/${lesson.id}`}
          className="hover:text-gray-100 transition duration-100 ease-in-out"
        >
          {lesson.navigationTitle}
        </Link>
      ))}
    </nav>
    
  </div>
</div>


);
}

export default Dashbar;