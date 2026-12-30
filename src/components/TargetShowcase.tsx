import {useState, type MouseEvent} from 'react';
import {ArrowUpRight, Check, Heart, MapPin, Users} from 'lucide-react';
import type {ServiceItem} from '../data/studio';
import {useLang} from '../i18n';
import {ChromeRing} from './ChromeRing';

interface TargetShowcaseProps {
  service: ServiceItem;
  onSelect: () => void;
}

// Audience points around the phone, in the 400×480 coordinates of the scene.
const AUDIENCE = [
  {x: 52, y: 92, r: 6},
  {x: 352, y: 132, r: 5},
  {x: 34, y: 318, r: 5},
  {x: 362, y: 356, r: 7},
  {x: 108, y: 434, r: 4},
  {x: 296, y: 44, r: 4},
];

/** Abstract advertising scene: audience rings, a phone with a creative, glass panels. No figures. */
function TargetScene() {
  const [tilt, setTilt] = useState({x: 0, y: 0});

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <div
      aria-hidden="true"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({x: 0, y: 0})}
      className="relative w-full max-w-[400px] mx-auto aspect-[5/6] select-none"
      style={{perspective: '1100px'}}
    >
      <svg viewBox="0 0 400 480" className="absolute inset-0 w-full h-full">
        <g fill="none" stroke="#BFC4D2">
          <circle cx="200" cy="240" r="192" strokeOpacity="0.16" />
          <circle cx="200" cy="240" r="150" strokeOpacity="0.24" />
          <circle cx="200" cy="240" r="108" strokeOpacity="0.32" />
        </g>
        <circle
          cx="200"
          cy="240"
          r="172"
          fill="none"
          stroke="#B8A8FF"
          strokeOpacity="0.55"
          strokeDasharray="2 16"
          strokeLinecap="round"
          strokeWidth="3"
          className="origin-center animate-orbit"
        />
        {AUDIENCE.map((point, idx) => (
          <g key={idx}>
            <line x1={point.x} y1={point.y} x2="200" y2="240" stroke="#B8A8FF" strokeOpacity="0.35" />
            <circle cx={point.x} cy={point.y} r={point.r * 2.4} fill="#B8A8FF" fillOpacity="0.14" />
            <circle
              cx={point.x}
              cy={point.y}
              r={point.r}
              fill="#B8A8FF"
              className="audience-point"
              style={{animationDelay: `${idx * 0.55}s`}}
            />
          </g>
        ))}
      </svg>

      {/* Phone with the ad creative */}
      <div
        className="absolute left-1/2 top-1/2 w-[46%] aspect-[9/18.5] rounded-[30px] p-[7px] bg-gradient-to-br from-[#F3F1F5] via-[#4A4660] to-[#B8A8FF] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.8),0_0_60px_-10px_rgba(184,168,255,0.55)] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(-50%, -50%) rotateY(${tilt.x * 16 - 8}deg) rotateX(${tilt.y * -10 + 3}deg)`,
        }}
      >
        <div className="relative h-full rounded-[24px] overflow-hidden bg-[#171720] flex flex-col p-2.5">
          <div className="mx-auto w-12 h-3.5 rounded-full bg-black/70" />
          <div className="mt-2.5 relative flex-1 rounded-2xl overflow-hidden bg-[radial-gradient(90%_70%_at_50%_30%,#5A4FA8,#292438_70%)] flex flex-col items-center justify-center">
            <div className="relative w-[64%] aspect-square">
              <ChromeRing className="absolute inset-0 w-full h-full animate-orbit" />
              <div className="absolute inset-[24%] rounded-full border-2 border-[#B8A8FF]" />
              <div className="absolute inset-[41%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#F3F1F5,#C7A879_45%,#6f5a39)]" />
            </div>
            <span className="mt-4 font-editorial text-base tracking-[0.3em] pl-[0.3em] text-[#F3F1F5]">ELGIZA</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-[#BFC4D2]/80" />
            <div className="h-1.5 w-1/2 rounded-full bg-[#BFC4D2]/40" />
          </div>
          <div className="mt-2.5 h-7 rounded-full bg-[#B8A8FF] flex items-center justify-center text-[#171720]">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Floating glass panels: audience, place, reaction */}
      <div
        className="absolute left-0 top-[36%] transition-transform duration-500 ease-out"
        style={{transform: `translate(${tilt.x * 22}px, ${tilt.y * 14}px)`}}
      >
        <div className="glass rounded-2xl p-3 animate-float-gentle">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#B8A8FF]" />
            <span className="flex -space-x-1.5">
              <span className="w-5 h-5 rounded-full bg-[#B8A8FF]" />
              <span className="w-5 h-5 rounded-full bg-[#BFC4D2]" />
              <span className="w-5 h-5 rounded-full bg-[#C7A879]" />
            </span>
          </div>
          <div className="mt-2 h-1.5 w-20 rounded-full bg-[#F3F1F5]/45" />
        </div>
      </div>
      <div
        className="absolute right-0 top-[60%] transition-transform duration-500 ease-out"
        style={{transform: `translate(${tilt.x * -20}px, ${tilt.y * -14}px)`}}
      >
        <div className="glass rounded-2xl p-3 flex items-center gap-2 animate-float-delayed">
          <MapPin className="w-4 h-4 text-[#C7A879]" />
          <div className="space-y-1.5">
            <div className="h-1.5 w-14 rounded-full bg-[#F3F1F5]/55" />
            <div className="h-1.5 w-9 rounded-full bg-[#F3F1F5]/30" />
          </div>
        </div>
      </div>
      <div className="absolute right-[10%] top-[10%]">
        <div className="glass rounded-full w-12 h-12 flex items-center justify-center animate-float-doll">
          <Heart className="w-5 h-5 text-[#B8A8FF]" />
        </div>
      </div>
    </div>
  );
}

export function TargetShowcase({service, onSelect}: TargetShowcaseProps) {
  const {t} = useLang();

  return (
    <article className="glass-edge relative w-full overflow-clip rounded-[32px] bg-[#171720] text-[#F3F1F5] p-6 sm:p-10 lg:p-12">
      <div aria-hidden="true" className="glow-orb -right-32 -top-24 w-[640px] h-[640px] animate-glow" />
      <div aria-hidden="true" className="glow-orb -left-52 bottom-[-220px] w-[520px] h-[520px]" />
      <div
        aria-hidden="true"
        className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#BFC4D2] to-transparent"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <h3>
            <span className="block font-editorial font-medium leading-[0.98] tracking-[-0.03em] text-[clamp(2.1rem,7vw,5rem)] lg:text-[3.8rem] xl:text-[4.75rem]">
              TARGET
              <br />
              <span className="text-[#B8A8FF]">
                ADVERTISING
              </span>
            </span>
            <span className="mt-4 block font-editorial text-xl sm:text-2xl font-medium leading-tight">
              {t(service.title)}
            </span>
          </h3>
          <p className="mt-4 text-sm sm:text-base text-[#BFC4D2] leading-relaxed max-w-[56ch]">
            {t(service.description)}
          </p>

          <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="glass flex items-start gap-2.5 rounded-2xl px-3.5 py-3 text-sm leading-snug transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#B8A8FF]" strokeWidth={2.2} />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onSelect}
            className="group mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[58px] px-11 rounded-full bg-[#B8A8FF] text-[#171720] text-base font-semibold shadow-[0_0_44px_-8px_rgba(184,168,255,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3F1F5] cursor-pointer card-sheen"
          >
            <span>{t('Буйрутма берүү')}</span>
            <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="lg:col-span-5">
          <TargetScene />
        </div>
      </div>
    </article>
  );
}
