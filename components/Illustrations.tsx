import React from "react";

interface IllustrationProps {
  type: string;
}

export const Illustration: React.FC<IllustrationProps> = ({ type }) => {
  const containerStyle: React.CSSProperties = {
    width: "100%",
    height: "220px",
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

    case "court":
      return (
        <div style={containerStyle}>
          <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
            {/* 3D Isometric Court view */}
            <g transform="translate(10, 0)">
              {/* Outer boundary / Out area */}
              <polygon points="120,20 240,80 120,160 0,80" fill="#1e293b" stroke="#334155" strokeWidth="2" />
              {/* Court green area */}
              <polygon points="120,28 226,80 120,152 14,80" fill="#0f766e" stroke="#fff" strokeWidth="1.5" />
              {/* Kitchen Zone (Non-volley zone) */}
              <polygon points="120,62 173,88 120,114 67,88" fill="#e11d48" opacity="0.35" />
              <polygon points="120,62 173,88 120,114 67,88" fill="none" stroke="#fff" strokeWidth="1.5" />
              
              {/* Net */}
              <line x1="67" y1="88" x2="173" y2="88" stroke="#f8fafc" strokeWidth="3" />
              <line x1="67" y1="88" x2="67" y2="105" stroke="#f8fafc" strokeWidth="2" />
              <line x1="173" y1="88" x2="173" y2="105" stroke="#f8fafc" strokeWidth="2" />
              {/* Center line (Service line dividing left/right) */}
              <line x1="120" y1="28" x2="120" y2="62" stroke="#fff" strokeWidth="1.5" />
              <line x1="120" y1="114" x2="120" y2="152" stroke="#fff" strokeWidth="1.5" />
              
              {/* Text labels */}
              <text x="120" y="86" fill="#fecdd3" fontSize="10" fontWeight="bold" textAnchor="middle" transform="rotate(10 120 86)">Kitchen</text>
              <text x="65" y="45" fill="#94a3b8" fontSize="9">Baseline</text>
              <text x="150" y="145" fill="#94a3b8" fontSize="9">Baseline</text>
            </g>
          </svg>
        </div>
      );

    case "two_bounce":
      return (
        <div style={containerStyle}>
          <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
            {/* Court Base */}
            <g transform="translate(10, 10)">
              <polygon points="120,15 230,70 120,145 10,70" fill="#0f766e" stroke="#fff" strokeWidth="1" />
              <polygon points="120,50 175,77 120,105 65,77" fill="#134e4a" stroke="#fff" strokeWidth="1" /> {/* Kitchen */}
              <line x1="65" y1="77" x2="175" y2="77" stroke="#fff" strokeWidth="2.5" /> {/* Net */}
              
              {/* Bounce path of the ball */}
              {/* Serve from right (bottom right baseline) to left receiver (top left) */}
              {/* Serve start point: 180, 120 */}
              {/* Bounce 1: 85, 45 (receiver side) */}
              {/* Return hit path from 85, 45 to bottom right bounce 2: 150, 105 (server side) */}
              
              {/* Arc 1: Serve */}
              <path d="M 180 120 Q 120 30 85 45" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" fill="none" />
              <circle cx="85" cy="45" r="5" fill="#facc15" />
              <circle cx="85" cy="45" r="9" stroke="#facc15" strokeWidth="1" fill="none" opacity="0.6" />
              <text x="75" y="32" fill="#facc15" fontSize="9" fontWeight="bold">เด้งครั้งที่ 1 (ฝั่งรับ)</text>
              
              {/* Arc 2: Return */}
              <path d="M 85 45 Q 115 85 150 105" stroke="#a3e635" strokeWidth="2" strokeDasharray="3 3" fill="none" />
              <circle cx="150" cy="105" r="5" fill="#a3e635" />
              <circle cx="150" cy="105" r="9" stroke="#a3e635" strokeWidth="1" fill="none" opacity="0.6" />
              <text x="145" y="125" fill="#a3e635" fontSize="9" fontWeight="bold">เด้งครั้งที่ 2 (ฝั่งเสิร์ฟ)</text>
              
              {/* Players */}
              <circle cx="180" cy="120" r="4" fill="#38bdf8" /> {/* Server */}
              <circle cx="60" cy="35" r="4" fill="#e11d48" /> {/* Receiver */}
            </g>
          </svg>
        </div>
      );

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

    case "kitchen":
      return (
        <div style={containerStyle}>
          <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
            {/* Zoom in on Net & Kitchen Area */}
            {/* Left Court (Kitchen) | Net | Right Court (Kitchen) */}
            <rect x="10" y="50" width="240" height="100" fill="#0f766e" />
            
            {/* Kitchen Zone limits (7 ft from net) */}
            {/* Let's say net is in the center x=130 */}
            {/* Kitchen left is 80-130, Kitchen right is 130-180 */}
            <rect x="75" y="50" width="110" height="100" fill="#e11d48" opacity="0.25" />
            <line x1="75" y1="50" x2="75" y2="150" stroke="#fff" strokeWidth="2" />
            <line x1="185" y1="50" x2="185" y2="150" stroke="#fff" strokeWidth="2" />
            
            {/* Net */}
            <line x1="130" y1="42" x2="130" y2="158" stroke="#cbd5e1" strokeWidth="3" />
            
            {/* Volley Action (Bad) */}
            {/* Player standing on the line x=185, hitting ball in the air */}
            <circle cx="185" cy="80" r="5" fill="#ef4444" />
            <line x1="185" y1="80" x2="175" y2="70" stroke="#ef4444" strokeWidth="2" /> {/* Arm */}
            <circle cx="165" cy="65" r="3.5" fill="#facc15" /> {/* Ball in air */}
            {/* Red X */}
            <path d="M 160 50 L 170 60 M 170 50 L 160 60" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
            <text x="210" y="90" fill="#fecdd3" fontSize="8" fontWeight="bold" textAnchor="middle">วอลเลย์ในครัว ❌ เสียแต้ม</text>
            
            {/* Bounce Action (Good) */}
            {/* Player standing in kitchen, hitting a ball that has bounced */}
            <circle cx="100" cy="120" r="5" fill="#22c55e" />
            <line x1="100" y1="120" x2="110" y2="125" stroke="#22c55e" strokeWidth="2" /> {/* Arm */}
            <circle cx="118" cy="132" r="3.5" fill="#facc15" /> {/* Ball bouncing */}
            <path d="M 118 138 C 114 138 112 135 110 132" stroke="#facc15" strokeWidth="1" fill="none" /> {/* Bounce arc */}
            {/* Green Check */}
            <path d="M 112 105 L 116 110 L 124 100" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <text x="45" y="135" fill="#bbf7d0" fontSize="8" fontWeight="bold" textAnchor="middle">เด้งแล้วตีในครัวได้ ✅</text>
          </svg>
        </div>
      );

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

    case "switching":
      return (
        <div style={containerStyle}>
          <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
            <g transform="translate(10, 10)">
              {/* Court outline */}
              <polygon points="120,10 230,65 120,140 10,65" fill="#0f766e" stroke="#fff" strokeWidth="1" />
              <line x1="65" y1="72" x2="175" y2="72" stroke="#fff" strokeWidth="2" /> {/* Net */}
              <line x1="120" y1="10" x2="120" y2="40" stroke="#fff" strokeWidth="1" /> {/* Divider top */}
              <line x1="120" y1="105" x2="120" y2="140" stroke="#fff" strokeWidth="1" /> {/* Divider bottom */}
              
              {/* Serving team (bottom side) wins point and switches side */}
              {/* Initial Server Position: bottom right (160, 120) */}
              {/* New Server Position: bottom left (80, 120) */}
              
              <circle cx="160" cy="120" r="6" fill="#38bdf8" opacity="0.4" />
              <text x="175" y="124" fill="#94a3b8" fontSize="8">เริ่มเสิร์ฟที่ขวา</text>
              
              {/* Arrow showing movement */}
              <path d="M 150 125 C 130 135 110 135 90 125" stroke="#facc15" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
              {/* Arrow head */}
              <polygon points="90,121 90,128 84,124" fill="#facc15" />
              
              <circle cx="80" cy="120" r="6" fill="#38bdf8" />
              <text x="45" y="112" fill="#a3e635" fontSize="8" fontWeight="bold">{"ได้แต้ม -> สลับไปซ้าย"}</text>
              
              {/* Receiver (top side) remains in place */}
              <circle cx="80" cy="30" r="6" fill="#e11d48" />
              <text x="70" y="20" fill="#94a3b8" fontSize="8">รับ (ยืนที่เดิม)</text>
              <circle cx="160" cy="30" r="6" fill="#e11d48" opacity="0.6" />
            </g>
          </svg>
        </div>
      );

    case "doubles":
      return (
        <div style={containerStyle}>
          <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
            <g transform="translate(10, 10)">
              {/* Court */}
              <polygon points="120,10 230,65 120,140 10,65" fill="#0f766e" stroke="#fff" strokeWidth="1" />
              <line x1="65" y1="72" x2="175" y2="72" stroke="#fff" strokeWidth="2" />
              <line x1="120" y1="105" x2="120" y2="140" stroke="#fff" strokeWidth="1" />
              
              {/* Serving Team (Bottom) */}
              {/* Player 1 (Right): Server 1 */}
              <circle cx="150" cy="120" r="6" fill="#38bdf8" />
              <rect x="145" y="128" width="10" height="10" rx="2" fill="#38bdf8" />
              <text x="148" y="136" fill="#1e293b" fontSize="8" fontWeight="bold">1</text>
              <text x="165" y="124" fill="#38bdf8" fontSize="8">มือ 1</text>
              
              {/* Player 2 (Left): Server 2 */}
              <circle cx="90" cy="120" r="6" fill="#0284c7" />
              <rect x="85" y="128" width="10" height="10" rx="2" fill="#0284c7" />
              <text x="88" y="136" fill="#fff" fontSize="8" fontWeight="bold">2</text>
              <text x="50" y="124" fill="#0284c7" fontSize="8">มือ 2</text>
              
              {/* Turn indicator */}
              <path d="M 135 120 L 105 120" stroke="#facc15" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
              <text x="120" y="112" fill="#facc15" fontSize="8" textAnchor="middle">{"คนที่ 1 เสีย -> คนที่ 2 เสิร์ฟ"}</text>
              
              {/* Receiving Team (Top) */}
              <circle cx="80" cy="30" r="6" fill="#e11d48" />
              <circle cx="160" cy="30" r="6" fill="#e11d48" />
            </g>
          </svg>
        </div>
      );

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
