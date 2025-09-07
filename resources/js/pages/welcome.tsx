import { type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { ShieldIcon, TicketIcon, SupportIcon, Stars } from '@/components/ui/icon';
import HeroVideo from '@/components/video-welcome';
import Footer from '@/components/footer';
import Header from '@/components/header';
import TourList from '@/components/TourList';


export default function Welcome() {
  const { auth } = usePage<SharedData>().props;
  const owner = (auth as any)?.user?.role === 'owner';

  return (
    <>
      <Head title="Tours en Cancún">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
      </Head>

      <Header owner={owner} auth={auth} />

      {/* HERO con video */}
      <HeroVideo>
        <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow-lg text-white dark:text-[#EDEDEC]">
          Tours y actividades en Cancún y Riviera Maya
        </h1>
        <p className="mt-3 text-white/85 dark:text-[#EDEDEC]/70">
          Reserva experiencias top: arqueología, parques, cenotes, catamarán y más. Precios en MXN y confirmación inmediata.
        </p>

        <div className="mt-5 flex flex-wrap gap-6 text-sm text-white dark:text-[#EDEDEC]">
          <div className="flex items-center gap-2"><ShieldIcon /> Compra segura</div>
          <div className="flex items-center gap-2"><TicketIcon /> Confirmación inmediata</div>
          <div className="flex items-center gap-2"><SupportIcon /> Soporte 24/7</div>
        </div>
      </HeroVideo>

      {/* Lista + filtros dentro del componente */}
      <TourList />

      {/* Footer */}
      <Footer />
    </>
  );
}


