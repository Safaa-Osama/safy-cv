
import { FaBars } from 'react-icons/fa6'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="w-full bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-gray-200 text-gray-800">
      <div className="mx-auto container sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <div className='flex flex-col items-center '>
          <NavLink to="/" className="font-semibold text-xl tracking-tight hover:opacity-90 transition-opacity">
            Safaa Osama
          </NavLink>
          <span>Frontend Developer</span>
          </div>
          

          <div className="hidden md:flex items-center gap-6">
            <NavLink
              to="/"
              className={({ isActive }) => `text-sm transition-colors ${isActive ? 'text-primary font-semibold' : 'text-gray-700 hover:text-gray-900'}`}
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `text-sm transition-colors ${isActive ? 'text-primary font-semibold' : 'text-gray-700 hover:text-gray-900'}`}
            >
              About
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) => `text-sm transition-colors ${isActive ? 'text-primary font-semibold' : 'text-gray-700 hover:text-gray-900'}`}
            >
              Projects
            </NavLink>
          </div>

    
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger aria-label="Open menu" className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 transition-colors">
                <FaBars className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="bg-white">
                <SheetHeader>
                  <SheetTitle className="text-left">Menu</SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col gap-3">
                  <SheetClose asChild>
                    <NavLink
                      to="/"
                      className={({ isActive }) => `rounded-md px-2 py-2 transition-colors ${isActive ? 'bg-gray-100 text-primary' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'}`}
                      end
                    >
                      Home
                    </NavLink>
                  </SheetClose>
                  <SheetClose asChild>
                    <NavLink
                      to="/about"
                      className={({ isActive }) => `rounded-md px-2 py-2 transition-colors ${isActive ? 'bg-gray-100 text-primary' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'}`}
                    >
                      About
                    </NavLink>
                  </SheetClose>
                  <SheetClose asChild>
                    <NavLink
                      to="/projects"
                      className={({ isActive }) => `rounded-md px-2 py-2 transition-colors ${isActive ? 'bg-gray-100 text-primary' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'}`}
                    >
                      Projects
                    </NavLink>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
