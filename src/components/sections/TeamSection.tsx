import React from 'react';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { getWhatsAppUrl } from '../../data/oralmaxxData';
import { Reveal, SplitWords } from '../../lib/motion';

interface Dentist {
  name: string;
  title: string;
  cro: string;
  areas: string;
  photo: string;
  note?: string;
}

/** Dados do post oficial "Conheça quem cuida de você" (@oral_maxx). */
const DENTISTS: Dentist[] = [
  {
    name: 'Dr. Leonardo da Silva Santos',
    title: 'Cirurgião-Dentista',
    cro: 'CRO-MG CD-35235',
    areas: 'Ortodontia e Implantodontia',
    photo: '/images/equipe/leo-recorte.webp',
    note: 'Responsável técnico',
  },
  {
    name: 'Dra. Fernanda Thaís dos Reis Leão',
    title: 'Cirurgiã-Dentista',
    cro: 'CRO-MG 53528',
    areas: 'Estética Odontológica, Endodontia e Periodontia',
    photo: '/images/equipe/fernanda-recorte.webp',
  },
  {
    name: 'Dra. Ágatha',
    title: 'Cirurgiã-Dentista',
    cro: 'CRO-MG 73234',
    areas: 'Odontologia clínica e Harmonização Orofacial',
    photo: '/images/equipe/agatha-recorte.webp',
  },
];

export const TeamSection: React.FC = () => (
  <section id="equipe" className="relative overflow-hidden bg-brand-navy-deep py-24 text-white sm:py-32 lg:py-40" aria-labelledby="team-heading">
    <img
      src="/brand/oralmaxx-simbolo.svg"
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 top-10 h-[460px] w-[460px] opacity-[0.05] sm:h-[620px] sm:w-[620px]"
    />
    <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="team-heading" className="section-headline text-white">
            <SplitWords text="Quem cuida de você." />
          </h2>
          <Reveal>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/70">
              Cada área tem um dentista responsável. Você sabe com quem vai falar antes mesmo de chegar.
            </p>
          </Reveal>
        </div>
        <Reveal>
          <a
            href={getWhatsAppUrl('Olá! Gostaria de agendar uma avaliação na OralMaxx.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-brand-blue px-7 py-3.5 text-[15px] font-semibold text-brand-navy-deep transition-colors hover:bg-white"
          >
            Agendar avaliação no WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DENTISTS.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.08}>
            <article className="group relative aspect-[3/4] overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.01]">
              {/* brilho atrás da pessoa */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[18%] h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-brand-blue/30 blur-[70px] transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none sm:opacity-70"
              />
              <img
                src="/brand/oralmaxx-simbolo.svg"
                alt=""
                aria-hidden="true"
                className="absolute left-1/2 top-[8%] w-[78%] -translate-x-1/2 opacity-[0.06]"
              />
              <img
                src={d.photo}
                alt={`${d.name}, ${d.title.toLowerCase()} da OralMaxx`}
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="absolute inset-x-0 bottom-[16%] h-[86%] w-full object-contain object-bottom transition-transform duration-700 ease-out [mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%)] group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              />
              {d.note && (
                <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-white backdrop-blur-md">
                  {d.note}
                </span>
              )}
              <div className="absolute inset-x-3 bottom-3 rounded-[24px] border border-white/20 bg-white/10 p-5 text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:inset-x-4 sm:bottom-4 sm:p-6">
                <h3 className="font-serif text-[22px] font-medium leading-tight tracking-tight sm:text-2xl">{d.name}</h3>
                <p className="mt-1.5 text-[14px] leading-snug text-white/75">{d.areas}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-blue">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {d.title} · {d.cro}
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <figure className="relative mt-5 overflow-hidden rounded-[30px]">
          <img
            src="/images/equipe/equipe-recepcao.webp"
            alt="Equipe de atendimento da OralMaxx em frente ao painel da recepção"
            width={1600}
            height={1067}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/8]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy-deep/90 to-transparent p-6 pt-20 sm:p-9 sm:pt-28">
            <p className="font-serif text-2xl font-medium tracking-tight sm:text-3xl">A equipe que te recebe</p>
            <p className="mt-2 max-w-lg text-[15px] text-white/75">
              Tira suas dúvidas, organiza sua agenda e acompanha cada etapa do atendimento.
            </p>
          </figcaption>
        </figure>
      </Reveal>
    </div>
  </section>
);
