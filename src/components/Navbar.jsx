import { useEffect, useState } from 'react'
import { navLinks } from '../constants'

const Brand = () => (
  <a href='#home' className='flex items-center gap-3' aria-label='DRTSWebWorks home'>
    <span className='relative grid h-9 w-9 place-items-center border border-secondary text-[11px] font-bold tracking-[-0.05em] text-secondary' aria-hidden='true'>DW<span className='absolute -bottom-[3px] -right-[3px] h-2 w-2 bg-secondary' /></span>
    <span className='font-display text-[17px] font-bold tracking-[-0.045em] text-white'>DRTS<span className='font-normal text-secondary'>WebWorks</span></span>
  </a>
)

const Navbar = () => {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const closeMenu = () => setOpen(false)
    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  return (
    <nav className='flex min-h-[88px] w-full items-center justify-between border-b border-line' aria-label='Main navigation'>
      <Brand />
      <div className='hidden items-center gap-9 sm:flex'>
        <ul className='flex items-center gap-8'>
          {navLinks.map((nav) => (
            <li key={nav.id}><a className='text-[12px] font-medium text-muted transition-colors duration-200 hover:text-secondary' href={`#${nav.id}`}>{nav.title}</a></li>
          ))}
        </ul>
        <a className='primary-button min-h-[2.8rem] px-5 py-2 text-[12px]' href='#contact'>Start a project <span aria-hidden='true'>↗</span></a>
      </div>
      <button
        type='button'
        className='flex h-11 w-11 items-center justify-center border border-line sm:hidden'
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className='relative block h-4 w-5' aria-hidden='true'>
          <span className={`absolute left-0 top-1 block h-[1px] w-5 bg-white transition-transform ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
          <span className={`absolute bottom-1 left-0 block h-[1px] w-5 bg-secondary transition-transform ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
        </span>
      </button>
      {open && (
        <div className='absolute left-5 right-5 top-[76px] z-50 border border-line bg-panel p-5 shadow-panel sm:hidden'>
          <ul className='flex flex-col'>
            {navLinks.map((nav) => (
              <li key={nav.id} className='border-b border-line last:border-0'><a className='flex py-4 font-medium text-white' href={`#${nav.id}`} onClick={() => setOpen(false)}>{nav.title}</a></li>
            ))}
          </ul>
          <a href='#contact' className='primary-button mt-5 w-full' onClick={() => setOpen(false)}>Start a project <span aria-hidden='true'>↗</span></a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
