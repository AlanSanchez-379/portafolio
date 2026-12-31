import { motion } from 'framer-motion';
import {
  Activity,
  Bell,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  FileText,
  Layers,
  Lock,
  Package,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Wallet,
} from 'lucide-react';
import type { PreviewVariant } from '../types';

interface ProjectPreviewProps {
  variant: PreviewVariant;
  clipUrl?: string;
  title: string;
  compact?: boolean;
}

export function ProjectPreview({
  variant,
  clipUrl,
  title,
  compact = false,
}: ProjectPreviewProps) {
  if (clipUrl) {
    return (
      <div className={`relative w-full overflow-hidden rounded-xl bg-slate-950 ${compact ? 'aspect-[16/10]' : 'aspect-video'}`}>
        <video
          src={clipUrl}
          autoPlay
          loop
          muted
          playsInline
          aria-label={`Video demo de ${title}`}
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-medium text-emerald-300 backdrop-blur-sm border border-emerald-500/30">
          Video real
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-slate-800/80 bg-[#0b1120] text-slate-200 select-none ${
        compact ? 'aspect-[16/10]' : 'aspect-video'
      }`}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <span className="truncate font-mono text-[10px] text-slate-400 px-2">
          {variant === 'container' && 'portal.b2b / cotizaciones · RLS'}
          {variant === 'liftcore' && 'liftcore.app / coach-panel'}
          {variant === 'dashboard-bi' && 'gerencia-bi.vercel.app'}
          {variant === 'operaciones' && 'ops-workspace / sync-live'}
          {variant === 'verum' && 'verum.net9 / clean-arch'}
          {variant === 'bolsas-bajio' && 'bajio-pwa / mayoreo-menudeo'}
          {variant === 'veo-flutter' && 'veo.mobile / flutter + flask'}
          {variant === 'pwa-veo' && 'veo-web / angular + flask'}
          {variant === 'feliz' && 'experiencia-interactiva / 8-escenas'}
        </span>
        <span className="flex items-center gap-1 text-[9px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          demo
        </span>
      </div>

      {/* Animated scene */}
      <div className="relative h-[calc(100%-26px)] w-full p-3 sm:p-4 overflow-hidden">
        {variant === 'container' && <ContainerPreview />}
        {variant === 'liftcore' && <LiftCorePreview />}
        {variant === 'dashboard-bi' && <DashboardBIPreview />}
        {variant === 'operaciones' && <OperacionesPreview />}
        {variant === 'verum' && <VerumPreview />}
        {variant === 'bolsas-bajio' && <BolsasBajioPreview />}
        {variant === 'veo-flutter' && <VeoFlutterPreview />}
        {variant === 'pwa-veo' && <PwaVeoPreview />}
        {variant === 'feliz' && <FelizPreview />}

        <span className="pointer-events-none absolute bottom-1.5 right-2 rounded bg-slate-950/75 px-1.5 py-0.5 font-mono text-[9px] text-slate-400 border border-slate-800/80">
          vista simulada · datos de ejemplo
        </span>
      </div>
    </div>
  );
}

function ContainerPreview() {
  const steps = ['Cotización v2', 'Contrapropuesta', 'Pedido', 'Parcialidad 1/3'];
  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-cyan-500/15 p-1.5 text-cyan-300 border border-cyan-500/30">
            <ShieldCheck className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">Tenant A aislado (RLS)</p>
            <p className="text-[9px] text-slate-400">Postgres policy · solo sus datos</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-mono text-emerald-300 border border-emerald-500/30">
          <Lock className="h-2.5 w-2.5" /> CI SQL ✓
        </span>
      </div>

      {/* Animated workflow tracker */}
      <div className="grid grid-cols-4 gap-1.5">
        {steps.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0.45, y: 2 }}
            animate={{ opacity: [0.45, 1, 1, 0.55], borderColor: ['rgba(51,65,85,0.8)', 'rgba(34,211,238,0.8)', 'rgba(52,211,153,0.7)', 'rgba(51,65,85,0.8)'] }}
            transition={{ duration: 4.8, repeat: Infinity, delay: i * 1.1 }}
            className="rounded-lg border bg-slate-900/90 px-1.5 py-2 text-center"
          >
            <p className="text-[8.5px] font-medium text-slate-200 leading-tight">{s}</p>
          </motion.div>
        ))}
      </div>

      {/* Quote rows */}
      <div className="space-y-1.5">
        {[
          { doc: 'COT-204 · PDF v2', status: 'Aprobada', color: 'text-emerald-300 bg-emerald-500/10' },
          { doc: 'FAC-089 · Parcialidad', status: 'En cartera', color: 'text-cyan-300 bg-cyan-500/10' },
        ].map((row, idx) => (
          <motion.div
            key={row.doc}
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, delay: idx * 0.6 }}
            className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5"
          >
            <span className="flex items-center gap-1.5 text-[10px] text-slate-300">
              <FileText className="h-3 w-3 text-cyan-400" />
              {row.doc}
            </span>
            <span className={`rounded px-1.5 py-0.5 text-[9px] font-medium ${row.color}`}>
              {row.status}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function LiftCorePreview() {
  const bars = [38, 48, 44, 62, 70, 68, 84, 92];
  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-emerald-500/15 p-1.5 text-emerald-300 border border-emerald-500/30">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">Evolución de Alumno</p>
            <p className="text-[9px] text-slate-400">Rutina · Nutrición · Composición</p>
          </div>
        </div>
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] text-amber-300 border border-amber-500/30"
        >
          <Bell className="h-2.5 w-2.5" /> Revisión hoy
        </motion.div>
      </div>

      {/* Progress bars */}
      <div className="flex h-20 items-end gap-1.5 rounded-lg border border-slate-800/80 bg-slate-900/70 p-2.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-emerald-600/80 to-cyan-300/90"
            initial={{ height: '18%' }}
            animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.9}%`] }}
            transition={{ duration: 3.2, repeat: Infinity, repeatType: 'reverse', delay: i * 0.14 }}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1.5">
          <p className="text-[8px] text-slate-400">pytest</p>
          <p className="font-mono text-[10px] font-semibold text-emerald-300">381 tests</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1.5">
          <p className="text-[8px] text-slate-400">Cobertura</p>
          <p className="font-mono text-[10px] font-semibold text-cyan-300">97 %</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1.5">
          <p className="text-[8px] text-slate-400">Seguridad</p>
          <p className="font-mono text-[10px] font-semibold text-amber-300">OWASP</p>
        </div>
      </div>
    </div>
  );
}

function DashboardBIPreview() {
  const plans = [
    { name: 'Plan A', pct: 86, color: 'bg-emerald-400' },
    { name: 'Plan B', pct: 64, color: 'bg-amber-400' },
    { name: 'Plan C', pct: 92, color: 'bg-cyan-400' },
    { name: 'Plan D', pct: 74, color: 'bg-violet-400' },
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="grid grid-cols-4 gap-1.5">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            animate={{ borderColor: ['rgba(51,65,85,0.8)', 'rgba(251,191,36,0.75)', 'rgba(51,65,85,0.8)'] }}
            transition={{ duration: 3.6, repeat: Infinity, delay: i * 0.7 }}
            className="flex flex-col items-center rounded-lg border bg-slate-900/90 py-1.5"
          >
            <FileSpreadsheet className="h-3 w-3 text-emerald-400 mb-0.5" />
            <span className="text-[8.5px] font-mono text-slate-300">Sheet {i + 1}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[9px] font-mono text-amber-300">
        <motion.span
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          ↓ Apps Script JSON fetch paralelo ↓
        </motion.span>
      </div>

      <div className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
        {plans.map((p, i) => (
          <div key={p.name} className="flex items-center gap-2">
            <span className="w-10 text-[9px] text-slate-300">{p.name}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className={`h-full rounded-full ${p.color}`}
                initial={{ width: '25%' }}
                animate={{ width: [`${p.pct - 20}%`, `${p.pct}%`, `${p.pct - 6}%`] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.25 }}
              />
            </div>
            <span className="w-7 text-right font-mono text-[9px] text-slate-400">{p.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OperacionesPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-white">Sincronización Operativa</span>
        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[9px] text-amber-300 border border-amber-500/30">
          Apps Script
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Hojas', value: 'Auto' },
          { label: 'KPIs', value: 'En vivo' },
          { label: 'Reportes', value: 'Sin copia' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.4 }}
            className="rounded-lg border border-slate-800 bg-slate-900/90 p-2 text-center"
          >
            <p className="text-[8.5px] text-slate-400">{item.label}</p>
            <p className="text-[11px] font-semibold text-amber-300 mt-0.5">{item.value}</p>
          </motion.div>
        ))}
      </div>
      <div className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/75 p-2.5">
        {['Validación de avances semanales', 'Consolidado de cumplimiento KPI', 'Vista gerencial actualizada'].map(
          (task, i) => (
            <motion.div
              key={task}
              animate={{ opacity: [0.5, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 }}
              className="flex items-center gap-2 text-[9.5px] text-slate-300"
            >
              <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
              <span className="truncate">{task}</span>
            </motion.div>
          )
        )}
      </div>
    </div>
  );
}

function VerumPreview() {
  const layers = [
    { name: 'Verum.Web', desc: 'MVC · Filters · Middleware', color: 'border-violet-500/50 bg-violet-500/10 text-violet-200' },
    { name: 'Verum.Application', desc: 'Casos de uso financieros', color: 'border-blue-500/50 bg-blue-500/10 text-blue-200' },
    { name: 'Verum.Domain', desc: '20 entidades · Reglas puras', color: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200' },
    { name: 'Verum.Infrastructure', desc: 'Persistencia + Verum.Tests', color: 'border-amber-500/50 bg-amber-500/10 text-amber-200' },
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
          <Layers className="h-3.5 w-3.5 text-violet-400" /> Clean Architecture (.NET 9)
        </span>
        <span className="flex items-center gap-1 rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[9px] text-violet-300">
          <Wallet className="h-2.5 w-2.5" /> Personal + Negocio
        </span>
      </div>

      <div className="space-y-1.5">
        {layers.map((l, i) => (
          <motion.div
            key={l.name}
            animate={{ x: [0, i % 2 === 0 ? 4 : -4, 0], opacity: [0.82, 1, 0.82] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.45 }}
            className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 ${l.color}`}
          >
            <span className="font-mono text-[10px] font-semibold">{l.name}</span>
            <span className="text-[9px] opacity-85">{l.desc}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function BolsasBajioPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
          <ShoppingBag className="h-3.5 w-3.5 text-rose-400" /> Catálogo PWA
        </span>
        <div className="relative flex rounded-full border border-slate-700 bg-slate-900 p-0.5 text-[9px] font-medium">
          <motion.span
            animate={{ x: ['0%', '100%', '0%'] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-rose-500/80"
          />
          <span className="relative z-10 px-2 py-0.5 text-white">Menudeo</span>
          <span className="relative z-10 px-2 py-0.5 text-slate-200">Mayoreo</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['Bolsa artesanal', 'Mochila piel', 'Lote mayoreo'].map((item, i) => (
          <motion.div
            key={item}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.35 }}
            className="rounded-lg border border-slate-800 bg-slate-900/85 p-2"
          >
            <div className="mb-1.5 h-8 rounded-md bg-gradient-to-br from-rose-500/25 via-amber-500/15 to-slate-800 flex items-center justify-center">
              <Package className="h-3.5 w-3.5 text-rose-300" />
            </div>
            <p className="truncate text-[9px] font-medium text-slate-200">{item}</p>
            <p className="text-[8px] text-emerald-400 font-mono mt-0.5">Supabase DB</p>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1">
        {['catalog', 'cart', 'checkout', 'orders', 'admin', 'pos_access'].map((bp) => (
          <span
            key={bp}
            className="rounded border border-slate-800 bg-slate-900 px-1.5 py-0.5 font-mono text-[8.5px] text-slate-400"
          >
            /{bp}
          </span>
        ))}
      </div>
    </div>
  );
}

function VeoFlutterPreview() {
  return (
    <div className="flex h-full items-center justify-center gap-4">
      {/* Phone mockup */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.4, repeat: Infinity }}
        className="flex h-full max-h-[150px] w-[96px] flex-col justify-between rounded-2xl border-2 border-slate-700 bg-slate-900 p-2 shadow-lg"
      >
        <div className="mx-auto h-1 w-8 rounded-full bg-slate-700" />
        <div className="space-y-1.5 my-1">
          <div className="h-9 rounded-lg bg-gradient-to-r from-cyan-500/30 to-blue-500/30 flex items-center justify-center">
            <Smartphone className="h-4 w-4 text-cyan-300" />
          </div>
          <div className="h-2 w-full rounded bg-slate-700/80" />
          <div className="h-2 w-2/3 rounded bg-slate-800" />
        </div>
        <div className="rounded-md bg-blue-500/80 py-1 text-center text-[8px] font-semibold text-white">
          Checkout
        </div>
      </motion.div>

      <div className="space-y-2 max-w-[190px]">
        <p className="text-[11px] font-semibold text-white">Flutter + Flask API</p>
        {['Modelos Dart tipados', 'Gestión con Providers', 'Rastreo de pedido y envío'].map((t, i) => (
          <motion.div
            key={t}
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.5 }}
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/85 px-2 py-1 text-[9.5px] text-slate-300"
          >
            <Truck className="h-3 w-3 text-cyan-400 shrink-0" />
            <span>{t}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PwaVeoPreview() {
  const routes = [
    'auth',
    'catalog',
    'cart',
    'checkout',
    'orders',
    'product',
    'review',
    'sales',
    'stock',
    'customer',
    'dashboard',
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-white">Angular PWA ↔ Flask REST</span>
        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
          <Database className="h-2.5 w-2.5" /> TiDB / SQL
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {routes.slice(0, 9).map((r, i) => (
          <motion.div
            key={r}
            animate={{
              backgroundColor: [
                'rgba(15,23,42,0.9)',
                'rgba(59,130,246,0.22)',
                'rgba(15,23,42,0.9)',
              ],
            }}
            transition={{ duration: 3.6, repeat: Infinity, delay: i * 0.25 }}
            className="rounded-md border border-slate-800 px-2 py-1 text-center font-mono text-[8.5px] text-slate-300"
          >
            /{r}
          </motion.div>
        ))}
      </div>
      <p className="text-center font-mono text-[9px] text-slate-400">
        11 módulos de rutas en <span className="text-blue-300">back/routes/</span>
      </p>
    </div>
  );
}

function FelizPreview() {
  const stars = [
    { top: '18%', left: '14%', d: 0 },
    { top: '28%', left: '82%', d: 0.5 },
    { top: '65%', left: '22%', d: 1.1 },
    { top: '20%', left: '52%', d: 0.8 },
    { top: '58%', left: '78%', d: 0.2 },
    { top: '42%', left: '36%', d: 1.4 },
  ];
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center rounded-lg bg-gradient-to-b from-[#1e1238] via-[#2b194f] to-[#170f2e] overflow-hidden">
      {stars.map((s, i) => (
        <motion.span
          key={i}
          style={{ top: s.top, left: s.left }}
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.35, 0.8] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: s.d }}
          className="absolute h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_#fde68a]"
        />
      ))}

      {/* Floating lanterns */}
      {[18, 50, 80].map((left, i) => (
        <motion.div
          key={left}
          style={{ left: `${left}%` }}
          animate={{ y: [22, -32], opacity: [0, 0.85, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: i * 1.4 }}
          className="absolute bottom-2 h-4 w-3 rounded-sm bg-gradient-to-t from-amber-500 to-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.7)]"
        />
      ))}

      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="relative z-10 text-center px-4"
      >
        <Sparkles className="mx-auto mb-1.5 h-5 w-5 text-amber-300" />
        <p className="text-xs font-semibold text-amber-100">8 escenas interactivas</p>
        <p className="text-[9.5px] text-purple-200/80 mt-0.5">
          Canvas · Audio AAC · Micrófono · Mobile-first
        </p>
      </motion.div>
    </div>
  );
}
