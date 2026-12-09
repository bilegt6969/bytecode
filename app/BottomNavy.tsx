'use client'
import React from 'react';
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import { useState } from 'react'
import type { HtmlLesson } from '@/lib/html-lessons'

function Bottomnav({
  lessons,
}: {
  lessons: Array<Pick<HtmlLesson, 'id' | 'navigationTitle'>>
}) {
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);

  const toggleMenu = () => {
    setIsOpen1(!isOpen1);
  };


  const toggleSubmenu = () => {
    setIsSubmenuOpen(!isSubmenuOpen);
  };

  return (
    <div className='md:hidden z-[2] sticky top-[65px] w-full border-b border-[#454444]'>
      <div className='z-[2] sticky top-[66px] w-full'>
      <div className="md:hidden">
      <div className="">
      <div className="p-2 backdrop-blur-sm backdrop-saturate-200 w-full bg-black/60">
        <button
          onClick={toggleMenu}
          type="button"
          className="p-1 text-white  hover:text-white focus:outline-none"
        >
          {isOpen1 ? (
            <div className='flex items-center gap-1'>
            <ChevronDownIcon className="h-3 w-3" aria-hidden="true" />
            <span>Menu</span>
            </div>          ) : (
            <div className='flex items-center gap-1'>
            <ChevronRightIcon className="h-3 w-3" aria-hidden="true" />
            <span>Menu</span>

            </div>
          )}
        </button>
      </div>

      {isOpen1 && (
        <div className="mb-10 top-0 overflow-hidden md:overflow-auto overflow-y-scroll left-0 w-screen h-screen bg-gray-900 bg-opacity-50 backdrop-blur-md ">
          <nav aria-label="HTML lessons" className="p-4 text-gray-100">
            {lessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/cources/html/${lesson.id}`}
                className="block text-lg font-medium mb-4 hover:underline"
              >
                {lesson.navigationTitle}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
         </div>
    </div>      </div>
      
  )
}

export default Bottomnav

