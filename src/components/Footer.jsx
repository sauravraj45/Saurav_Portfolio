import { HiHeart } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-10">

      <div className="max-w-6xl mx-auto px-7 py-7 text-center">

        <p className="text-white/50 text-sm font-body flex items-center justify-center gap-1">
          Built with <HiHeart className="text-pink-400 mx-0.5" size={15} /> by{' '}
          <span className="text-white/60 font-medium ml-1">Saurav Raj</span>
          <span className="mx-2 text-white/10">·</span>
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>

    </footer>
  )
}