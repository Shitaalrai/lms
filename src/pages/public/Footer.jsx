import React from 'react'
import { FaBook } from 'react-icons/fa6'
import { FiMoon } from 'react-icons/fi'

const footerLinks = [
  {
    title: 'Learn',
    links: ['All courses', 'Trending topics', 'Free courses'],
  },
  {
    title: 'Community',
    links: ['Q&A Forum', 'Top trainers'],
  },
  {
    title: 'Teach',
    links: ['Become a trainer', 'Trainer dashboard'],
  },
  {
    title: 'Company',
    links: ['About', 'Contact', 'Terms & Privacy'],
  },
]

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-white">
      <div className="px-16 py-12">
        <div className="grid gap-10   md:grid-cols-6">
          <div className='col-span-2'>
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white">
                <FaBook size={16} />
              </span>
              <span className="text-[17px] font-bold">Lunar LMS</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-slate-400">
              Learn from Nepal's best trainers. Pay with eSewa, Khalti or bank
              transfer.
            </p>
          </div>

          {footerLinks.map((fl) => (
            <div key={fl.title}>
              <h3 className="text-sm font-semibold">{fl.title}</h3>
              <ul className="mt-3 space-y-2">
                {fl.links.map((link) => (
                  <li key={link} >
                    <span
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
        </div>
      </div>
    </footer>
  )
}

export default Footer
