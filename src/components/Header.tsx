'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Logo from '@/assets/nannys-logo.png'

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl w-full px-6 py-0 flex items-center gap-6 justify-center sm:justify-start">
        {/* Logo */}
        <div className="flex items-center gap-3 sm:ml-2">
          <div className="w-24 h-24 rounded-full flex items-center justify-center bg-white overflow-hidden">
            <Image src={Logo} alt="Nannys Home logo" className="object-cover" width={96} height={96} />
          </div>
          <div>
            <p className="font-bold text-[#1a1a2e] text-lg leading-tight">Nannys Home</p>
            <p className="text-xs text-[#6B4FA0]">Niñeras a Domicilio</p>
          </div>
        </div>
      </div>
    </header>
  )
}
