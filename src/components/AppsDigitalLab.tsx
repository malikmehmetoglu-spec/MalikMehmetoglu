import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Monitor,
  Tablet,
  Smartphone,
  ExternalLink,
  Github,
  Navigation,
  ShieldCheck,
  Sprout,
  BookOpen,
  Layers,
  CheckCircle2,
  Activity,
  Calendar,
  Pill,
  CreditCard,
  RotateCw,
  Loader2,
  Lock,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { DigitalLabApp, Locale, UI_STRINGS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface AppsDigitalLabProps {
  apps: DigitalLabApp[];
  locale: Locale;
  selectedAppId?: string | null;
  onSelectAppId?: (id: string) => void;
}

type DeviceFrame = 'desktop' | 'tablet' | 'mobile';

/* ---------- Real Live Website Interactive Iframe Preview ---------- */

function LiveWebsitePreview({
  url,
  title,
  device,
  locale,
  reloadKey,
}: {
  url: string;
  title: string;
  device: DeviceFrame;
  locale: Locale;
  reloadKey: number;
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [url, reloadKey, device]);

  // On desktop mode, render a crisp 1280px virtual viewport scaled to fit container width
  const isDesktopScale = device === 'desktop';

  return (
    <div className="relative w-full h-full bg-[#090604] overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#0A0603]/95">
          <Loader2 className="w-5 h-5 text-[#F59E0B] animate-spin" />
          <span className="font-mono-tech text-[11px] text-[#C8B6A0]">
            {locale === 'en' ? `Loading live ${url.replace('https://', '')}...` : `جاري تحميل الموقع الفعلي...`}
          </span>
        </div>
      )}

      {isDesktopScale ? (
        <div className="w-full h-full overflow-hidden">
          <iframe
            key={`${url}-${reloadKey}-desktop`}
            src={url}
            title={title}
            onLoad={() => setLoaded(true)}
            loading="lazy"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
            className="border-0 bg-white origin-top-left"
            style={{
              width: '153.85%',
              height: '153.85%',
              transform: 'scale(0.65)',
            }}
          />
        </div>
      ) : (
        <iframe
          key={`${url}-${reloadKey}-${device}`}
          src={url}
          title={title}
          onLoad={() => setLoaded(true)}
          loading="lazy"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
          className="w-full h-full border-0 bg-white"
        />
      )}
    </div>
  );
}

function ProtectedPortalPreview({
  app,
  locale,
}: {
  app: DigitalLabApp;
  locale: Locale;
}) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0A0603] via-[#130B06] to-[#1D1008] text-[#FDF6EC] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-[#F59E0B]/15 border border-[#FFD166]/40 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.2)]">
        <Lock className="w-6 h-6 text-[#FFD166]" />
      </div>

      <div className="space-y-1.5 max-w-[44ch]">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#25D366]/12 border border-[#25D366]/40 text-[#25D366] font-mono-tech text-[10px]">
          <span>X-FRAME-OPTIONS: DENY · ENCRYPTED PORTAL</span>
        </div>
        <h4 className="font-display font-bold text-lg sm:text-xl text-[#FDF6EC] pt-1">
          {app.title[locale]}
        </h4>
        <p className="text-xs sm:text-sm text-[#C8B6A0] leading-relaxed">
          {locale === 'en'
            ? 'This production system enforces strict anti-embedding security headers to protect sensitive safeguarding & case management data. Open it directly in a secure browser tab.'
            : 'تفرض هذه المنصة سياسة أمان مشددة تمنع التضمين داخل الإطارات (X-Frame-Options: DENY) لحماية بيانات الحالات والصون المشفّرة. يمكنك فتحها مباشرة في نافذة مستقلة.'}
        </p>
      </div>

      <a
        href={app.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#FF9100] via-[#F59E0B] to-[#FFD166] shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:brightness-110 transition-all"
      >
        <span>{locale === 'en' ? `Open ${app.urlDisplay}` : `فتح المنصة (${app.urlDisplay})`}</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}

/* ---------- Interactive Miniature Live Previews Inside Device Frame ---------- */

function NabdClinicLivePreview({ locale }: { locale: Locale }) {
  const [tab, setTab] = useState<'appointments' | 'rx' | 'billing'>('appointments');
  const [checkedIn, setCheckedIn] = useState<Record<string, boolean>>({
    'p-1': true,
    'p-2': false,
    'p-3': false,
  });

  const patients = [
    {
      id: 'p-1',
      name: locale === 'en' ? 'Ahmad Al-Mansour' : 'أحمد المنصور',
      time: '09:30',
      dept: locale === 'en' ? 'Cardiology · Follow-up' : 'قلبية · مراجعة',
    },
    {
      id: 'p-2',
      name: locale === 'en' ? 'Sara Khaled' : 'سارة خالد',
      time: '10:15',
      dept: locale === 'en' ? 'Internal Med · New' : 'داخلية · زيارة جديدة',
    },
    {
      id: 'p-3',
      name: locale === 'en' ? 'Omar Youssef' : 'عمر يوسف',
      time: '11:00',
      dept: locale === 'en' ? 'Pharmacy · Rx Dispense' : 'صيدلية · صرف وصفة',
    },
  ];

  return (
    <div className="w-full h-full bg-[#090604] text-[#FDF6EC] p-3.5 flex flex-col gap-3 select-none">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech">
        <div className="flex items-center gap-1.5 text-[#FFD166]">
          <Activity className="w-3.5 h-3.5 text-[#25D366]" />
          <span>{locale === 'en' ? 'NABD CLOUD · CLINIC & RX' : 'نبض السحابي · العيادات والصيدليات'}</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#25D366]/15 border border-[#25D366]/45 text-[#25D366] text-[10px]">
          {locale === 'en' ? 'LIVE SYNC' : 'مزامنة لحظية'}
        </span>
      </div>

      {/* Mini Module Switcher */}
      <div className="grid grid-cols-3 gap-1.5">
        {(
          [
            { id: 'appointments', icon: Calendar, en: 'Appointments', ar: 'المواعيد' },
            { id: 'rx', icon: Pill, en: 'Prescriptions', ar: 'الوصفات' },
            { id: 'billing', icon: CreditCard, en: 'Payments', ar: 'المدفوعات' },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTab(item.id);
              }}
              className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#F59E0B]/20 border-[#FFD166]/60 text-[#FFD166]'
                  : 'bg-[#110B06] border-[#FFB347]/15 text-[#C8B6A0] hover:text-[#FDF6EC]'
              }`}
            >
              <Icon className="w-3 h-3 shrink-0" />
              <span className="truncate">{item[locale]}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Content Area */}
      {tab === 'appointments' && (
        <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
          {patients.map((p) => {
            const isIn = checkedIn[p.id];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  soundEngine.playToggle(!isIn);
                  setCheckedIn((prev) => ({ ...prev, [p.id]: !prev[p.id] }));
                }}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#110B06] border border-[#FFB347]/18 hover:border-[#FFD166]/45 transition-colors text-start cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#FDF6EC] truncate">{p.name}</div>
                  <div className="text-[10px] text-[#8C7761] truncate">{p.dept}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono-tech text-[10px] text-[#FFD166]">{p.time}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[9px] font-mono-tech border ${
                      isIn
                        ? 'bg-[#25D366]/15 border-[#25D366]/50 text-[#25D366]'
                        : 'bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#C8B6A0]'
                    }`}
                  >
                    {isIn
                      ? locale === 'en'
                        ? 'Checked In'
                        : 'حضر'
                      : locale === 'en'
                        ? 'Scheduled'
                        : 'محجوز'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'rx' && (
        <div className="flex-1 rounded-xl bg-[#110B06] border border-[#FFB347]/18 p-3 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-mono-tech text-[#F59E0B]">
              {locale === 'en' ? 'DIGITAL RX #NB-4821' : 'وصفة إلكترونية #NB-4821'}
            </div>
            <div className="text-xs font-semibold text-[#FDF6EC] mt-1">
              {locale === 'en'
                ? 'Direct Clinic → Pharmacy Dispatch'
                : 'إرسال فوري من العيادة إلى الصيدلية'}
            </div>
            <p className="text-[11px] text-[#C8B6A0] mt-1">
              {locale === 'en'
                ? 'Dosage schedule, drug interaction check, and instant patient notification.'
                : 'جدول الجرعات، ربط سجل المريض، وإشعار جاهزية الدواء لحظياً.'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px]">
            <div className="rounded-lg bg-[#090604] border border-[#FFB347]/15 p-2">
              <div className="text-[#8C7761]">{locale === 'en' ? 'STATUS' : 'الحالة'}</div>
              <div className="text-[#25D366] font-semibold mt-0.5">
                {locale === 'en' ? 'Dispensed' : 'تم الصرف'}
              </div>
            </div>
            <div className="rounded-lg bg-[#090604] border border-[#FFB347]/15 p-2">
              <div className="text-[#8C7761]">{locale === 'en' ? 'SYNC' : 'المزامنة'}</div>
              <div className="text-[#FFD166] font-semibold mt-0.5">&lt; 120ms</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'billing' && (
        <div className="flex-1 rounded-xl bg-[#110B06] border border-[#FFB347]/18 p-3 flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-2 font-mono-tech">
            <div className="rounded-lg bg-[#090604] border border-[#FFB347]/15 p-2.5">
              <div className="text-[9px] text-[#8C7761]">{locale === 'en' ? 'TODAY INVOICES' : 'فواتير اليوم'}</div>
              <div className="text-base font-bold text-[#FFD166] mt-0.5">24</div>
            </div>
            <div className="rounded-lg bg-[#090604] border border-[#FFB347]/15 p-2.5">
              <div className="text-[9px] text-[#8C7761]">{locale === 'en' ? 'COLLECTION RATE' : 'نسبة التحصيل'}</div>
              <div className="text-base font-bold text-[#25D366] mt-0.5">98.4%</div>
            </div>
          </div>
          <div className="text-[11px] text-[#C8B6A0]">
            {locale === 'en'
              ? 'Unified clinic & pharmacy payment ledger with instant receipts.'
              : 'سجل مدفوعات وفواتير موحّد للعيادة والصيدلية مع إيصالات فورية.'}
          </div>
        </div>
      )}
    </div>
  );
}

function CarGpsLivePreview({ locale }: { locale: Locale }) {
  const [waypoint, setWaypoint] = useState<'bosphorus' | 'galata' | 'kadikoy'>('bosphorus');
  const [geofenceOn, setGeofenceOn] = useState(true);

  const waypoints = {
    bosphorus: { label: 'Bosphorus Bridge', speed: '68 km/h', fuel: '82%', lat: '41.0451°N', lng: '29.0341°E', x: 52, y: 36 },
    galata: { label: 'Galata Harbor', speed: '34 km/h', fuel: '80%', lat: '41.0256°N', lng: '28.9741°E', x: 26, y: 58 },
    kadikoy: { label: 'Kadıköy Pier', speed: '0 km/h', fuel: '79%', lat: '40.9910°N', lng: '29.0230°E', x: 74, y: 70 },
  };
  const active = waypoints[waypoint];

  return (
    <div className="w-full h-full bg-[#090604] text-[#FDF6EC] p-3.5 flex flex-col gap-3 select-none">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech">
        <div className="flex items-center gap-1.5 text-[#FFD166]">
          <Navigation className="w-3.5 h-3.5" />
          <span>SUPABASE POSTGIS STREAM</span>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playToggle(!geofenceOn);
            setGeofenceOn((v) => !v);
          }}
          className={`px-2 py-0.5 rounded border text-[10px] cursor-pointer transition-colors ${
            geofenceOn
              ? 'bg-[#25D366]/15 border-[#25D366]/50 text-[#25D366]'
              : 'bg-white/5 border-white/15 text-[#8C7761]'
          }`}
        >
          {geofenceOn ? 'GEOFENCE ARMED' : 'GEOFENCE PAUSED'}
        </button>
      </div>

      {/* Interactive SVG Route Telemetry Map */}
      <div className="relative flex-1 min-h-[155px] rounded-xl bg-[#110B06] border border-[#FFB347]/20 overflow-hidden">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          {/* Subtle grid */}
          {[20, 40, 60, 80].map((n) => (
            <g key={n} stroke="rgba(255,179,71,0.08)" strokeWidth="0.4">
              <line x1={n} y1="0" x2={n} y2="100" />
              <line x1="0" y1={n} x2="100" y2={n} />
            </g>
          ))}
          {/* Route spline */}
          <path
            d="M 26 58 Q 40 42, 52 36 T 74 70"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeDasharray="2.5 1.5"
          />
          {geofenceOn && (
            <circle
              cx={active.x}
              cy={active.y}
              r="14"
              fill="rgba(245,158,11,0.12)"
              stroke="#FFD166"
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
            />
          )}
        </svg>

        {/* Clickable Waypoint Nodes */}
        {(Object.keys(waypoints) as Array<keyof typeof waypoints>).map((key) => {
          const w = waypoints[key];
          const isCur = key === waypoint;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setWaypoint(key);
              }}
              style={{ left: `${w.x}%`, top: `${w.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full text-[9px] font-mono-tech transition-all cursor-pointer ${
                isCur
                  ? 'bg-[#FFD166] text-[#080503] font-bold scale-110 shadow-[0_0_16px_rgba(255,209,102,0.85)]'
                  : 'bg-[#080503]/85 text-[#C8B6A0] border border-[#FFB347]/35 hover:border-[#FFD166]'
              }`}
            >
              {w.label}
            </button>
          );
        })}
      </div>

      {/* Live Telemetry Metrics Row */}
      <div className="grid grid-cols-3 gap-2 font-mono-tech">
        <div className="rounded-lg bg-[#140D08] border border-[#FFB347]/15 p-2">
          <div className="text-[9px] text-[#8C7761]">{locale === 'en' ? 'SPEED' : 'السرعة'}</div>
          <div className="text-xs font-bold text-[#FFD166]">{active.speed}</div>
        </div>
        <div className="rounded-lg bg-[#140D08] border border-[#FFB347]/15 p-2">
          <div className="text-[9px] text-[#8C7761]">{locale === 'en' ? 'BATTERY/FUEL' : 'الوقود'}</div>
          <div className="text-xs font-bold text-[#FDF6EC]">{active.fuel}</div>
        </div>
        <div className="rounded-lg bg-[#140D08] border border-[#FFB347]/15 p-2">
          <div className="text-[9px] text-[#8C7761]">GPS</div>
          <div className="text-[10px] font-bold text-[#C8B6A0] truncate">{active.lat}</div>
        </div>
      </div>
    </div>
  );
}

function IsometricFarmLivePreview({ locale }: { locale: Locale }) {
  const [tiles, setTiles] = useState<string[]>([
    'wheat', 'barn', 'wheat',
    'empty', 'windmill', 'olive',
    'wheat', 'empty', 'barn',
  ]);
  const [gold, setGold] = useState(420);

  const cycleTile = (idx: number) => {
    soundEngine.playClick();
    const order = ['empty', 'wheat', 'olive', 'barn', 'windmill'];
    setTiles((prev) => {
      const next = [...prev];
      const cur = order.indexOf(next[idx]);
      next[idx] = order[(cur + 1) % order.length];
      return next;
    });
    setGold((g) => g + 25);
  };

  const styles: Record<string, { bg: string; label: string }> = {
    empty: { bg: 'bg-[#1D140B] border-[#FFB347]/20 text-[#8C7761]', label: '+ Plot' },
    wheat: { bg: 'bg-[#F59E0B]/25 border-[#FFD166]/60 text-[#FFD166]', label: 'Wheat' },
    olive: { bg: 'bg-[#65A30D]/25 border-[#A3E635]/50 text-[#D9F99D]', label: 'Olive' },
    barn: { bg: 'bg-[#9A3412]/40 border-[#FB923C]/60 text-[#FDBA74]', label: 'Barn' },
    windmill: { bg: 'bg-[#D97706]/30 border-[#FFD166]/70 text-[#FDF6EC]', label: 'Mill' },
  };

  return (
    <div className="w-full h-full bg-[#0C0805] text-[#FDF6EC] p-3.5 flex flex-col justify-between gap-2.5 select-none">
      <div className="flex items-center justify-between text-[11px] font-mono-tech">
        <span className="inline-flex items-center gap-1.5 text-[#FFD166]">
          <Sprout className="w-3.5 h-3.5" />
          <span>{locale === 'en' ? 'CLICK TILES TO BUILD' : 'انقر على البلاطات للبناء'}</span>
        </span>
        <span className="text-[#FFD166] font-bold">{gold} GOLD</span>
      </div>

      {/* Tilted Isometric 3x3 Diamond Tile Inspector */}
      <div className="flex-1 flex items-center justify-center py-2">
        <div
          className="grid grid-cols-3 gap-2 w-48 h-48"
          style={{ transform: 'rotateX(52deg) rotateZ(-45deg)' }}
        >
          {tiles.map((t, idx) => {
            const st = styles[t] ?? styles.empty;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => cycleTile(idx)}
                className={`rounded-lg border text-[10px] font-mono-tech font-semibold flex items-center justify-center transition-transform hover:-translate-y-1 cursor-pointer ${st.bg}`}
              >
                <span style={{ transform: 'rotateZ(45deg)' }}>{st.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="text-[10px] font-mono-tech text-[#8C7761] flex items-center justify-between border-t border-[#FFB347]/15 pt-2">
        <span>30° ORTHO PIPELINE</span>
        <span>BLENDER → CANVAS</span>
      </div>
    </div>
  );
}

function TayaratArchiveLivePreview({ locale }: { locale: Locale }) {
  const issues = [
    { num: '106', year: '2026', title: 'Screen-Print Relaunch & Zakzouk Special', clue: 'Paper Kite in Arabic?' },
    { num: '105', year: '2014', title: 'Heritage Finale Collector Issue', clue: '105 Issues Completed!' },
    { num: '072', year: '2014', title: 'Summer Crossword & Labyrinth Edition', clue: 'Find 7 Hidden Stars' },
  ];
  const [selected, setSelected] = useState(0);
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="w-full h-full bg-[#100A06] text-[#FDF6EC] p-3.5 flex flex-col gap-2.5 select-none">
      <div className="flex items-center justify-between text-[11px] font-mono-tech">
        <span className="inline-flex items-center gap-1.5 text-[#FFD166]">
          <BookOpen className="w-3.5 h-3.5" />
          <span>TAYARAT WARAQ VAULT</span>
        </span>
        <span className="text-[#8C7761]">106 ISSUES</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {issues.map((iss, idx) => (
          <button
            key={iss.num}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelected(idx);
              setRevealed(false);
            }}
            className={`p-2 rounded-lg border text-start cursor-pointer transition-colors ${
              selected === idx
                ? 'bg-[#F59E0B]/20 border-[#FFD166]/60 text-[#FFD166]'
                : 'bg-[#170F09] border-[#FFB347]/15 text-[#C8B6A0]'
            }`}
          >
            <div className="font-mono-tech text-xs font-bold">#{iss.num}</div>
            <div className="text-[10px] opacity-80">{iss.year}</div>
          </button>
        ))}
      </div>

      <div className="flex-1 rounded-xl bg-[#18100A] border border-[#FFB347]/20 p-3 flex flex-col justify-between">
        <div>
          <div className="font-mono-tech text-[10px] text-[#F59E0B]">
            ISSUE #{issues[selected].num} · {issues[selected].year}
          </div>
          <div className="text-sm font-semibold text-[#FDF6EC] mt-1">
            {issues[selected].title}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#FFB347]/15">
          <span className="text-[11px] text-[#C8B6A0]">
            Zakzouk Puzzle: {revealed ? 'طيارة ورق (Tayarat Waraq)' : issues[selected].clue}
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playToggle(!revealed);
              setRevealed((r) => !r);
            }}
            className="px-2.5 py-1 rounded bg-[#F59E0B] text-[#080503] font-mono-tech text-[10px] font-bold cursor-pointer shrink-0"
          >
            {revealed
              ? locale === 'en' ? 'Hide' : 'إخفاء'
              : locale === 'en' ? 'Reveal' : 'الحل'}
          </button>
        </div>
      </div>
    </div>
  );
}

function SpatialGisLivePreview({ locale }: { locale: Locale }) {
  const [layers, setLayers] = useState({ dem: true, water: true, transit: true });

  const toggle = (k: keyof typeof layers) => {
    soundEngine.playToggle(!layers[k]);
    setLayers((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  return (
    <div className="w-full h-full bg-[#090806] text-[#FDF6EC] p-3.5 flex flex-col gap-2.5 select-none">
      <div className="flex items-center justify-between text-[11px] font-mono-tech">
        <span className="inline-flex items-center gap-1.5 text-[#FFD166]">
          <Layers className="w-3.5 h-3.5" />
          <span>QGIS LAYER COMPOSER</span>
        </span>
        <span className="text-[#8C7761]">300 DPI · 50×70CM</span>
      </div>

      <div className="flex-1 min-h-[140px] rounded-xl bg-[#120C07] border border-[#FFB347]/20 relative overflow-hidden">
        <svg viewBox="0 0 240 130" className="w-full h-full">
          {layers.dem &&
            [0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M ${12 + i * 14} 10 Q ${80 + i * 10} 65, ${52 + i * 16} 122`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1.2"
                opacity={0.75 - i * 0.14}
              />
            ))}
          {layers.water && (
            <path
              d="M 122 0 C 138 45, 114 82, 134 130"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="18"
              opacity="0.28"
            />
          )}
          {layers.transit && (
            <path
              d="M 18 46 L 122 58 L 222 42 M 40 98 L 128 86 L 210 104"
              fill="none"
              stroke="#FFD166"
              strokeWidth="1.1"
              strokeDasharray="3 2"
            />
          )}
        </svg>
      </div>

      <div className="flex flex-wrap gap-1.5 font-mono-tech text-[10px]">
        {(
          [
            { k: 'dem', en: 'DEM Relief', ar: 'التضاريس' },
            { k: 'water', en: 'Hydrography', ar: 'المياه' },
            { k: 'transit', en: 'Vectors', ar: 'المسارات' },
          ] as const
        ).map((item) => (
          <button
            key={item.k}
            type="button"
            onClick={() => toggle(item.k)}
            className={`px-2.5 py-1 rounded border cursor-pointer transition-colors ${
              layers[item.k]
                ? 'bg-[#F59E0B]/20 border-[#FFD166]/60 text-[#FFD166]'
                : 'bg-white/5 border-white/10 text-[#8C7761]'
            }`}
          >
            {item[locale]}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Main Digital Product Lab Section ---------- */

export function AppsDigitalLab({
  apps,
  locale,
  selectedAppId,
  onSelectAppId,
}: AppsDigitalLabProps) {
  const [internalId, setInternalId] = useState<string>(apps[0]?.id ?? 'car-gps');
  const [device, setDevice] = useState<DeviceFrame>('desktop');
  const [iframeReloadKey, setIframeReloadKey] = useState(0);
  const [hoveredLayerId, setHoveredLayerId] = useState<string | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (selectedAppId && apps.some((a) => a.id === selectedAppId)) {
      setInternalId(selectedAppId);
    }
  }, [selectedAppId, apps]);

  const activeApp = apps.find((a) => a.id === internalId) ?? apps[0];
  if (!activeApp) return null;

  const activeLayer =
    activeApp.architecture.find((l) => l.id === hoveredLayerId) ?? activeApp.architecture[0];

  const activeIndex = Math.max(
    0,
    apps.findIndex((a) => a.id === activeApp.id)
  );

  const handleSelect = (id: string) => {
    soundEngine.playClick();
    setInternalId(id);
    setHoveredLayerId(null);
    onSelectAppId?.(id);
  };

  const handleStep = (delta: -1 | 1) => {
    if (apps.length <= 1) return;
    const nextIdx = (activeIndex + delta + apps.length) % apps.length;
    const nextApp = apps[nextIdx];
    if (nextApp) {
      handleSelect(nextApp.id);
      itemRefs.current[nextApp.id]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      });
    }
  };

  const frameWidthClass =
    device === 'desktop'
      ? 'w-full'
      : device === 'tablet'
        ? 'w-full max-w-[490px]'
        : 'w-full max-w-[300px]';

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto"
    >
      {/* Header + Morphing Device Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.labKicker[locale]}
          </p>
          <h2
            id="lab-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.labTitle[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-[#C8B6A0] mt-2 max-w-[56ch]">
            {UI_STRINGS.sections.labSub[locale]}
          </p>
        </div>

        {/* Device Morph Controls */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#110B06]/90 border border-[#FFB347]/16 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'desktop', icon: Monitor, en: 'Desktop', ar: 'حاسوب' },
              { id: 'tablet', icon: Tablet, en: 'Tablet', ar: 'لوحي' },
              { id: 'mobile', icon: Smartphone, en: 'Mobile', ar: 'هاتف' },
            ] as const
          ).map((d) => {
            const Icon = d.icon;
            const active = device === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  soundEngine.playToggle(true);
                  setDevice(d.id);
                }}
                className={`relative inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'text-[#080503]' : 'text-[#C8B6A0] hover:text-[#FDF6EC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="labDeviceIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#FFD166] -z-10"
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                <span>{d[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Scrollable Project Rail (Vertical on Desktop, Horizontal Slider on Mobile) + Sticky Live Device Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left Rail: Dynamic Scrollable Project Slider */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {/* Compact Rail Header with Counter + Prev/Next Quick Switcher */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 font-mono-tech text-xs">
              <span className="text-[#FFD166] font-bold">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-[#8C7761]">/</span>
              <span className="text-[#8C7761]">{String(apps.length).padStart(2, '0')}</span>
              <span className="text-[11px] text-[#C8B6A0] ms-1">
                {locale === 'en' ? 'Live Projects' : 'مشاريع حية'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label={locale === 'en' ? 'Previous project' : 'المشروع السابق'}
                className="p-1.5 rounded-lg amber-glass text-[#C8B6A0] hover:text-[#FFD166] hover:border-[#FFD166]/50 transition-colors cursor-pointer"
              >
                <ChevronUp className="hidden lg:block w-3.5 h-3.5" />
                <ChevronLeft className="lg:hidden w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label={locale === 'en' ? 'Next project' : 'المشروع التالي'}
                className="p-1.5 rounded-lg amber-glass text-[#C8B6A0] hover:text-[#FFD166] hover:border-[#FFD166]/50 transition-colors cursor-pointer"
              >
                <ChevronDown className="hidden lg:block w-3.5 h-3.5" />
                <ChevronRight className="lg:hidden w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Independently Scrollable List (Horizontal swipe on mobile, bounded vertical scroll on desktop) */}
          <div className="relative">
            <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto lg:max-h-[590px] lg:pe-2 snap-x snap-mandatory lg:snap-y pb-2 lg:pb-6 no-scrollbar lg:[scrollbar-width:thin]">
              {apps.map((app) => {
                const selected = app.id === activeApp.id;
                return (
                  <button
                    key={app.id}
                    ref={(el) => {
                      itemRefs.current[app.id] = el;
                    }}
                    type="button"
                    onClick={() => handleSelect(app.id)}
                    onMouseEnter={() => soundEngine.playHover()}
                    data-cursor="OPEN"
                    className={`min-w-[230px] sm:min-w-[260px] lg:min-w-0 w-auto lg:w-full snap-start text-start rounded-2xl p-3.5 transition-all cursor-pointer shrink-0 ${
                      selected
                        ? 'amber-glass-strong border-[#FFD166]/65 shadow-[0_12px_32px_rgba(245,158,11,0.16)]'
                        : 'amber-glass hover:border-[#FFB347]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                      <span className={selected ? 'text-[#FFD166] font-bold' : 'text-[#8C7761]'}>
                        {app.index}
                      </span>
                      <span
                        className={`text-[10px] tracking-wider ${
                          app.status === 'LIVE'
                            ? 'text-[#25D366]'
                            : app.status === 'PROTOTYPE'
                              ? 'text-[#FFD166]'
                              : 'text-[#C8B6A0]'
                        }`}
                      >
                        {app.status}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-sm sm:text-[15px] text-[#FDF6EC] mt-1 line-clamp-1">
                      {app.title[locale]}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#C8B6A0] mt-1 line-clamp-2">
                      {app.tagline[locale]}
                    </p>
                    <div className="mt-2.5 font-mono-tech text-[10px] text-[#8C7761] truncate">
                      {app.techStack.slice(0, 3).join(' · ')}
                    </div>
                  </button>
                );
              })}
            </div>
            {/* Subtle bottom scroll hint fade on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#080503] to-transparent"
            />
          </div>
        </div>

        {/* Right Interactive Device Stage + Architecture Flow Diagram */}
        <div className="lg:col-span-8 lg:sticky lg:top-24 space-y-5">
          {/* Interactive Device Viewport Stage */}
          <div className="amber-glass rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[400px]">
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className={`${frameWidthClass} rounded-2xl overflow-hidden border border-[#FFB347]/30 bg-[#0A0603] shadow-[0_24px_70px_rgba(0,0,0,0.75)]`}
            >
              {/* Glossy Minimal Browser / Device Chrome */}
              <div className="h-9 px-3.5 bg-[#150E09] border-b border-[#FFB347]/15 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C2D12]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFD166]/70" />
                </div>
                <a
                  href={activeApp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-0.5 rounded bg-[#080503]/70 border border-[#FFB347]/15 hover:border-[#FFD166]/45 font-mono-tech text-[10px] text-[#C8B6A0] hover:text-[#FFD166] truncate max-w-[230px] transition-colors"
                >
                  https://{activeApp.urlDisplay}
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  {activeApp.previewType === 'live-iframe' && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setIframeReloadKey((k) => k + 1);
                      }}
                      aria-label="Reload live preview"
                      title={locale === 'en' ? 'Reload live site' : 'إعادة تحميل الموقع'}
                      className="p-1 rounded text-[#8C7761] hover:text-[#FFD166] transition-colors cursor-pointer"
                    >
                      <RotateCw className="w-3 h-3" />
                    </button>
                  )}
                  <ShieldCheck className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                </div>
              </div>

              {/* Miniature Interactive Live UI Preview or Real Live Website Embed */}
              <div
                className={
                  activeApp.previewType === 'live-iframe'
                    ? device === 'mobile'
                      ? 'h-[520px]'
                      : device === 'tablet'
                        ? 'h-[480px]'
                        : 'h-[440px] sm:h-[480px]'
                    : device === 'mobile'
                      ? 'h-[350px]'
                      : 'h-[300px]'
                }
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeApp.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full"
                  >
                    {activeApp.previewType === 'live-iframe' && (
                      <LiveWebsitePreview
                        url={activeApp.liveUrl}
                        title={activeApp.title[locale]}
                        device={device}
                        locale={locale}
                        reloadKey={iframeReloadKey}
                      />
                    )}
                    {activeApp.previewType === 'protected-portal' && (
                      <ProtectedPortalPreview app={activeApp} locale={locale} />
                    )}
                    {activeApp.previewType === 'nabd-clinic' && (
                      <NabdClinicLivePreview locale={locale} />
                    )}
                    {activeApp.previewType === 'car-gps' && <CarGpsLivePreview locale={locale} />}
                    {activeApp.previewType === 'isometric-farm' && (
                      <IsometricFarmLivePreview locale={locale} />
                    )}
                    {activeApp.previewType === 'tayarat-archive' && (
                      <TayaratArchiveLivePreview locale={locale} />
                    )}
                    {activeApp.previewType === 'spatial-gis' && (
                      <SpatialGisLivePreview locale={locale} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Technical Highlights & Action Links */}
            <div className="w-full mt-5 pt-5 border-t border-[#FFB347]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="space-y-2">
                {activeApp.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#C8B6A0]">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span>{h[locale]}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={activeApp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <span>{locale === 'en' ? 'Live Demo' : 'معاينة حية'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={activeApp.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#FDF6EC] amber-glass hover:border-[#FFD166]/55 whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Architecture Flow Diagram */}
          <div className="amber-glass rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-xs text-[#F59E0B]">
                {locale === 'en' ? 'Interactive Architecture Flow' : 'مخطط البنية التقنية التفاعلي'}
              </span>
              <span className="text-[11px] text-[#8C7761]">
                {locale === 'en' ? 'Hover or tap any node' : 'مرّر أو انقر على أي طبقة'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {activeApp.architecture.map((layer, idx) => {
                const isLit = activeLayer?.id === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => {
                      soundEngine.playHover();
                      setHoveredLayerId(layer.id);
                    }}
                    onClick={() => {
                      soundEngine.playClick();
                      setHoveredLayerId(layer.id);
                    }}
                    className={`rounded-xl p-3.5 text-start border transition-all cursor-pointer ${
                      isLit
                        ? 'bg-[#F59E0B]/16 border-[#FFD166]/65 shadow-[0_0_24px_rgba(245,158,11,0.18)]'
                        : 'bg-[#110B06]/80 border-[#FFB347]/15 hover:border-[#FFB347]/35'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] text-[#8C7761]">
                      0{idx + 1} · {layer.stage[locale]}
                    </div>
                    <div className="text-xs font-semibold text-[#FDF6EC] mt-1">
                      {layer.tech}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeLayer && (
              <div className="pt-3 border-t border-[#FFB347]/12 text-xs sm:text-sm text-[#C8B6A0]">
                <span className="font-semibold text-[#FFD166]">{activeLayer.tech}: </span>
                {activeLayer.detail[locale]}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
