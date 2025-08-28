import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Droplets,
  History as HistoryIcon,
  Sparkles,
  User,
  Bluetooth,
  PlayCircle,
  StopCircle,
  ScanLine,
  Gauge,
  Camera,
  Settings,
  Bell,
  Sun,
  Moon,
  BarChart2,
  UploadCloud,
  Info,
  Users,
  Gift,
  Coins,
  MessageSquarePlus
} from "lucide-react";

// ---------------------------------------------
// INSKIN App UI Prototype v0.3
// Reflects hardware dual-path (BLE vs Camera AI)
// Adds Rewards & Community full tabs
// ---------------------------------------------

const TABS = [
  { key: "home", label: "홈", icon: Activity },
  { key: "measure", label: "측정", icon: Droplets },
  { key: "history", label: "기록", icon: HistoryIcon },
  { key: "insights", label: "인사이트", icon: Sparkles },
  { key: "rewards", label: "리워드", icon: Gift },
  { key: "community", label: "커뮤니티", icon: Users },
  { key: "profile", label: "마이", icon: User },
];

const metricsSeed = [
  { key: "hydration", name: "수분", unit: "%", value: 48 },
  { key: "sebum", name: "피지", unit: "au", value: 62 },
  { key: "elasticity", name: "탄력", unit: "au", value: 71 },
  { key: "melanin", name: "멜라닌", unit: "au", value: 39 },
  { key: "pore", name: "모공", unit: "μm", value: 55 },
  { key: "wrinkle", name: "주름", unit: "au", value: 44 },
];

function clsx(...args){
  return args.filter(Boolean).join(" ");
}

function Ring({ value, size = 88, stroke = 10 }){
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const dash = (pct/100) * c;
  return (
    <svg width={size} height={size} className="overflow-visible">
      <circle cx={size/2} cy={size/2} r={r} strokeWidth={stroke} stroke="#eee" fill="none" />
      <motion.circle
        cx={size/2}
        cy={size/2}
        r={r}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c-dash}`}
        stroke="currentColor"
        className="text-sky-500"
        fill="none"
        initial={{ strokeDasharray: `0 ${c}` }}
        animate={{ strokeDasharray: `${dash} ${c-dash}` }}
        transition={{ duration: 0.8 }}
      />
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="font-semibold text-gray-900">
        {value}
      </text>
    </svg>
  );
}

function Card({ title, subtitle, right, children }){
  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-sm p-4 border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          {title && <div className="text-gray-900 font-semibold">{title}</div>}
          {subtitle && <div className="text-gray-500 text-sm mt-0.5">{subtitle}</div>}
        </div>
        {right}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Header({ onToggleMode, cameraMode }){
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xl font-semibold tracking-tight">INSKIN</span>
        <span className="text-xs text-gray-500">beta</span>
      </div>
      <button
        onClick={onToggleMode}
        className={
          "flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border " +
          (cameraMode ? "text-purple-700 border-purple-200 bg-purple-50" : "text-emerald-700 border-emerald-200 bg-emerald-50")
        }
      >
        {cameraMode ? <Camera className="w-4 h-4"/> : <Bluetooth className="w-4 h-4"/>}
        {cameraMode ? "카메라 AI" : "전용 기기"}
      </button>
    </div>
  );
}

function HomeScreen({ metrics }){
  const overall = useMemo(()=>{
    const vals = metrics.map(m=>m.value);
    return Math.round(vals.reduce((a,b)=>a+b,0)/vals.length);
  },[metrics]);
  return (
    <div className="space-y-4">
      <Card title="오늘의 스킨 스코어" subtitle="복합 지표">
        <div className="flex items-center gap-4">
          <div className="shrink-0"><Ring value={overall} size={114} /></div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            {metrics.slice(0,4).map(m=> (
              <div key={m.key} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                <span className="text-sm text-gray-700">{m.name}</span>
                <span className="font-semibold text-gray-900">{m.value}{m.unit}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function MeasureScreen({ cameraMode }){
  return (
    <div className="space-y-4">
      {!cameraMode ? (
        <Card title="전용 기기 측정" subtitle="BLE 연결 후 측정">
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 rounded-xl bg-sky-600 text-white flex items-center gap-2"><PlayCircle className="w-4 h-4"/>측정 시작</button>
            <button className="px-3 py-2 rounded-xl border flex items-center gap-2"><Settings className="w-4 h-4"/>설정</button>
          </div>
        </Card>
      ) : (
        <Card title="카메라 AI 분석" subtitle="촬영 후 분석">
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 rounded-xl bg-purple-600 text-white flex items-center gap-2"><Camera className="w-4 h-4"/>촬영</button>
            <button className="px-3 py-2 rounded-xl border flex items-center gap-2"><ScanLine className="w-4 h-4"/>AI 분석</button>
          </div>
        </Card>
      )}
    </div>
  );
}

function HistoryScreen(){
  return <div className="text-sm text-gray-500">(기록/그래프)</div>;
}

function InsightsScreen(){
  return (
    <div className="space-y-4">
      <Card title="피부 인사이트" subtitle="AI & 데이터 기반">
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>수분 부족 → 세안 직후 토너/앰플 레이어링</li>
          <li>피지 높음 → 저녁엔 BHA 국소케어 권장</li>
          <li>모공 중간 수준 → 진정 클렌징 필요</li>
        </ul>
      </Card>
    </div>
  );
}

function RewardsScreen(){
  return (
    <div className="space-y-4">
      <Card title="포인트" subtitle="측정/리뷰 리워드">
        <div className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-3">
          <div className="flex items-center gap-2"><Coins className="w-5 h-5"/><span className="font-semibold">2,350 P</span></div>
          <button className="px-3 py-1.5 rounded-lg bg-gray-900 text-white text-sm">교환하기</button>
        </div>
      </Card>
      <Card title="미션" subtitle="적립하고 혜택 받기">
        <div className="space-y-2">
          {[{t:"오늘 측정 완료",p:"+30P"},{t:"피부 리포트 공유",p:"+50P"},{t:"제품 리뷰 작성",p:"+80P"}].map((m,i)=>(
            <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
              <div className="text-sm">{m.t}</div>
              <div className="text-sm text-gray-600">{m.p}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CommunityScreen(){
  return (
    <div className="space-y-4">
      <Card title="커뮤니티 피드" subtitle="사용자 후기/질문">
        <div className="space-y-3">
          {[{u:"스킨러버", c:"모공 스코어 10점 개선! 루틴 공유"},{u:"더마러", c:"BHA 사용 주기 질문 있습니다."}].map((p,i)=>(
            <div key={i} className="bg-gray-50 rounded-xl p-3">
              <div className="text-sm font-medium">{p.u}</div>
              <div className="text-sm text-gray-700 mt-1">{p.c}</div>
              <div className="mt-2 flex gap-2">
                <button className="px-2 py-1 rounded-lg border text-xs">좋아요</button>
                <button className="px-2 py-1 rounded-lg border text-xs flex items-center gap-1"><MessageSquarePlus className="w-3 h-3"/>댓글</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ProfileScreen(){
  return <div className="text-sm text-gray-500">(프로필/설정)</div>;
}

export default function App(){
  const [tab,setTab] = useState("home");
  const [cameraMode,setCameraMode] = useState(false);

  return (
    <div className="min-h-[100svh] bg-gradient-to-b from-white via-sky-50 to-emerald-50 text-gray-900">
      <div className="max-w-md mx-auto px-4 py-6">
        <Header cameraMode={cameraMode} onToggleMode={()=>setCameraMode(v=>!v)} />

        <div className="mt-5">
          <AnimatePresence mode="wait">
            {tab==="home" && <motion.div key="home" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><HomeScreen metrics={metricsSeed}/></motion.div>}
            {tab==="measure" && <motion.div key="measure"><MeasureScreen cameraMode={cameraMode}/></motion.div>}
            {tab==="history" && <motion.div key="history"><HistoryScreen/></motion.div>}
            {tab==="insights" && <motion.div key="insights"><InsightsScreen/></motion.div>}
            {tab==="rewards" && <motion.div key="rewards"><RewardsScreen/></motion.div>}
            {tab==="community" && <motion.div key="community"><CommunityScreen/></motion.div>}
            {tab==="profile" && <motion.div key="profile"><ProfileScreen/></motion.div>}
          </AnimatePresence>
        </div>

        <nav className="fixed bottom-4 left-0 right-0">
          <div className="max-w-md mx-auto px-4">
            <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg border border-gray-100 px-1 py-1.5 grid grid-cols-7 gap-1">
              {TABS.map(({key,label,icon:Icon})=>(
                <button key={key} onClick={()=>setTab(key)} className={clsx("flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition", tab===key?"bg-gray-900 text-white":"text-gray-700 hover:bg-gray-50")}> 
                  <Icon className="w-5 h-5"/>
                  <span className="text-[10px]">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}