import React from 'react';
import { Reveal, SplitWords } from '../../lib/motion';

interface Space {
  src: string;
  label: string;
  alt: string;
  className: string;
}

/** Fotos reais do interior da clínica (pasta FOTOS ORALMAXX). */
const SPACES: Space[] = [
  {
    src: '/images/local/consultorio-1.webp',
    label: 'Consultório',
    alt: 'Consultório da OralMaxx com cadeira odontológica azul e janela',
    className: 'col-span-2 aspect-[3/2]',
  },
  {
    src: '/images/local/recepcao.webp',
    label: 'Recepção',
    alt: 'Recepção da OralMaxx com a equipe em frente ao painel da marca',
    className: 'aspect-[3/4]',
  },
  {
    src: '/images/local/consultorio-2.webp',
    label: 'Consultório',
    alt: 'Consultório com iluminação indireta e painel OralMaxx',
    className: 'aspect-[3/4]',
  },
  {
    src: '/images/local/consultorio-3.webp',
    label: 'Consultório',
    alt: 'Consultório claro com cadeira odontológica',
    className: 'aspect-[3/4]',
  },
  {
    src: '/images/local/laboratorio.webp',
    label: 'Laboratório',
    alt: 'Laboratório da clínica com bancada e equipamentos',
    className: 'aspect-[3/4]',
  },
  {
    src: '/images/local/espera.webp',
    label: 'Ambiente interno',
    alt: 'Ambiente interno da OralMaxx com iluminação quente',
    className: 'col-span-2 aspect-[3/2] lg:aspect-auto',
  },
];

export const InsideSection: React.FC = () => (
  <section id="por-dentro" className="bg-white py-24 sm:py-32" aria-labelledby="inside-heading">
    <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
      <div className="max-w-2xl">
        <h2 id="inside-heading" className="section-headline text-brand-navy-dark">
          <SplitWords text="Por dentro da OralMaxx." />
        </h2>
        <Reveal>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-secondary">
            Veja onde você vai ser atendido: consultórios claros, recepção confortável e laboratório próprio.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {SPACES.map((s, i) => (
          <Reveal key={s.src} delay={(i % 4) * 0.06} className={`group relative overflow-hidden rounded-[24px] bg-brand-blue-soft sm:rounded-[28px] ${s.className}`}>
            <img
              src={s.src}
              alt={s.alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur-md sm:bottom-4 sm:left-4">
              {s.label}
            </span>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
