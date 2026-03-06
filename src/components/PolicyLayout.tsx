'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Header from '@/components/Header'

interface PolicyLayoutProps {
  children: React.ReactNode
  role: 'clientes' | 'nineras'
}

export default function PolicyLayout({ children, role }: PolicyLayoutProps) {
  const isClientes = role === 'clientes'

  return (
    <div className="min-h-screen bg-[#F7F4FB]">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white shadow-md overflow-hidden">

          {/* Hero section */}
          <div className="px-8 pt-10 pb-6 border-b border-[#E5D9F5]">
            <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-1">
              Política de Seguridad y Privacidad
            </h1>
            <p className="text-[#6B4FA0] font-medium mb-6">Nannys Home</p>

            {/* Tab switcher */}
            <div className="flex gap-6">
              <Link
                href="/clientes"
                className={`text-sm font-semibold transition-all duration-200 pb-2 ${
                  isClientes
                    ? 'text-[#6B4FA0] border-b-2 border-[#6B4FA0]'
                    : 'text-[#6B4FA0]'
                }`}
              >
                Para Clientes
              </Link>
              <Link
                href="/nineras"
                className={`text-sm font-semibold transition-all duration-200 pb-2 ${
                  !isClientes
                    ? 'text-[#6B4FA0] border-b-2 border-[#6B4FA0]'
                    : 'text-[#6B4FA0]'
                }`}
              >
                Para Niñeras
              </Link>
            </div>
          </div>

          {/* Policy content */}
          <div className="px-8 py-8">
            {children}
          </div>

          {/* Footer / Contact */}
          <div className="border-t border-[#E5D9F5] px-8 py-6 bg-[#FAF7FE]">
            <h3 className="font-bold text-[#1a1a2e] text-base mb-3">Información de Contacto</h3>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-semibold text-[#4A3570]">Correo electrónico:</span>{' '}
                <a href="mailto:info@nannyecuador.com" className="text-[#6B4FA0] hover:underline">
                  info@nannyecuador.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-[#4A3570]">Teléfono:</span>{' '}
                <a href="tel:0995457452" className="text-[#6B4FA0] hover:underline">
                  0995457452
                </a>
              </p>
            </div>
            <p className="text-xs text-gray-400 mt-4">Última actualización: 5 de marzo de 2026</p>
          </div>
        </div>
      </main>
    </div>
  )
}
