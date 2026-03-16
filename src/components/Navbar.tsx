import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm py-4 px-8 flex items-center justify-end gap-6">
      <span className="text-xl font-bold text-gray-800 tracking-tight">
        Venue<span className="text-amber-600">Explorer</span>
      </span>
      <Link
        href="/booking"
        style={{ color: '#000000' }}
        className="font-medium hover:opacity-60 transition-opacity"
      >
        Booking
      </Link>
      <img src='/img/logo.png' className="w-9 h-9 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold text-sm"></img>
      
    </nav>
  )
}
