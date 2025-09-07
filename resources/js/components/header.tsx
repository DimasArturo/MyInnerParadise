import React, { useState } from 'react';
import logoinner from '../../../img/logo_inner.png';
import { Link } from '@inertiajs/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { dashboard, login, register, contacto } from '@/routes';
import type { Auth } from '@/types';

interface HeaderProps {
  owner?: boolean;
  auth: Auth;
}

export default function Header({ owner, auth }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="w-full bg-[#fdfdfc] dark:bg-[#0a0a0a] shadow-sm sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img
              src={logoinner}
              alt="MyInnerParadise Logo"
              className="h-9 w-9 object-contain"
            />
            <span className="text-lg font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
              MyInnerParadise
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
            {owner && (
              <Link
                href={dashboard()}
                className="rounded-md border border-transparent px-4 py-2 text-[#1b1b18] hover:border-black/20 dark:text-[#EDEDEC] dark:hover:border-white/30"
              >
                Admin
              </Link>
            )}

            {auth.user ? (
              <Link
                href={dashboard()}
                className="rounded-md border border-transparent px-4 py-2 text-[#1b1b18] hover:border-black/20 dark:text-[#EDEDEC] dark:hover:border-white/30"
              >
                Mi cuenta
              </Link>
            ) : (
              <>
                <Link
                  href={contacto()}
                  className="px-4 py-2 text-[#1b1b18] hover:underline dark:text-[#EDEDEC]"
                >
                  Contáctanos
                </Link>

                <Link
                  href={login()}
                  className="px-4 py-2 text-[#1b1b18] hover:underline dark:text-[#EDEDEC]"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href={register()}
                  className="rounded-md border border-black/15 px-4 py-2 text-[#1b1b18] hover:border-black/30 dark:border-white/20 dark:text-[#EDEDEC] dark:hover:border-white/40"
                >
                  Registrarse
                </Link>
              </>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-md text-[#1b1b18] hover:bg-black/5 dark:text-[#EDEDEC] dark:hover:bg-white/10"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-black/10 dark:border-white/10 bg-[#fdfdfc] dark:bg-[#0a0a0a]">
            <nav className="flex flex-col gap-1 px-4 py-3 text-sm">
              {owner && (
                <Link
                  href={dashboard()}
                  className="rounded-md px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  Admin
                </Link>
              )}

              {auth.user ? (
                <Link
                  href={dashboard()}
                  className="rounded-md px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  Mi cuenta
                </Link>
              ) : (
                <>
                  <Link
                    href={login()}
                    className="rounded-md px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    Iniciar sesión
                  </Link>
                  <Link
                    href={register()}
                    className="rounded-md px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    Registrarse
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
