import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, AlertCircle, ArrowDownRight, ArrowRight, ArrowUpRight, Bell,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Clock3, CloudUpload,
  Database, Eye, FileVideo2, Filter, Gauge, Grid2X2, HardDrive, LayoutDashboard,
  LockKeyhole, Menu, MoreHorizontal, Play, Radio, RefreshCw, Search, Settings,
  Shield, ShieldAlert, ShieldCheck, SlidersHorizontal, Sparkles, Users, Video,
  X, Zap,
} from "lucide-react";

const NAVIGATION = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "video", label: "Video analysis", icon: Video, tag: "Preview" },
  { id: "detections", label: "Detection review", icon: ScanIcon },
  { id: "incidents", label: "Incident log", icon: ShieldAlert },
];
const SECONDARY_NAV = [{ id: "settings", label: "Settings", icon: Settings }];

function ScanIcon(props) {
  return <Activity {...props} />;
}

const DEMO_INCIDENTS = [
  { id: "SH-0248", title: "Unusual proximity pattern", location: "North entrance · Camera 03", time: "18:42:16", status: "Needs review", level: "Review", confidence: "—" },
  { id: "SH-0247", title: "Extended loitering pattern", location: "Parking area · Camera 07", time: "18:21:04", status: "Reviewed", level: "Info", confidence: "—" },
  { id: "SH-0246", title: "Repeated route overlap", location: "Main corridor · Camera 02", time: "17:56:39", status: "Needs review", level: "Review", confidence: "—" },
  { id: "SH-0245", title: "Crowd-density threshold", location: "West lobby · Camera 01", time: "17:32:11", status: "Closed", level: "Info", confidence: "—" },
];

const DEMO_DETECTIONS = [
  { id: "DET-081", title: "Person track sample", detail: "Camera 03 · 00:18 clip", label: "Awaiting review", color: "violet" },
  { id: "DET-080", title: "Motion-region sample", detail: "Camera 07 · 00:12 clip", label: "Reviewed", color: "green" },
  { id: "DET-079", title: "Multiple-object sample", detail: "Camera 02 · 00:26 clip", label: "Awaiting review", color: "violet" },
];

const ACTIVITY_BARS = [
  { day: "Mon", height: 36 }, { day: "Tue", height: 56 }, { day: "Wed", height: 43 },
  { day: "Thu", height: 73 }, { day: "Fri", height: 52 }, { day: "Sat", height: 86 },
  { day: "Sun", height: 64 },
];

function cx(...values) {
  return values.filter(Boolean).join(" ");
}

function StatusDot({ status = "neutral" }) {
  const styles = {
    online: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.6)]",
    offline: "bg-rose-400",
    checking: "bg-amber-300",
    neutral: "bg-slate-500",
  };
  return <span className={cx("inline-block h-2 w-2 rounded-full", styles[status])} />;
}

function SectionEyebrow({ children }) {
  return <div className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-violet-300">{children}</div>;
}

function PanelHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="display-font text-lg font-semibold text-white">{title}</h2>
        {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function DemoFlag() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/[.07] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-amber-200">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-300" /> Demo data
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, accent = "violet", trend }) {
  const accentClasses = {
    violet: "bg-violet-400/10 text-violet-200 ring-violet-300/15",
    cyan: "bg-cyan-400/10 text-cyan-200 ring-cyan-300/15",
    amber: "bg-amber-400/10 text-amber-200 ring-amber-300/15",
    green: "bg-emerald-400/10 text-emerald-200 ring-emerald-300/15",
  };
  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className={cx("grid h-10 w-10 place-items-center rounded-xl ring-1", accentClasses[accent])}>
          <Icon size={18} />
        </div>
        {trend && <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">{trend}</span>}
      </div>
      <div className="mt-5">
        <div className="text-2xl font-semibold tracking-tight text-white">{value}</div>
        <div className="mt-1 text-sm font-medium text-slate-300">{title}</div>
        <div className="mt-1 text-[11px] text-slate-500">{description}</div>
      </div>
    </div>
  );
}

function ActivityChart() {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <PanelHeading title="Activity overview" subtitle="Illustrative weekly activity distribution" action={<DemoFlag />} />
      <div className="flex h-44 items-end justify-between gap-3 border-b border-l border-slate-700/60 px-2 pb-2 pt-4">
        {ACTIVITY_BARS.map((bar, index) => (
          <div key={bar.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div className="flex h-full w-full items-end justify-center">
              <div
                className={cx("w-full max-w-9 rounded-t-lg bg-gradient-to-t from-violet-700/80 to-violet-300/90 shadow-[0_0_18px_rgba(139,92,246,.14)]", index === 5 && "from-cyan-700/80 to-cyan-300/90")}
                style={{ height: bar.height + "%" }}
              />
            </div>
            <span className="text-[10px] text-slate-500">{bar.day}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-sm bg-violet-400" /> Illustrative events</span>
        <span>Not connected to live footage</span>
      </div>
    </div>
  );
}

function StatusPanel({ apiStatus, databaseStatus, lastChecked, onCheck }) {
  const isOnline = apiStatus === "online";
  const isChecking = apiStatus === "checking";
  const isUnconfigured = apiStatus === "unconfigured";
  return (
    <div className="glass-panel rounded-2xl p-5">
      <PanelHeading title="System health" subtitle="Connection to the current FastAPI service" action={<button onClick={onCheck} className="rounded-lg border border-slate-700/80 p-2 text-slate-400 transition hover:border-violet-400/40 hover:text-white" title="Refresh API status"><RefreshCw size={14} className={isChecking ? "animate-spin" : ""} /></button>} />
      <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-700/60 bg-slate-950/35 p-4">
        <div className="flex items-center gap-3">
          <div className={cx("relative grid h-10 w-10 place-items-center rounded-xl", isOnline ? "bg-emerald-400/10 text-emerald-300" : "bg-slate-800 text-slate-400")}>
            {isChecking && <span className="pulse-ring absolute inset-0 rounded-xl border border-amber-300/50" />}
            <Radio size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              API {isOnline ? "Connected" : isChecking ? "Checking…" : isUnconfigured ? "Not configured" : "Unavailable"}
              <StatusDot status={isOnline ? "online" : isChecking ? "checking" : isUnconfigured ? "neutral" : "offline"} />
            </div>
            <div className="mt-1 text-[11px] text-slate-500">GET /health/live</div>
          </div>
        </div>
        <span className={cx("rounded-full px-2 py-1 text-[10px] font-bold uppercase", isOnline ? "bg-emerald-400/10 text-emerald-300" : "bg-slate-700/70 text-slate-400")}>
          {isOnline ? "Online" : isChecking ? "Pending" : isUnconfigured ? "Not configured" : "Offline"}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500">
        <span>Database readiness</span><span className={databaseStatus === "connected" ? "text-emerald-300" : databaseStatus === "unavailable" ? "text-amber-200" : ""}>{databaseStatus === "connected" ? "Connected" : databaseStatus === "unavailable" ? "Unavailable" : databaseStatus === "unconfigured" ? "Not configured" : databaseStatus === "checking" ? "Checking…" : "Unknown"}</span>
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
        <span>Last checked</span><span>{lastChecked || "Not checked yet"}</span>
      </div>
      <p className="mt-4 rounded-lg border border-violet-300/10 bg-violet-400/[.04] p-3 text-[11px] leading-5 text-slate-400">
        {isUnconfigured ? "No API endpoint is configured for this static web app. Demo screens remain available; no live incident or video data is connected." : databaseStatus === "unavailable" ? "The API process is responding, but PostgreSQL is unavailable. Database-backed features are not ready; YOLO inference can run separately when a model is configured." : "API liveness and database readiness are checked separately. Video inference also requires a compatible model file on the API host."}
      </p>
    </div>
  );
}

function IncidentTable({ incidents = DEMO_INCIDENTS, compact = false }) {
  return (
    <div className="overflow-x-auto soft-scrollbar">
      <table className="w-full min-w-[650px] text-left">
        <thead>
          <tr className="border-b border-slate-700/60 text-[10px] uppercase tracking-[.12em] text-slate-500">
            <th className="pb-3 pr-4 font-semibold">Reference</th>
            <th className="pb-3 pr-4 font-semibold">Event</th>
            <th className="pb-3 pr-4 font-semibold">Source</th>
            <th className="pb-3 pr-4 font-semibold">Time</th>
            <th className="pb-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {incidents.slice(0, compact ? 3 : incidents.length).map((item) => (
            <tr key={item.id} className="border-b border-slate-800/80 last:border-0">
              <td className="py-4 pr-4 font-mono text-xs text-violet-200">{item.id}</td>
              <td className="py-4 pr-4"><div className="text-xs font-semibold text-slate-200">{item.title}</div><div className="mt-1 text-[10px] text-slate-500">{item.level} priority · sample record</div></td>
              <td className="py-4 pr-4 text-xs text-slate-400">{item.location}</td>
              <td className="py-4 pr-4 font-mono text-xs text-slate-400">{item.time}</td>
              <td className="py-4">
                <span className={cx("whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold", item.status === "Needs review" ? "bg-amber-300/10 text-amber-200" : item.status === "Reviewed" ? "bg-emerald-300/10 text-emerald-200" : "bg-slate-700/70 text-slate-300")}>{item.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OverviewPage({ apiStatus, databaseStatus, lastChecked, onCheck, onNavigate }) {
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-violet-300/15 bg-gradient-to-br from-[#21183d] via-[#151a32] to-[#0f1b2b] p-6 sm:p-8">
        <div className="grid-glow absolute inset-0 opacity-50" />
        <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-[27%] h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <SectionEyebrow>Safety intelligence · Monitoring console</SectionEyebrow>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-violet-200/20 bg-violet-200/[.07] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.13em] text-violet-100">Early development</span>
            <span className="rounded-full border border-slate-500/30 bg-slate-950/20 px-2.5 py-1 text-[10px] font-semibold text-slate-300">Human review first</span>
          </div>
          <h1 className="display-font text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">Situational awareness,<br /><span className="bg-gradient-to-r from-violet-300 to-cyan-200 bg-clip-text text-transparent">with context.</span></h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">A unified workspace concept for reviewing video events, understanding detection context, and keeping people in control of safety decisions.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => onNavigate("incidents")} className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-xs font-bold text-white shadow-glow transition hover:bg-violet-400">Open incident log <ArrowRight size={14} /></button>
            <button onClick={() => onNavigate("video")} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/[.08]"><Play size={13} /> Explore video workflow</button>
          </div>
        </div>
        <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-[10px] font-semibold uppercase tracking-[.12em] text-slate-400 sm:absolute sm:bottom-8 sm:right-8 sm:mt-0 sm:border-0 sm:pt-0">
          <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-emerald-300" /> Privacy-aware design</span>
          <span className="hidden h-3 w-px bg-white/15 sm:block" />
          <span className="flex items-center gap-2"><Users size={14} className="text-violet-300" /> Human oversight</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="display-font text-lg font-semibold text-white">Workspace snapshot</h2><p className="mt-1 text-xs text-slate-500">Illustrative values for the dashboard preview—not live system metrics.</p></div>
        <DemoFlag />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Clips in workspace" value="18" description="Sample dashboard value" icon={FileVideo2} accent="violet" />
        <StatCard title="Events to review" value="04" description="Illustrative review queue" icon={AlertCircle} accent="amber" />
        <StatCard title="Reviewed events" value="12" description="Sample reviewed records" icon={CheckCircle2} accent="green" />
        <StatCard title="Detection service" value="—" description="Not integrated yet" icon={Gauge} accent="cyan" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <ActivityChart />
        <StatusPanel apiStatus={apiStatus} databaseStatus={databaseStatus} lastChecked={lastChecked} onCheck={onCheck} />
      </div>

      <div className="glass-panel rounded-2xl p-5">
        <PanelHeading title="Recent review activity" subtitle="Example incident records for UI preview" action={<button onClick={() => onNavigate("incidents")} className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200">View incident log <ArrowRight size={13} /></button>} />
        <DemoFlag />
        <div className="mt-4"><IncidentTable compact /></div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <InfoTile icon={Video} title="Video intake" text="Upload and validation interface preview." onClick={() => onNavigate("video")} />
        <InfoTile icon={Activity} title="Detection review" text="A workspace for reviewing future model output." onClick={() => onNavigate("detections")} />
        <InfoTile icon={LockKeyhole} title="Human oversight" text="Keep review, context and accountability central." onClick={() => onNavigate("settings")} />
      </div>
    </div>
  );
}

function InfoTile({ icon: Icon, title, text, onClick }) {
  return (
    <button onClick={onClick} className="glass-panel group flex items-start gap-3 rounded-2xl p-4 text-left transition hover:border-violet-300/30 hover:bg-violet-400/[.035]">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-400/10 text-violet-200"><Icon size={18} /></div>
      <div className="min-w-0 flex-1"><div className="text-sm font-semibold text-slate-200">{title}</div><p className="mt-1 text-xs leading-5 text-slate-500">{text}</p></div>
      <ArrowUpRight size={15} className="mt-1 text-slate-600 transition group-hover:text-violet-200" />
    </button>
  );
}

function PageHeader({ eyebrow, title, description, right }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><SectionEyebrow>{eyebrow}</SectionEyebrow><h1 className="display-font text-2xl font-bold text-white sm:text-3xl">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{description}</p></div>
      {right}
    </div>
  );
}

function VideoPage({ selectedFile, setSelectedFile, showToast, apiBase }) {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!selectedFile) { setPreviewUrl(""); return; }
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  const chooseFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) { showToast("Please choose a valid video file."); return; }
    if (file.size > 25 * 1024 * 1024) { showToast("Video exceeds the 25 MB analysis limit."); return; }
    setResult(null); setError(""); setSelectedFile(file);
  };

  const analyze = async () => {
    if (!selectedFile || busy) return;
    setBusy(true); setError(""); setResult(null);
    try {
      const body = new FormData();
      body.append("file", selectedFile);
      const response = await fetch(`${apiBase}/api/detections/analyze`, { method: "POST", body });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.detail || "Video analysis failed.");
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not reach the analysis service.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader eyebrow="Workspace / Video intake" title="Video analysis" description="Upload a short clip for sampled YOLO person detection. Outputs are for human review only." right={<span className="rounded-full border border-cyan-300/20 bg-cyan-300/[.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-cyan-200">YOLO preview</span>} />
      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <div className="glass-panel rounded-2xl p-5">
          <PanelHeading title="Upload a video" subtitle="MP4, MOV, AVI, or WebM · maximum 25 MB" />
          <input ref={inputRef} type="file" accept="video/mp4,video/quicktime,video/x-msvideo,video/webm" className="hidden" onChange={(event) => chooseFile(event.target.files?.[0])} />
          {!selectedFile ? (
            <button onClick={() => inputRef.current?.click()} className="grid min-h-64 w-full place-items-center rounded-2xl border border-dashed border-violet-300/30 bg-violet-400/[.035] p-6 text-center transition hover:border-violet-200/60 hover:bg-violet-400/[.07]">
              <div><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-400/10 text-violet-200"><CloudUpload size={26} /></div><div className="mt-4 text-sm font-semibold text-white">Choose a video file</div><div className="mt-2 text-xs text-slate-500">Your selected clip is sent to the configured SHADOW API only when you start analysis.</div></div>
            </button>
          ) : (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl border border-slate-700 bg-black"><video src={previewUrl} controls className="max-h-[360px] w-full bg-black" /></div>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/70 bg-slate-950/40 p-3">
                <div className="flex min-w-0 items-center gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-400/10 text-violet-200"><FileVideo2 size={17} /></div><div className="min-w-0"><div className="truncate text-xs font-semibold text-slate-200">{selectedFile.name}</div><div className="mt-1 text-[10px] text-slate-500">{(selectedFile.size / (1024 * 1024)).toFixed(1)} MB</div></div></div>
                <button onClick={() => { setSelectedFile(null); setResult(null); setError(""); if (inputRef.current) inputRef.current.value = ""; }} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white" title="Remove selected file"><X size={16} /></button>
              </div>
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button disabled={!selectedFile || busy} onClick={analyze} className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"><Sparkles size={14} /> {busy ? "Analyzing…" : "Start analysis"}</button>
            <button onClick={() => inputRef.current?.click()} className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:border-violet-300/40 hover:text-white">Choose another file</button>
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl border border-rose-300/20 bg-rose-400/[.06] p-3 text-xs text-rose-200">{error}</p>}
          {result && <div className="mt-5 rounded-xl border border-emerald-300/20 bg-emerald-300/[.04] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-emerald-100"><span>Analysis complete</span><span>{result.frames_with_people} frames with detections / {result.frames_sampled} sampled</span></div>
            <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">{result.detections.length ? result.detections.map((frame) => <div key={frame.time_seconds} className="rounded-lg bg-slate-950/50 p-3"><div className="mb-2 text-[10px] font-semibold text-slate-300">At {frame.time_seconds}s</div>{frame.detections.map((detection, index) => <div key={index} className="text-[10px] text-slate-400">Person · {(detection.confidence * 100).toFixed(1)}% · box ({detection.box.x}, {detection.box.y}, {detection.box.width}×{detection.box.height})</div>)}</div>) : <p className="text-xs text-slate-400">No person detections in sampled frames.</p>}</div>
            <p className="mt-3 text-[10px] leading-4 text-slate-500">{result.notice}</p>
          </div>}
          <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-slate-500"><LockKeyhole size={13} className="mt-0.5 shrink-0 text-emerald-300" /> Video is processed in memory-backed temporary storage and deleted after the request. Only upload footage you are authorized to analyse.</p>
        </div>
        <div className="space-y-4">
          <div className="glass-panel rounded-2xl p-5">
            <PanelHeading title="Analysis pipeline" subtitle="CPU inference · one frame per second · capped at 120 sampled frames" />
            {["Bounded video upload", "Frame sampling", "YOLO person detection", "Human review"].map((step, index) => <div key={step} className="flex items-center gap-3 border-b border-slate-800/80 py-3 last:border-0"><div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-800 text-[10px] font-bold text-slate-400">{String(index + 1).padStart(2, "0")}</div><span className="flex-1 text-xs text-slate-300">{step}</span><span className="rounded-full bg-emerald-300/10 px-2 py-1 text-[9px] font-semibold text-emerald-200">{index === 2 ? "ONNX" : "Ready"}</span></div>)}
          </div>
          <div className="rounded-2xl border border-amber-300/15 bg-amber-300/[.045] p-4"><div className="flex items-center gap-2 text-xs font-semibold text-amber-100"><AlertCircle size={15} /> Model setup required</div><p className="mt-2 text-[11px] leading-5 text-slate-400">Configure SHADOW_YOLO_MODEL_PATH with a compatible YOLO ONNX file on the API host. SHADOW does not bundle or fetch model weights. This feature detects people only; it does not label intent, danger, or incidents.</p></div>
        </div>
      </div>
    </div>
  );
}

function DetectionsPage() {
  return (
    <div className="space-y-5">
      <PageHeader eyebrow="Workspace / Review queue" title="Detection review" description="A preview of how computer-vision events could be organised for human review." right={<DemoFlag />} />
      <div className="grid gap-3 md:grid-cols-3">
        <StatCard title="Pending review" value="02" description="Illustrative queue count" icon={Clock3} accent="amber" />
        <StatCard title="Reviewed today" value="08" description="Illustrative review count" icon={CheckCircle2} accent="green" />
        <StatCard title="Model status" value="Not ready" description="Detection pipeline not integrated" icon={Activity} accent="cyan" />
      </div>
      <div className="glass-panel rounded-2xl p-5">
        <PanelHeading title="Detection samples" subtitle="Synthetic examples · not generated by a model" />
        <div className="space-y-3">
          {DEMO_DETECTIONS.map((detection) => (
            <div key={detection.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-700/60 bg-slate-950/25 p-4">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-400/10 text-violet-200"><Eye size={18} /></div>
              <div className="min-w-0 flex-1"><div className="text-xs font-semibold text-slate-200">{detection.title}</div><div className="mt-1 text-[10px] text-slate-500">{detection.id} · {detection.detail}</div></div>
              <span className={cx("rounded-full px-2.5 py-1 text-[10px] font-semibold", detection.color === "green" ? "bg-emerald-300/10 text-emerald-200" : "bg-violet-300/10 text-violet-200")}>{detection.label}</span>
              <span className="text-[10px] text-slate-600">Demo</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-slate-500">These rows are placeholder content for layout review. No live detections are available yet.</p>
      </div>
    </div>
  );
}

function IncidentsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const filtered = useMemo(() => DEMO_INCIDENTS.filter((item) => {
    const matchesText = [item.id, item.title, item.location].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === "All" || item.status === status;
    return matchesText && matchesStatus;
  }), [query, status]);

  return (
    <div className="space-y-5">
      <PageHeader eyebrow="Workspace / Records" title="Incident log" description="Search and filter illustrative incident records. Live incident creation and storage are not connected yet." right={<DemoFlag />} />
      <div className="glass-panel rounded-2xl p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search incidents…" className="w-full rounded-xl border border-slate-700 bg-slate-950/50 py-2.5 pl-9 pr-3 text-xs text-slate-200 outline-none placeholder:text-slate-600 focus:border-violet-400/50" /></div>
          <div className="flex items-center gap-2"><Filter size={14} className="text-slate-500" /><select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-slate-700 bg-slate-950/50 px-3 py-2.5 text-xs text-slate-300 outline-none focus:border-violet-400/50"><option>All</option><option>Needs review</option><option>Reviewed</option><option>Closed</option></select></div>
        </div>
        <IncidentTable incidents={filtered} />
        {filtered.length === 0 && <p className="py-8 text-center text-xs text-slate-500">No sample records match those filters.</p>}
        <div className="mt-4 border-t border-slate-800 pt-3 text-[10px] text-slate-500">Showing {filtered.length} of {DEMO_INCIDENTS.length} sample records.</div>
      </div>
    </div>
  );
}

function SettingsPage({ apiStatus, databaseStatus, lastChecked, onCheck }) {
  const apiBase = import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? "Not configured" : "Same-origin / Vite proxy");
  return (
    <div className="space-y-5">
      <PageHeader eyebrow="Workspace / Configuration" title="Settings" description="Development configuration and platform information for this dashboard preview." />
      <div className="grid gap-4 lg:grid-cols-2">
        <StatusPanel apiStatus={apiStatus} databaseStatus={databaseStatus} lastChecked={lastChecked} onCheck={onCheck} />
        <div className="glass-panel rounded-2xl p-5">
          <PanelHeading title="API configuration" subtitle="Current frontend connection target" />
          <div className="rounded-xl border border-slate-700/60 bg-slate-950/40 p-4"><div className="text-[10px] font-bold uppercase tracking-[.13em] text-slate-500">VITE_API_BASE_URL</div><div className="mt-2 break-all font-mono text-xs text-cyan-200">{apiBase}</div></div>
          <p className="mt-3 text-[11px] leading-5 text-slate-500">{import.meta.env.PROD && !import.meta.env.VITE_API_BASE_URL ? "This GitHub Pages build is a static demo. Set VITE_API_BASE_URL to a deployed API URL and configure FastAPI CORS before connecting live data." : "For local development, Vite proxies /health and /api to the FastAPI server at 127.0.0.1:8000. Configure the API URL and production CORS policy before connecting a separately hosted frontend."}</p>
        </div>
        <div className="glass-panel rounded-2xl p-5 lg:col-span-2">
          <PanelHeading title="Privacy and responsible use" subtitle="Guiding principles for the SHADOW project" />
          <div className="grid gap-3 md:grid-cols-3">
            <Principle icon={Users} title="Human oversight" text="Automated outputs should support review, never make final safety decisions." />
            <Principle icon={LockKeyhole} title="Data protection" text="Footage and incident records need access controls and retention limits." />
            <Principle icon={ShieldCheck} title="Explainability" text="Reviewers should see context and uncertainty, not just a risk label." />
          </div>
        </div>
      </div>
    </div>
  );
}

function Principle({ icon: Icon, title, text }) {
  return <div className="rounded-xl border border-slate-700/60 bg-slate-950/25 p-4"><Icon size={18} className="text-violet-300" /><div className="mt-3 text-xs font-semibold text-slate-200">{title}</div><p className="mt-2 text-[11px] leading-5 text-slate-500">{text}</p></div>;
}

function Sidebar({ activePage, setActivePage, mobileOpen, closeMobile }) {
  const renderLink = (item) => {
    const Icon = item.icon;
    return (
      <button key={item.id} onClick={() => { setActivePage(item.id); closeMobile(); }} className={cx("nav-item flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-xs font-semibold text-slate-400 hover:bg-white/[.035] hover:text-white", activePage === item.id && "active")}>
        <Icon size={16} className={activePage === item.id ? "text-violet-200" : "text-slate-500"} />
        <span className="flex-1">{item.label}</span>
        {item.tag && <span className="rounded-md bg-violet-300/10 px-1.5 py-0.5 text-[9px] font-bold text-violet-200">{item.tag}</span>}
      </button>
    );
  };

  return (
    <>
      {mobileOpen && <button aria-label="Close navigation" onClick={closeMobile} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />}
      <aside className={cx("fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r border-slate-800/90 bg-[#0b0e18] px-4 py-5 transition-transform lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700 shadow-glow"><Shield size={22} className="text-white" /></div>
          <div><div className="display-font text-lg font-bold tracking-[.13em] text-white">SHADOW</div><div className="text-[9px] font-semibold uppercase tracking-[.17em] text-slate-500">Safety intelligence</div></div>
          <button onClick={closeMobile} className="ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-800 lg:hidden"><X size={17} /></button>
        </div>
        <div className="mx-2 mb-5 mt-7 rounded-xl border border-violet-300/10 bg-violet-400/[.045] p-3"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.12em] text-violet-200"><Sparkles size={12} /> Workspace preview</div><p className="mt-1.5 text-[10px] leading-4 text-slate-500">Human-led review console · v0.1</p></div>
        <div className="px-3 pb-2 text-[9px] font-bold uppercase tracking-[.18em] text-slate-600">Workspace</div>
        <nav className="space-y-1">{NAVIGATION.map(renderLink)}</nav>
        <div className="mt-8 px-3 pb-2 text-[9px] font-bold uppercase tracking-[.18em] text-slate-600">Preferences</div>
        <nav className="space-y-1">{SECONDARY_NAV.map(renderLink)}</nav>
        <div className="mt-auto rounded-xl border border-slate-800 bg-slate-900/55 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300"><ShieldCheck size={15} className="text-emerald-300" /> Safety-first design</div>
          <p className="mt-2 text-[10px] leading-4 text-slate-500">AI outputs are review signals, not proof of intent.</p>
        </div>
        <div className="px-2 pt-4 text-[9px] text-slate-600">SHADOW · EARLY DEVELOPMENT</div>
      </aside>
    </>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [apiStatus, setApiStatus] = useState("checking");
  const [databaseStatus, setDatabaseStatus] = useState("checking");
  const [lastChecked, setLastChecked] = useState("");
  const [toast, setToast] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const toastTimer = useRef(null);
  const apiBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

  const checkBackend = useCallback(async () => {
    if (!apiBase && import.meta.env.PROD) {
      setApiStatus("unconfigured");
      setDatabaseStatus("unconfigured");
      setLastChecked("Not configured");
      return;
    }
    setApiStatus("checking");
    setDatabaseStatus("checking");
    try {
      const response = await fetch(`${apiBase}/health/live`, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("API liveness check failed");
      const data = await response.json();
      if (data.status !== "healthy") throw new Error("Unexpected liveness response");
      setApiStatus("online");
      try {
        const readiness = await fetch(`${apiBase}/health`, { headers: { Accept: "application/json" } });
        const readinessData = await readiness.json();
        setDatabaseStatus(readiness.ok && readinessData.database === "connected" ? "connected" : "unavailable");
      } catch {
        setDatabaseStatus("unavailable");
      }
    } catch {
      setApiStatus("offline");
      setDatabaseStatus("unknown");
    } finally {
      setLastChecked(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }
  }, [apiBase]);

  useEffect(() => { checkBackend(); }, [checkBackend]);
  useEffect(() => () => { if (toastTimer.current) window.clearTimeout(toastTimer.current); }, []);

  const showToast = (message) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 4200);
  };

  const pageTitles = {
    overview: "Overview",
    video: "Video analysis",
    detections: "Detection review",
    incidents: "Incident log",
    settings: "Settings",
  };

  const renderPage = () => {
    switch (activePage) {
      case "video": return <VideoPage selectedFile={selectedFile} setSelectedFile={setSelectedFile} showToast={showToast} apiBase={apiBase} />;
      case "detections": return <DetectionsPage />;
      case "incidents": return <IncidentsPage />;
      case "settings": return <SettingsPage apiStatus={apiStatus} databaseStatus={databaseStatus} lastChecked={lastChecked} onCheck={checkBackend} />;
      default: return <OverviewPage apiStatus={apiStatus} databaseStatus={databaseStatus} lastChecked={lastChecked} onCheck={checkBackend} onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090b13] text-slate-100">
      <Sidebar activePage={activePage} setActivePage={setActivePage} mobileOpen={mobileOpen} closeMobile={() => setMobileOpen(false)} />
      <div className="min-h-screen lg:pl-[258px]">
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090b13]/90 backdrop-blur-xl">
          <div className="flex h-[72px] items-center justify-between gap-3 px-4 sm:px-7">
            <div className="flex min-w-0 items-center gap-3">
              <button onClick={() => setMobileOpen(true)} className="rounded-lg border border-slate-700 p-2 text-slate-300 lg:hidden"><Menu size={17} /></button>
              <div className="min-w-0"><div className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-600">Workspace <span className="px-1 text-slate-700">/</span> <span className="text-slate-400">{pageTitles[activePage]}</span></div><div className="mt-1 truncate text-sm font-semibold text-slate-200">{pageTitles[activePage]}</div></div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-2 sm:flex"><StatusDot status={apiStatus === "online" ? "online" : apiStatus === "checking" ? "checking" : "offline"} /><span className="text-[10px] font-semibold text-slate-400">API {apiStatus === "online" ? "online" : apiStatus === "checking" ? "checking" : apiStatus === "unconfigured" ? "not configured" : "offline"}</span></div>
              <button onClick={() => showToast("No notifications are connected in this preview.")} className="relative rounded-xl border border-slate-700/80 p-2.5 text-slate-400 transition hover:text-white"><Bell size={16} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-400" /></button>
              <div className="hidden h-8 w-px bg-slate-800 sm:block" />
              <div className="flex items-center gap-2"><div className="grid h-8 w-8 place-items-center rounded-full border border-violet-300/20 bg-violet-400/10 text-[11px] font-bold text-violet-100">OP</div><div className="hidden sm:block"><div className="text-[11px] font-semibold text-slate-200">Operator</div><div className="text-[9px] text-slate-500">Preview account</div></div><ChevronDown size={13} className="hidden text-slate-600 sm:block" /></div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8">
          {renderPage()}
          <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-800/70 py-5 text-[10px] text-slate-600 sm:flex-row"><span>© {new Date().getFullYear()} SHADOW · Intelligent Threat Pattern Detection System</span><span className="flex items-center gap-2"><ShieldCheck size={12} className="text-emerald-400" /> Human oversight · Responsible AI · Privacy-aware</span></footer>
        </main>
      </div>
      {toast && <div role="status" className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-start gap-3 rounded-xl border border-violet-300/20 bg-[#17172a] px-4 py-3 text-xs text-slate-200 shadow-2xl"><AlertCircle size={16} className="mt-0.5 shrink-0 text-violet-300" /><span>{toast}</span><button onClick={() => setToast("")} className="ml-1 text-slate-500 hover:text-white"><X size={14} /></button></div>}
    </div>
  );
}
