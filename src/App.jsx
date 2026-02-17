import { useMemo, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { Camera, History, Layers, Maximize, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const deskMessy =
  'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80';
const deskClean =
  'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80';
const workshop =
  'https://images.unsplash.com/photo-1537090461915-e7d1639d4fd4?auto=format&fit=crop&w=1800&q=80';

function LandingPage() {
  const [slider, setSlider] = useState(52);

  return (
    <main className="min-h-screen bg-void px-6 py-10 lg:px-16">
      <section className="mx-auto max-w-6xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-slate">Chronos // Physical Version Control</p>
        <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-[0.08em] md:text-6xl">Reality Has an Undo Button.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-slate">
          The world's first Physical Version Control (PVC) system. Track, revert, and restore physical objects in 3D space.
        </p>

        <motion.div
          className="group mt-8 inline-flex"
          whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 220, damping: 12 }}
        >
          <Link
            to="/app"
            className="rounded-md border border-cyan/50 bg-cyan/10 px-8 py-3 font-semibold uppercase tracking-[0.2em] text-cyan transition-all hover:shadow-glow hover:animate-glitch"
          >
            Initialize Chronos
          </Link>
        </motion.div>

        <div className="glass relative mt-12 overflow-hidden rounded-2xl p-4 md:p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative h-80 overflow-hidden rounded-xl">
              <img src={deskMessy} alt="Current head desk state" className="h-full w-full object-cover" />
              <span className="absolute left-3 top-3 rounded bg-void/70 px-2 py-1 font-mono text-xs text-amber">Current Head</span>
            </div>
            <div className="relative h-80 overflow-hidden rounded-xl">
              <img src={deskClean} alt="Committed desk state" className="h-full w-full object-cover" />
              <span className="absolute right-3 top-3 rounded bg-void/70 px-2 py-1 font-mono text-xs text-cyan">Commit: 09:00 AM</span>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-4 hidden overflow-hidden rounded-xl md:block">
            <img src={deskClean} alt="ghost" className="h-full w-full object-cover opacity-70" style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }} />
            <div className="absolute bottom-4 left-4 rounded bg-cyan/20 px-2 py-1 font-mono text-xs text-cyan">Ghost Overlay</div>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={slider}
            onChange={(e) => setSlider(Number(e.target.value))}
            className="mt-6 w-full accent-cyan"
            aria-label="Ghost overlay slider"
          />
        </div>
      </section>

      <section className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-4">
        <BentoCard title="LiDAR Mapping" icon={<Camera className="h-5 w-5 text-cyan" />} description="Sub-millimeter mesh reconstruction with persistent spatial anchors." className="md:col-span-2" />
        <BentoCard title="Diff Checker" icon={<Layers className="h-5 w-5 text-amber" />} description="Instant deltas on moved, removed, and introduced objects." className="md:col-span-2" />
        <BentoCard title="Time Scrubbing" icon={<History className="h-5 w-5 text-cyan" />} description="Navigate commit dots and restore physical state with confidence." className="md:col-span-4" />
      </section>
    </main>
  );
}

function BentoCard({ title, icon, description, className = '' }) {
  return (
    <motion.article whileHover={{ y: -4 }} className={`glass rounded-xl p-5 text-left ${className}`}>
      <div className="mb-3 inline-flex rounded-md border border-slate/30 bg-void/50 p-2">{icon}</div>
      <h3 className="font-semibold uppercase tracking-[0.08em]">{title}</h3>
      <p className="mt-2 text-sm text-slate">{description}</p>
    </motion.article>
  );
}

function AppInterface() {
  const [ghostMode, setGhostMode] = useState(false);
  const [diffOn, setDiffOn] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showRestored, setShowRestored] = useState(false);
  const scrubber = useMemo(() => (ghostMode ? '32%' : '74%'), [ghostMode]);

  return (
    <main className="relative h-screen w-full overflow-hidden bg-void">
      <img src={workshop} alt="Workspace feed" className={`h-full w-full object-cover transition-all duration-500 ${ghostMode ? 'grayscale contrast-125' : ''}`} />
      <div className="point-cloud absolute inset-0" />
      {ghostMode && <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan/0 via-cyan/20 to-cyan/0 animate-scanline" />}

      <div className="absolute left-5 top-5 glass rounded-md px-3 py-2 font-mono text-xs [transform:perspective(800px)_rotateX(4deg)]">
        <span className="mr-2 inline-block h-2 w-2 animate-blink rounded-full bg-red-500" />REC • [00:14:23] • 1.2GB
      </div>
      <div className="absolute right-5 top-5 glass rounded-md px-3 py-2 font-mono text-xs text-cyan [transform:perspective(800px)_rotateX(4deg)]">
        LIDAR: ACTIVE | ACCURACY: ±2mm
      </div>

      {diffOn && <div className="absolute left-[18%] top-[45%] h-24 w-24 rounded border-2 border-amber" />}

      <motion.div layout className="glass absolute bottom-6 left-1/2 w-[92%] max-w-5xl -translate-x-1/2 rounded-2xl p-4">
        <div className="relative h-20 overflow-hidden rounded-lg bg-void/80">
          <div className="waveform absolute inset-x-0 bottom-0 h-full" />
          <motion.div className="absolute top-0 h-full w-0.5 bg-cyan shadow-glow" animate={{ left: scrubber }} />
          <div className="absolute inset-x-0 bottom-1 flex justify-between px-3 font-mono text-[10px] uppercase text-slate">
            <span>08:30</span>
            <span>09:00</span>
            <span>09:30</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button className="rounded-md border border-cyan/40 bg-cyan/15 px-5 py-2 font-semibold uppercase tracking-[0.12em] text-cyan transition hover:shadow-glow hover:animate-glitch">
            Commit
          </button>
          <button
            onClick={() => setDiffOn((d) => !d)}
            className={`rounded-md border px-4 py-2 font-mono text-xs uppercase ${diffOn ? 'border-amber text-amber' : 'border-slate/40 text-slate'}`}
          >
            Diff: {diffOn ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => setGhostMode((g) => !g)} className="rounded-md border border-cyan/30 px-4 py-2 font-mono text-xs text-cyan">
            {ghostMode ? 'Live Mode' : 'Ghost Mode'}
          </button>
          <Link to="/" className="ml-auto rounded-md border border-slate/30 px-3 py-2 text-xs text-slate">Back</Link>
        </div>
      </motion.div>

      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="glass absolute right-4 top-20 w-72 rounded-xl p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold uppercase tracking-[0.08em]">Inspector</h3>
              <button onClick={() => setSidebarOpen(false)} className="text-slate"><Maximize className="h-4 w-4" /></button>
            </div>
            <div className="space-y-2 font-mono text-xs">
              <p>Object ID: <span className="text-cyan">Gear_Small_04</span></p>
              <p>Last Position: <span className="text-slate">X: 45, Y: 12, Z: 02</span></p>
              <p>Status: <span className="text-amber">DISPLACED</span></p>
            </div>
            <button
              onClick={() => setShowRestored(true)}
              className="mt-4 inline-flex items-center gap-2 rounded border border-cyan/40 px-3 py-2 font-mono text-xs text-cyan"
            >
              <RotateCcw className="h-4 w-4" /> Restore
            </button>
            {showRestored && (
              <>
                <div className="mt-3 h-1 w-full bg-gradient-to-r from-amber to-cyan" />
                <p className="mt-2 font-mono text-[11px] text-cyan">&gt; STATE RESTORED SUCCESSFULLY</p>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>

      {!sidebarOpen && (
        <button onClick={() => setSidebarOpen(true)} className="glass absolute right-4 top-20 rounded-md p-2 text-cyan">
          <Layers className="h-4 w-4" />
        </button>
      )}
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<AppInterface />} />
    </Routes>
  );
}
