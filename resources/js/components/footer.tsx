import React from 'react';
import logoinner from '../../../img/logo_inner.png';
import { Link } from '@inertiajs/react';
export default function Footer() {
  // FOOTER
  return (
    <footer className="border-t border-black/10 bg-[#FDFDFC] py-8 dark:border-white/10 dark:bg-[#0a0a0a]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 sm:grid-cols-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <img
              src={logoinner}
              alt="MyInnerParadise Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-sm font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
              MyInnerParadise
            </span>
          </div>
          <p className="text-sm text-black/60 dark:text-white/60">
            Vive Cancún como local: tours verificados, soporte real y pagos seguros.
          </p>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
            Descubre
          </h4>
          <ul className="space-y-1 text-sm text-black/70 dark:text-white/70">
            <li>Todos los tours</li>
            <li><button>Arqueología</button></li>
            <li><button>Parques</button></li>
            <li><button>Acuático</button></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
            Ayuda
          </h4>
          <ul className="space-y-1 text-sm text-black/70 dark:text-white/70">
            <li><Link href="/faq">Preguntas frecuentes</Link></li>
            <li><Link href="/politicas">Políticas</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-6 max-w-6xl px-6 text-xs text-black/60 dark:text-white/60">
        © {new Date().getFullYear()} MyInnerParadise · Todos los derechos reservados
      </div>
    </footer>
  );
}