import React from "react";

interface IllustrationProps {
  type: string;
}

export const Illustration: React.FC<IllustrationProps> = ({ type }) => {
  const containerStyle: React.CSSProperties = {
    width: "100%",
    height: "350px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "rgba(15, 23, 42, 0.4)",
    borderRadius: "16px",
    padding: "12px",
    marginBottom: "16px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    position: "relative",
    overflow: "hidden",
  };

  switch (type) {
    case "welcome":
      return (
        <div style={containerStyle}>
          {/* Subtle background glow */}
          <div style={{
            position: "absolute",
            width: "150px",
            height: "150px",
            background: "rgba(163, 230, 53, 0.15)",
            filter: "blur(60px)",
            borderRadius: "50%",
            zIndex: 0,
          }} />
          <svg width="200" height="180" viewBox="0 0 200 180" fill="none" style={{ zIndex: 1 }}>
            {/* Pickleball paddle */}
            <g transform="rotate(-15 100 90)">
              <rect x="85" y="110" width="10" height="40" rx="5" fill="#64748b" /> {/* Handle */}
              <path d="M75 110 H105 L108 100 H72 Z" fill="#475569" /> {/* Grip connector */}
              <rect x="60" y="40" width="60" height="65" rx="20" fill="#a3e635" /> {/* Paddle body */}
              <rect x="65" y="45" width="50" height="55" rx="15" fill="#1e293b" opacity="0.8" /> {/* Paddle face */}
              <circle cx="90" cy="72" r="12" fill="#a3e635" opacity="0.9" /> {/* Accent graphic */}
            </g>
            {/* Pickleball ball */}
            <circle cx="130" cy="110" r="22" fill="#facc15" />
            {/* Holes in the pickleball */}
            <circle cx="120" cy="100" r="3" fill="#1e293b" />
            <circle cx="132" cy="98" r="3" fill="#1e293b" />
            <circle cx="140" cy="106" r="3" fill="#1e293b" />
            <circle cx="124" cy="112" r="3" fill="#1e293b" />
            <circle cx="136" cy="116" r="3" fill="#1e293b" />
            <circle cx="114" cy="108" r="2.5" fill="#1e293b" opacity="0.5" />
            <circle cx="146" cy="114" r="2.5" fill="#1e293b" opacity="0.5" />
            {/* Action lines */}
            <path d="M160 100 C 170 100, 175 95, 180 90" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
            <path d="M155 120 C 168 122, 172 128, 178 132" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
          </svg>
        </div>
      );

    case "court": {
      return (
        <div style={containerStyle}>
          <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none">
            {/* Top Half Court */}
            <polygon points="60,20 140,20 160,100 40,100" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            
            {/* Bottom Half Court */}
            <polygon points="40,100 160,100 180,180 20,180" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />

            {/* Top Kitchen Line */}
            <line x1="47.5" y1="70" x2="152.5" y2="70" stroke="#ffffff" strokeWidth="2" />
            
            {/* Bottom Kitchen Line */}
            <line x1="32.5" y1="130" x2="167.5" y2="130" stroke="#ffffff" strokeWidth="2" />
            
            {/* Top Center Line */}
            <line x1="100" y1="20" x2="100" y2="70" stroke="#ffffff" strokeWidth="2" />
            
            {/* Bottom Center Line */}
            <line x1="100" y1="130" x2="100" y2="180" stroke="#ffffff" strokeWidth="2" />
            
            {/* Net */}
            <rect x="35" y="96" width="130" height="8" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1" />
            {/* Net mesh pattern */}
            <path d="M 35 98 L 165 98 M 35 100 L 165 100 M 35 102 L 165 102" stroke="#94a3b8" strokeWidth="0.5" />
            {/* Net posts */}
            <rect x="33" y="94" width="4" height="12" fill="#475569" rx="1" />
            <rect x="163" y="94" width="4" height="12" fill="#475569" rx="1" />
          </svg>
        </div>
      );
    }

    case "two_bounce": {
      return (
        <div style={containerStyle}>
          <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none">
            {/* Top Half Court */}
            <polygon points="60,20 140,20 160,100 40,100" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            {/* Bottom Half Court */}
            <polygon points="40,100 160,100 180,180 20,180" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            
            <line x1="47.5" y1="70" x2="152.5" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="32.5" y1="130" x2="167.5" y2="130" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="20" x2="100" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="130" x2="100" y2="180" stroke="#ffffff" strokeWidth="2" />
            
            {/* Net */}
            <rect x="35" y="96" width="130" height="8" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1" />
            <path d="M 35 98 L 165 98 M 35 100 L 165 100 M 35 102 L 165 102" stroke="#94a3b8" strokeWidth="0.5" />
            <rect x="33" y="94" width="4" height="12" fill="#475569" rx="1" />
            <rect x="163" y="94" width="4" height="12" fill="#475569" rx="1" />

            {/* Server */}
            <circle cx="150" cy="190" r="5" fill="#38bdf8" />
            {/* Receiver */}
            <circle cx="70" cy="10" r="5" fill="#e11d48" />

            {/* Serve path */}
            <path d="M 150 190 Q 140 100 75 45" stroke="#facc15" strokeWidth="2" strokeDasharray="4 4" fill="none" />
            <circle cx="75" cy="45" r="4" fill="#facc15" />
            <circle cx="75" cy="45" r="10" stroke="#facc15" strokeWidth="1.5" fill="none" opacity="0.8">
              <animate attributeName="r" values="4;12;4" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0;1" dur="1.5s" repeatCount="indefinite" />
            </circle>

            {/* Return path */}
            <path d="M 70 10 Q 50 80 60 155" stroke="#a3e635" strokeWidth="2" strokeDasharray="4 4" fill="none" />
            <circle cx="60" cy="155" r="4" fill="#a3e635" />
            <circle cx="60" cy="155" r="10" stroke="#a3e635" strokeWidth="1.5" fill="none" opacity="0.8">
              <animate attributeName="r" values="4;12;4" dur="1.5s" repeatCount="indefinite" begin="0.75s" />
              <animate attributeName="opacity" values="1;0;1" dur="1.5s" repeatCount="indefinite" begin="0.75s" />
            </circle>

            {/* Labels */}
            <rect x="50" y="25" width="50" height="12" rx="2" fill="#0f172a" opacity="0.8" />
            <text x="75" y="34" fill="#facc15" fontSize="7" fontWeight="bold" textAnchor="middle">เด้ง 1 (ฝั่งรับ)</text>
            
            <rect x="35" y="165" width="50" height="12" rx="2" fill="#0f172a" opacity="0.8" />
            <text x="60" y="174" fill="#a3e635" fontSize="7" fontWeight="bold" textAnchor="middle">เด้ง 2 (ฝั่งเสิร์ฟ)</text>
          </svg>
        </div>
      );
    }

    case "serving":
      return (
        <div style={containerStyle}>
          <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
            {/* Court side view to show underhand serve */}
            {/* Ground line */}
            <line x1="10" y1="140" x2="250" y2="140" stroke="#475569" strokeWidth="2" />
            
            {/* Net profile */}
            <line x1="130" y1="140" x2="130" y2="90" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="127" y="90" width="6" height="5" fill="#94a3b8" />
            <line x1="120" y1="90" x2="140" y2="90" stroke="#f8fafc" strokeWidth="2" />
            
            {/* Server Silhouette (stick style but clean) */}
            <g transform="translate(30, 60)">
              {/* Body */}
              <line x1="20" y1="40" x2="20" y2="70" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
              {/* Legs */}
              <line x1="20" y1="70" x2="10" y2="80" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
              <line x1="20" y1="70" x2="25" y2="80" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
              {/* Head */}
              <circle cx="20" cy="30" r="6" fill="#38bdf8" />
              {/* Arm serving (Underhand) */}
              {/* Arm goes down and forward */}
              <line x1="20" y1="48" x2="35" y2="65" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
              {/* Paddle */}
              <path d="M 32 62 L 42 70" stroke="#a3e635" strokeWidth="4" strokeLinecap="round" />
            </g>
            
            {/* Waist line indicator */}
            <line x1="10" y1="112" x2="90" y2="112" stroke="#e11d48" strokeWidth="1" strokeDasharray="3 3" />
            <text x="95" y="115" fill="#e11d48" fontSize="8">ระดับเอว (Waist Level)</text>
            
            {/* Ball path arc starting low, crossing net */}
            <path d="M 68 124 Q 110 50 170 120" stroke="#facc15" strokeWidth="2" fill="none" strokeDasharray="4 4" />
            <circle cx="68" cy="124" r="4.5" fill="#facc15" /> {/* Ball at contact */}
            <circle cx="170" cy="120" r="4.5" fill="#facc15" opacity="0.6" />
            
            {/* Arrows pointing upward */}
            <path d="M 50 135 Q 60 130 68 124" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
            <text x="25" y="155" fill="#94a3b8" fontSize="9">เสิร์ฟช้อนลูกขึ้น (Underhand)</text>
          </svg>
        </div>
      );

    case "kitchen": {
      return (
        <div style={containerStyle}>
          <style>
            {`
              .anim-step-1 { animation: k-step1 4s infinite; }
              .anim-step-2 { animation: k-step2 4s infinite; }
              .anim-step-3 { animation: k-step3 4s infinite; }
              
              @keyframes k-step1 {
                0%, 30% { opacity: 1; }
                35%, 100% { opacity: 0; }
              }
              @keyframes k-step2 {
                0%, 30% { opacity: 0; }
                35%, 60% { opacity: 1; }
                65%, 100% { opacity: 0; }
              }
              @keyframes k-step3 {
                0%, 60% { opacity: 0; }
                65%, 95% { opacity: 1; }
                100% { opacity: 0; }
              }
            `}
          </style>
          <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none">
            {/* Top Half Court */}
            <polygon points="60,20 140,20 160,100 40,100" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            {/* Bottom Half Court */}
            <polygon points="40,100 160,100 180,180 20,180" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            
            {/* Highlight Bottom Kitchen */}
            <polygon points="40,100 160,100 167.5,130 32.5,130" fill="#ef4444" opacity="0.35" />

            <line x1="47.5" y1="70" x2="152.5" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="32.5" y1="130" x2="167.5" y2="130" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="20" x2="100" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="130" x2="100" y2="180" stroke="#ffffff" strokeWidth="2" />
            
            {/* Net */}
            <rect x="35" y="96" width="130" height="8" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1" />
            <path d="M 35 98 L 165 98 M 35 100 L 165 100 M 35 102 L 165 102" stroke="#94a3b8" strokeWidth="0.5" />
            <rect x="33" y="94" width="4" height="12" fill="#475569" rx="1" />
            <rect x="163" y="94" width="4" height="12" fill="#475569" rx="1" />

            {/* Bad Player (Left, inside kitchen) */}
            <circle cx="70" cy="115" r="5" fill="#ef4444" />
            {/* Good Player (Right, behind kitchen) */}
            <circle cx="130" cy="150" r="5" fill="#22c55e" />

            {/* BAD ACTION ANIMATION */}
            {/* Frame 1: Ball flying in */}
            <g className="anim-step-1">
              <circle cx="70" cy="40" r="4" fill="#facc15" />
              <path d="M 70 40 Q 70 80 70 105" stroke="#facc15" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>
            {/* Frame 2: Hitting ball in air */}
            <g className="anim-step-2">
              <path d="M 70 115 L 70 105" stroke="#ef4444" strokeWidth="2" />
              <circle cx="70" cy="105" r="4" fill="#facc15" />
            </g>
            {/* Frame 3: Result X */}
            <g className="anim-step-3" style={{ transformOrigin: "70px 105px" }}>
              <path d="M 70 115 L 70 105" stroke="#ef4444" strokeWidth="2" opacity="0.5" />
              <path d="M 64 99 L 76 111 M 64 111 L 76 99" stroke="#ef4444" strokeWidth="3" />
            </g>
            <rect x="40" y="135" width="60" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x="70" y="144" fill="#fca5a5" fontSize="7" fontWeight="bold" textAnchor="middle">วอลเลย์ในครัว ❌</text>

            {/* GOOD ACTION ANIMATION */}
            {/* Frame 1: Ball bouncing */}
            <g className="anim-step-1">
              <circle cx="130" cy="120" r="4" fill="#facc15" />
              <path d="M 130 40 Q 130 80 130 120" stroke="#facc15" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>
            {/* Frame 2: Hitting after bounce */}
            <g className="anim-step-2">
              <path d="M 130 150 L 130 130" stroke="#22c55e" strokeWidth="2" />
              <circle cx="130" cy="130" r="4" fill="#facc15" />
              <path d="M 130 120 Q 130 125 130 130" stroke="#facc15" strokeWidth="1" strokeDasharray="2 2" fill="none" />
            </g>
            {/* Frame 3: Result Check */}
            <g className="anim-step-3" style={{ transformOrigin: "130px 130px" }}>
              <path d="M 130 150 L 130 130" stroke="#22c55e" strokeWidth="2" opacity="0.5" />
              <path d="M 125 128 L 129 134 L 136 124" stroke="#22c55e" strokeWidth="3" fill="none" />
            </g>
            <rect x="100" y="165" width="60" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x="130" y="174" fill="#bbf7d0" fontSize="7" fontWeight="bold" textAnchor="middle">เด้งแล้วตีได้ ✅</text>
          </svg>
        </div>
      );
    }

    case "scoring":
      return (
        <div style={containerStyle}>
          {/* Neon Scoreboard */}
          <div style={{
            position: "absolute",
            width: "120px",
            height: "120px",
            background: "rgba(34, 197, 94, 0.1)",
            filter: "blur(40px)",
            borderRadius: "50%",
            zIndex: 0,
          }} />
          <svg width="220" height="160" viewBox="0 0 220 160" fill="none" style={{ zIndex: 1 }}>
            {/* Scoreboard Frame */}
            <rect x="20" y="20" width="180" height="120" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="3" />
            
            {/* Header */}
            <text x="110" y="42" fill="#94a3b8" fontSize="10" fontWeight="bold" letterSpacing="1" textAnchor="middle">MATCH SCORE</text>
            
            {/* Left side: Server Score */}
            <rect x="35" y="55" width="65" height="60" rx="6" fill="#1e293b" stroke="#22c55e" strokeWidth="1.5" />
            <text x="67" y="98" fill="#22c55e" fontSize="36" fontWeight="bold" textAnchor="middle">10</text>
            <text x="67" y="128" fill="#22c55e" fontSize="8" textAnchor="middle" fontWeight="bold">SERVER</text>
            
            {/* Colon */}
            <circle cx="110" cy="75" r="3" fill="#cbd5e1" />
            <circle cx="110" cy="95" r="3" fill="#cbd5e1" />
            
            {/* Right side: Receiver Score */}
            <rect x="120" y="55" width="65" height="60" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <text x="152" y="98" fill="#94a3b8" fontSize="36" fontWeight="bold" textAnchor="middle">08</text>
            <text x="152" y="128" fill="#94a3b8" fontSize="8" textAnchor="middle">RECEIVER</text>
            
            {/* Serving indicator dot */}
            <circle cx="45" cy="65" r="4" fill="#facc15" />
          </svg>
        </div>
      );

    case "switching": {
      return (
        <div style={containerStyle}>
          <style>
            {`
              .sw-phase-1 { animation: sw-phase-1 10s infinite; }
              .sw-ball { animation: sw-ball 10s infinite linear; }
              .sw-serve-text { animation: sw-serve-text 10s infinite; }
              .sw-rally-text { animation: sw-rally-text 10s infinite; }
              .sw-score { animation: sw-score 10s infinite; }
              .sw-switch { animation: sw-switch 10s infinite; }
              
              @keyframes sw-phase-1 {
                0%, 67% { opacity: 1; }
                68%, 100% { opacity: 0; }
              }
              @keyframes sw-ball {
                0%, 10% { transform: translate(150px, 190px); opacity: 0; }
                11% { transform: translate(150px, 190px); opacity: 1; }
                18% { transform: translate(70px, 10px); }
                25% { transform: translate(50px, 190px); }
                32% { transform: translate(130px, 10px); }
                39% { transform: translate(150px, 190px); }
                46% { transform: translate(100px, 100px); opacity: 1; }
                48%, 100% { transform: translate(100px, 100px); opacity: 0; }
              }
              @keyframes sw-serve-text {
                0%, 18% { opacity: 1; }
                19%, 100% { opacity: 0; }
              }
              @keyframes sw-rally-text {
                0%, 18% { opacity: 0; }
                19%, 48% { opacity: 1; }
                49%, 100% { opacity: 0; }
              }
              @keyframes sw-score {
                0%, 48% { opacity: 0; transform: translateY(5px); }
                50%, 65% { opacity: 1; transform: translateY(0px); }
                67%, 100% { opacity: 0; }
              }
              @keyframes sw-switch {
                0%, 67% { opacity: 0; }
                69%, 98% { opacity: 1; }
                100% { opacity: 0; }
              }
            `}
          </style>
          <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none">
            {/* Top Half Court */}
            <polygon points="60,20 140,20 160,100 40,100" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            {/* Bottom Half Court */}
            <polygon points="40,100 160,100 180,180 20,180" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            
            <line x1="47.5" y1="70" x2="152.5" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="32.5" y1="130" x2="167.5" y2="130" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="20" x2="100" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="130" x2="100" y2="180" stroke="#ffffff" strokeWidth="2" />
            
            {/* Net */}
            <rect x="35" y="96" width="130" height="8" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1" />
            <path d="M 35 98 L 165 98 M 35 100 L 165 100 M 35 102 L 165 102" stroke="#94a3b8" strokeWidth="0.5" />
            <rect x="33" y="94" width="4" height="12" fill="#475569" rx="1" />
            <rect x="163" y="94" width="4" height="12" fill="#475569" rx="1" />

            {/* Receivers (Top) */}
            <circle cx="70" cy="10" r="5" fill="#e11d48" />
            <circle cx="130" cy="10" r="5" fill="#e11d48" opacity="0.6" />
            <rect x="45" y="15" width="50" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x="70" y="24" fill="#fca5a5" fontSize="7" textAnchor="middle">ฝ่ายรับ (ยืนที่เดิม)</text>

            {/* Server Bodies during serve/rally/score */}
            <g className="sw-phase-1">
              <circle cx="150" cy="190" r="5" fill="#38bdf8" />
              <circle cx="50" cy="190" r="5" fill="#38bdf8" opacity="0.2" />
            </g>

            {/* Serve Text & Path */}
            <g className="sw-serve-text">
              <path d="M 150 190 L 70 10" stroke="#facc15" strokeWidth="1.5" strokeDasharray="3 3" fill="none" opacity="0.7" />
              <rect x="125" y="160" width="50" height="12" rx="2" fill="#0f172a" opacity="0.75" />
              <text x="150" y="169" fill="#bae6fd" fontSize="7" textAnchor="middle">เริ่มเสิร์ฟขวา</text>
            </g>

            {/* Ball Animation */}
            <circle className="sw-ball" cx="0" cy="0" r="4" fill="#facc15" />

            {/* Rally Text */}
            <g className="sw-rally-text">
              <rect x="70" y="94" width="60" height="12" rx="2" fill="#0f172a" opacity="0.8" />
              <text x="100" y="103" fill="#facc15" fontSize="7" textAnchor="middle" fontWeight="bold">ตีโต้กัน...</text>
            </g>

            {/* Score Text */}
            <g className="sw-score">
              <rect x="130" y="140" width="40" height="16" rx="8" fill="#a3e635" />
              <text x="150" y="151" fill="#0f172a" fontSize="10" fontWeight="bold" textAnchor="middle">+1 แต้ม</text>
            </g>

            {/* Switch Phase */}
            <g className="sw-switch">
              <circle cx="50" cy="190" r="5" fill="#38bdf8" />
              <circle cx="150" cy="190" r="5" fill="#38bdf8" opacity="0.2" />
              
              <path d="M 140 190 Q 100 170 60 190" stroke="#facc15" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />

              <rect x="20" y="160" width="60" height="12" rx="2" fill="#0f172a" opacity="0.75" />
              <text x="50" y="169" fill="#a3e635" fontSize="7" textAnchor="middle" fontWeight="bold">ได้แต้ม สลับไปซ้าย</text>
            </g>
          </svg>
        </div>
      );
    }

    case "doubles": {
      return (
        <div style={containerStyle}>
          <style>
            {`
              .dbl-step-1 { animation: dbl-step1 4.5s infinite; }
              .dbl-step-2 { animation: dbl-step2 4.5s infinite; }
              .dbl-step-3 { animation: dbl-step3 4.5s infinite; }
              
              @keyframes dbl-step1 {
                0%, 30% { opacity: 1; }
                33%, 100% { opacity: 0; }
              }
              @keyframes dbl-step2 {
                0%, 30% { opacity: 0; }
                33%, 63% { opacity: 1; }
                66%, 100% { opacity: 0; }
              }
              @keyframes dbl-step3 {
                0%, 63% { opacity: 0; }
                66%, 96% { opacity: 1; }
                100% { opacity: 0; }
              }
            `}
          </style>
          <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none">
            {/* Top Half Court */}
            <polygon points="60,20 140,20 160,100 40,100" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            {/* Bottom Half Court */}
            <polygon points="40,100 160,100 180,180 20,180" fill="#4273b8" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            
            <line x1="47.5" y1="70" x2="152.5" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="32.5" y1="130" x2="167.5" y2="130" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="20" x2="100" y2="70" stroke="#ffffff" strokeWidth="2" />
            <line x1="100" y1="130" x2="100" y2="180" stroke="#ffffff" strokeWidth="2" />
            
            {/* Net */}
            <rect x="35" y="96" width="130" height="8" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1" />
            <path d="M 35 98 L 165 98 M 35 100 L 165 100 M 35 102 L 165 102" stroke="#94a3b8" strokeWidth="0.5" />
            <rect x="33" y="94" width="4" height="12" fill="#475569" rx="1" />
            <rect x="163" y="94" width="4" height="12" fill="#475569" rx="1" />

            {/* Receivers (Top) */}
            <circle cx="70" cy="10" r="5" fill="#e11d48" />
            <circle cx="130" cy="10" r="5" fill="#e11d48" />
            <rect x="45" y="20" width="50" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x="70" y="29" fill="#fca5a5" fontSize="7" textAnchor="middle">ฝ่ายรับ</text>

            {/* Server Bodies (Always visible) */}
            <circle cx="150" cy="190" r="5" fill="#38bdf8" />
            <rect x="125" y="165" width="50" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x="150" y="174" fill="#bae6fd" fontSize="7" textAnchor="middle">ผู้เสิร์ฟ 1</text>
            
            <circle cx="50" cy="190" r="5" fill="#0ea5e9" />
            <rect x="25" y="165" width="50" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x="50" y="174" fill="#bae6fd" fontSize="7" textAnchor="middle">ผู้เสิร์ฟ 2</text>

            {/* Frame 1: Server 1 Serves */}
            <g className="dbl-step-1">
              <circle cx="150" cy="190" r="15" fill="#facc15" opacity="0.2" />
              <path d="M 150 190 Q 140 100 70 10" stroke="#facc15" strokeWidth="1" strokeDasharray="2 2" fill="none" />
              
              <rect x="120" y="145" width="60" height="14" rx="4" fill="#1e293b" stroke="#facc15" strokeWidth="1" />
              <text x="150" y="154" fill="#facc15" fontSize="7" textAnchor="middle" fontWeight="bold">เสิร์ฟคนที่ 1</text>
            </g>

            {/* Frame 2: Server 1 loses rally */}
            <g className="dbl-step-2">
              <circle cx="150" cy="190" r="15" fill="#ef4444" opacity="0.2" />
              <path d="M 142 182 L 158 198 M 142 198 L 158 182" stroke="#ef4444" strokeWidth="3" />
              
              <rect x="120" y="145" width="60" height="14" rx="4" fill="#1e293b" stroke="#ef4444" strokeWidth="1" />
              <text x="150" y="154" fill="#fca5a5" fontSize="7" textAnchor="middle" fontWeight="bold">ตีเสีย (หมดสิทธิ์)</text>
            </g>

            {/* Frame 3: Serve passes to Server 2 */}
            <g className="dbl-step-3">
              <path d="M 130 190 Q 100 170 70 190" stroke="#a3e635" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
              
              <circle cx="50" cy="190" r="15" fill="#a3e635" opacity="0.2" />
              <path d="M 50 190 Q 60 100 130 10" stroke="#a3e635" strokeWidth="1" strokeDasharray="2 2" fill="none" />
              
              <rect x="20" y="145" width="60" height="14" rx="4" fill="#1e293b" stroke="#a3e635" strokeWidth="1" />
              <text x="50" y="154" fill="#a3e635" fontSize="7" textAnchor="middle" fontWeight="bold">เปลี่ยนให้คนที่ 2</text>
            </g>
          </svg>
        </div>
      );
    }

    case "quiz":
      return (
        <div style={containerStyle}>
          {/* Trophy/Quiz Icon */}
          <div style={{
            position: "absolute",
            width: "120px",
            height: "120px",
            background: "rgba(250, 204, 21, 0.1)",
            filter: "blur(40px)",
            borderRadius: "50%",
            zIndex: 0,
          }} />
          <svg width="200" height="160" viewBox="0 0 200 160" fill="none" style={{ zIndex: 1 }}>
            {/* Trophy */}
            <path d="M 70 40 H 130 V 90 C 130 105, 115 115, 100 115 C 85 115, 70 105, 70 90 Z" fill="#facc15" />
            <path d="M 92 115 H 108 V 135 H 92 Z" fill="#eab308" />
            <path d="M 60 135 H 140 V 145 H 60 Z" fill="#64748b" />
            {/* Trophy Handles */}
            <path d="M 70 50 H 55 C 50 50, 50 75, 55 75 H 70" stroke="#facc15" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 130 50 H 145 C 150 50, 150 75, 145 75 H 130" stroke="#facc15" strokeWidth="4" strokeLinecap="round" fill="none" />
            
            {/* Question marks orbiting */}
            <text x="45" y="45" fill="#facc15" fontSize="24" fontWeight="bold" transform="rotate(-15 45 45)">?</text>
            <text x="155" y="55" fill="#a3e635" fontSize="24" fontWeight="bold" transform="rotate(15 155 55)">?</text>
            <text x="100" y="70" fill="#1e293b" fontSize="18" fontWeight="bold" textAnchor="middle">Q</text>
          </svg>
        </div>
      );

    case "ready":
      return (
        <div style={containerStyle}>
          {/* Celebratory scene */}
          <div style={{
            position: "absolute",
            width: "150px",
            height: "150px",
            background: "rgba(163, 230, 53, 0.2)",
            filter: "blur(50px)",
            borderRadius: "50%",
            zIndex: 0,
          }} />
          <svg width="220" height="160" viewBox="0 0 220 160" fill="none" style={{ zIndex: 1 }}>
            {/* Crossed Paddles */}
            <g transform="translate(60, 40) rotate(-25)">
              <rect x="25" y="50" width="6" height="25" rx="3" fill="#cbd5e1" />
              <rect x="10" y="10" width="36" height="42" rx="12" fill="#a3e635" />
              <rect x="13" y="13" width="30" height="36" rx="9" fill="#0f172a" />
            </g>
            <g transform="translate(100, 40) rotate(25)">
              <rect x="25" y="50" width="6" height="25" rx="3" fill="#cbd5e1" />
              <rect x="10" y="10" width="36" height="42" rx="12" fill="#38bdf8" />
              <rect x="13" y="13" width="30" height="36" rx="9" fill="#0f172a" />
            </g>
            {/* Golden ball */}
            <circle cx="110" cy="55" r="14" fill="#facc15" />
            <circle cx="105" cy="50" r="2.5" fill="#1e293b" />
            <circle cx="115" cy="48" r="2.5" fill="#1e293b" />
            <circle cx="115" cy="60" r="2.5" fill="#1e293b" />
            <circle cx="106" cy="62" r="2" fill="#1e293b" />
            
            {/* Sparkles/Confetti */}
            <circle cx="40" cy="30" r="2" fill="#facc15" />
            <circle cx="180" cy="40" r="3" fill="#38bdf8" />
            <circle cx="170" cy="120" r="2" fill="#a3e635" />
            <circle cx="50" cy="110" r="3" fill="#ec4899" />
            
            <path d="M 30 70 L 40 70" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
            <path d="M 35 65 L 35 75" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
            <path d="M 190 80 L 198 80" stroke="#a3e635" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    default:
      return null;
  }
};
