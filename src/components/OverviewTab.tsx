import { useState } from 'react';
import {
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  ExternalLink,
  Footprints,
  Globe,
  MapPin,
  Mountain,
  Undo2,
} from 'lucide-react';
import {
  HERO_IMAGE_URL,
  LOGISTICS_LINKS,
  OVERVIEW_KPIS,
  TRIP_INFO,
  type KpiCardData,
} from '../data/tripData';

function KpiIcon({ kind }: { kind: KpiCardData['icon'] }) {
  const iconClass = 'w-5 h-5 text-[#234E3B]';
  switch (kind) {
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'return':
      return <Undo2 className={iconClass} aria-hidden="true" />;
    case 'trail':
      return <Footprints className={iconClass} aria-hidden="true" />;
    case 'mountain':
      return <Mountain className={iconClass} aria-hidden="true" />;
  }
}

function AlpineHeroFallback() {
  return (
    <div
      className="absolute inset-0 bg-gradient-to-br from-[#163125] via-[#234E3B] to-[#34654E]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 560"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-45"
      >
        <path
          d="M0 420 L185 260 L340 345 L560 155 L765 310 L965 185 L1200 330 L1200 560 L0 560 Z"
          fill="#11261D"
        />
        <path
          d="M0 465 L240 320 L430 410 L680 235 L890 385 L1080 280 L1200 375 L1200 560 L0 560 Z"
          fill="#0C1B14"
        />
        <circle cx="960" cy="115" r="42" fill="#F6F7F4" fillOpacity="0.16" />
      </svg>
    </div>
  );
}

export function OverviewTab() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="space-y-6">
      {/* 1. Hero Card */}
      <section
        aria-label="Panoramica della gita"
        className="relative overflow-hidden rounded-3xl border border-[#E4E2DC] bg-[#1A3B2D] min-h-[340px] sm:min-h-[400px] lg:min-h-[430px] flex flex-col justify-between p-6 sm:p-8 lg:p-10"
      >
        <AlpineHeroFallback />

        {!imageFailed && (
          <img
            src={HERO_IMAGE_URL}
            alt="Rifugio Del Freo a Foce di Mosceta, sulle Alpi Apuane"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-[50%_38%] scale-[1.16]"
          />
        )}

        {/* Measured scrim for crisp WCAG AA contrast over photography */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101814]/90 via-[#101814]/45 to-[#101814]/30"
          aria-hidden="true"
        />

        {/* Top Meta Strip inside Hero */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-[#1C2420] text-xs sm:text-sm font-semibold tabular-nums whitespace-nowrap">
            <Calendar className="w-4 h-4 text-[#234E3B]" aria-hidden="true" />
            {TRIP_INFO.datesBadge}
          </span>

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234E3B]/95 text-white border border-white/20 text-xs sm:text-sm font-medium sm:whitespace-nowrap max-w-full">
            <CheckCircle2 className="w-4 h-4 text-[#A9DFBF] shrink-0" aria-hidden="true" />
            <span>{TRIP_INFO.costBadge}</span>
          </span>
        </div>

        {/* Hero Title & Destination */}
        <div className="relative z-10 mt-16 sm:mt-24 max-w-2xl space-y-2.5">
          <p className="text-sm sm:text-base font-medium text-white/90 tracking-wide">
            {TRIP_INFO.subtitle}
          </p>
          <h1
            className="font-display font-bold text-white tracking-tight leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}
          >
            {TRIP_INFO.title}
          </h1>
          <p className="text-sm sm:text-base text-white/85 flex items-start sm:items-center gap-2 pt-1">
            <MapPin className="w-4 h-4 text-white/80 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>{TRIP_INFO.destination}</span>
          </p>
        </div>
      </section>

      {/* 2. 4 KPI Bento Cards */}
      <section aria-label="Informazioni principali">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OVERVIEW_KPIS.map((kpi) => (
            <article
              key={kpi.id}
              className="rounded-2xl bg-white border border-[#E4E2DC] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#526058] tracking-wide">
                  {kpi.label}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#ECF2EE] flex items-center justify-center shrink-0">
                  <KpiIcon kind={kpi.icon} />
                </div>
              </div>
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold text-[#1C2420] tabular-nums leading-snug">
                  {kpi.value}
                </p>
                <p className="text-sm text-[#526058] leading-relaxed">{kpi.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Box Logistica Auto & Maps */}
      <section
        aria-labelledby="logistica-heading"
        className="rounded-3xl bg-white border border-[#E4E2DC] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FDF2ED] text-[#C85A32] flex items-center justify-center shrink-0">
                <Car className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="logistica-heading"
                  className="font-display text-xl sm:text-2xl font-semibold text-[#1C2420] tracking-tight"
                >
                  Logistica Auto &amp; Maps
                </h2>
                <p className="text-sm text-[#526058]">
                  Spostamento da Levigliani all&apos;attacco del sentiero
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F6F7F4] border border-[#E4E2DC] p-4 sm:p-5">
              <p className="text-sm sm:text-[15px] text-[#1C2420] leading-relaxed">
                {TRIP_INFO.carpoolingNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3">
            {LOGISTICS_LINKS.map((link, index) => {
              const isPrimary = index === 0;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group min-h-[56px] rounded-2xl px-4 py-3.5 flex items-center justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E3B] ${
                    isPrimary
                      ? 'bg-[#234E3B] text-white hover:bg-[#1A3B2D]'
                      : 'bg-[#F6F7F4] text-[#1C2420] border border-[#E4E2DC] hover:border-[#234E3B]/40 hover:bg-[#ECF2EE]/60'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isPrimary ? 'bg-white/15 text-white' : 'bg-white text-[#234E3B] border border-[#E4E2DC]'
                      }`}
                    >
                      {link.kind === 'maps' ? (
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Globe className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold truncate">{link.label}</span>
                      <span
                        className={`block text-xs truncate ${
                          isPrimary ? 'text-white/80' : 'text-[#526058]'
                        }`}
                      >
                        {link.sublabel}
                      </span>
                    </div>
                  </div>
                  <ExternalLink
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      isPrimary ? 'text-white/85' : 'text-[#526058]'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
