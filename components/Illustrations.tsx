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

    case "court": {
      const cx = 155;
      const cy = 52;
      const iso = (x: number, y: number, z: number = 0) => {
        const cos = 0.707106781;
        const sin = 0.707106781;
        const rx = x * cos - y * sin;
        const ry = x * sin + y * cos;
        return {
          x: cx + rx,
          y: cy + ry * 0.5 - z
        };
      };

      const p1 = iso(-3, 66, 0); 
      const p1Top = iso(-3, 66, 16); 
      const p2 = iso(63, 66, 0); 
      const p2Top = iso(63, 66, 16); 
      
      return (
        <div style={containerStyle}>
          <svg width="100%" height="100%" viewBox="30 25 200 135" fill="none">
            {/* Shadow */}
            <g transform={`translate(${cx + 5}, ${cy + 15}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#000000" opacity="0.25" />
            </g>

            {/* 3D Base Extrusion */}
            {[8, 7, 6, 5, 4, 3, 2, 1].map((i) => (
              <g key={`base-${i}`} transform={`translate(${cx}, ${cy + i}) scale(1, 0.5) rotate(45)`}>
                <rect x="-15" y="-15" width="90" height="162" fill="#4a3b32" />
              </g>
            ))}

            {/* Top Surface */}
            <g transform={`translate(${cx}, ${cy}) scale(1, 0.5) rotate(45)`}>
              {/* Green Boundary */}
              <rect x="-15" y="-15" width="90" height="162" fill="#65a34e" />
              {/* Blue Court */}
              <rect x="0" y="0" width="60" height="132" fill="#4273b8" />
              {/* Outer Court Line */}
              <rect x="0" y="0" width="60" height="132" fill="none" stroke="#ffffff" strokeWidth="2" />
              {/* Kitchen / Non-Volley Zone */}
              <line x1="0" y1="45" x2="60" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="87" x2="60" y2="87" stroke="#ffffff" strokeWidth="2" />
              {/* Center Lines */}
              <line x1="30" y1="0" x2="30" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="87" x2="30" y2="132" stroke="#ffffff" strokeWidth="2" />
            </g>
            
            {/* Net Mesh Background */}
            <polygon points={`
              ${iso(-3, 66, 14).x},${iso(-3, 66, 14).y} 
              ${iso(63, 66, 14).x},${iso(63, 66, 14).y} 
              ${iso(63, 66, 0).x},${iso(63, 66, 0).y} 
              ${iso(-3, 66, 0).x},${iso(-3, 66, 0).y}
            `} fill="#1e293b" opacity="0.6" />
            
            {/* Net Grid */}
            {Array.from({ length: 4 }).map((_, i) => {
               const z = (i + 1) * 3;
               return <line key={`h-${i}`} x1={iso(-3, 66, z).x} y1={iso(-3, 66, z).y} x2={iso(63, 66, z).x} y2={iso(63, 66, z).y} stroke="#ffffff" strokeWidth="0.5" opacity="0.4" />
            })}
            {Array.from({ length: 21 }).map((_, i) => {
               const x = -3 + i * (66 / 20); 
               return <line key={`v-${i}`} x1={iso(x, 66, 14).x} y1={iso(x, 66, 14).y} x2={iso(x, 66, 0).x} y2={iso(x, 66, 0).y} stroke="#ffffff" strokeWidth="0.5" opacity="0.4" />
            })}

            {/* Net Top Tape */}
            <line x1={iso(-3, 66, 14).x} y1={iso(-3, 66, 14).y} x2={iso(63, 66, 14).x} y2={iso(63, 66, 14).y} stroke="#ffffff" strokeWidth="2.5" />
            
            {/* Posts */}
            <line x1={p1.x} y1={p1.y} x2={p1Top.x} y2={p1Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />
            <line x1={p2.x} y1={p2.y} x2={p2Top.x} y2={p2Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      );
    }

    case "two_bounce": {
      const cx = 155;
      const cy = 52;
      const iso = (x: number, y: number, z: number = 0) => {
        const cos = 0.707106781;
        const sin = 0.707106781;
        const rx = x * cos - y * sin;
        const ry = x * sin + y * cos;
        return {
          x: cx + rx,
          y: cy + ry * 0.5 - z
        };
      };

      const p1 = iso(-3, 66, 0); 
      const p1Top = iso(-3, 66, 16); 
      const p2 = iso(63, 66, 0); 
      const p2Top = iso(63, 66, 16); 
      
      // Serve Points
      const server = iso(45, 132, 0);
      const serverHand = iso(45, 132, 10);
      const bounce1 = iso(15, 30, 0);
      const bounce1Mid = iso(30, 81, 40); // Control point for serve arc
      
      const receiver = iso(15, 0, 0);
      const bounce2 = iso(30, 100, 0);
      const bounce2Mid = iso(15, 65, 35); // Control point for return arc

      return (
        <div style={containerStyle}>
          <svg width="100%" height="100%" viewBox="30 25 200 135" fill="none">
            {/* Shadow */}
            <g transform={`translate(${cx + 5}, ${cy + 15}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#000000" opacity="0.25" />
            </g>

            {/* 3D Base Extrusion */}
            {[8, 7, 6, 5, 4, 3, 2, 1].map((i) => (
              <g key={`base-${i}`} transform={`translate(${cx}, ${cy + i}) scale(1, 0.5) rotate(45)`}>
                <rect x="-15" y="-15" width="90" height="162" fill="#4a3b32" />
              </g>
            ))}

            {/* Top Surface */}
            <g transform={`translate(${cx}, ${cy}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#65a34e" />
              <rect x="0" y="0" width="60" height="132" fill="#4273b8" />
              <rect x="0" y="0" width="60" height="132" fill="none" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="45" x2="60" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="87" x2="60" y2="87" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="0" x2="30" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="87" x2="30" y2="132" stroke="#ffffff" strokeWidth="2" />
            </g>
            
            {/* Net Mesh Background */}
            <polygon points={`
              ${iso(-3, 66, 14).x},${iso(-3, 66, 14).y} 
              ${iso(63, 66, 14).x},${iso(63, 66, 14).y} 
              ${iso(63, 66, 0).x},${iso(63, 66, 0).y} 
              ${iso(-3, 66, 0).x},${iso(-3, 66, 0).y}
            `} fill="#1e293b" opacity="0.6" />
            
            {/* Net Grid */}
            {Array.from({ length: 4 }).map((_, i) => {
               const z = (i + 1) * 3;
               return <line key={`h-${i}`} x1={iso(-3, 66, z).x} y1={iso(-3, 66, z).y} x2={iso(63, 66, z).x} y2={iso(63, 66, z).y} stroke="#ffffff" strokeWidth="0.5" opacity="0.4" />
            })}
            {Array.from({ length: 21 }).map((_, i) => {
               const x = -3 + i * (66 / 20); 
               return <line key={`v-${i}`} x1={iso(x, 66, 14).x} y1={iso(x, 66, 14).y} x2={iso(x, 66, 0).x} y2={iso(x, 66, 0).y} stroke="#ffffff" strokeWidth="0.5" opacity="0.4" />
            })}

            {/* Net Top Tape */}
            <line x1={iso(-3, 66, 14).x} y1={iso(-3, 66, 14).y} x2={iso(63, 66, 14).x} y2={iso(63, 66, 14).y} stroke="#ffffff" strokeWidth="2.5" />
            
            {/* Posts */}
            <line x1={p1.x} y1={p1.y} x2={p1Top.x} y2={p1Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />
            <line x1={p2.x} y1={p2.y} x2={p2Top.x} y2={p2Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />

            {/* Players */}
            {/* Server */}
            <circle cx={server.x} cy={server.y - 12} r="5" fill="#38bdf8" />
            <path d={`M ${server.x} ${server.y - 12} L ${server.x} ${server.y}`} stroke="#38bdf8" strokeWidth="3" />
            
            {/* Receiver */}
            <circle cx={receiver.x} cy={receiver.y - 12} r="5" fill="#e11d48" />
            <path d={`M ${receiver.x} ${receiver.y - 12} L ${receiver.x} ${receiver.y}`} stroke="#e11d48" strokeWidth="3" />

            {/* Bounce path of the ball */}
            {/* Arc 1: Serve */}
            <path d={`M ${serverHand.x} ${serverHand.y} Q ${bounce1Mid.x} ${bounce1Mid.y} ${bounce1.x} ${bounce1.y}`} stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" fill="none" />
            <circle cx={bounce1.x} cy={bounce1.y} r="4" fill="#facc15" />
            <circle cx={bounce1.x} cy={bounce1.y} r="8" stroke="#facc15" strokeWidth="1" fill="none" opacity="0.6" />
            
            {/* Arc 2: Return */}
            {/* Ball travels from receiver (iso(15, 0, 10)) to bounce2 */}
            <path d={`M ${iso(15, 0, 10).x} ${iso(15, 0, 10).y} Q ${bounce2Mid.x} ${bounce2Mid.y} ${bounce2.x} ${bounce2.y}`} stroke="#a3e635" strokeWidth="2" strokeDasharray="3 3" fill="none" />
            <circle cx={bounce2.x} cy={bounce2.y} r="4" fill="#a3e635" />
            <circle cx={bounce2.x} cy={bounce2.y} r="8" stroke="#a3e635" strokeWidth="1" fill="none" opacity="0.6" />

            {/* Text Labels with dark backdrop for readability */}
            <rect x={bounce1.x - 30} y={bounce1.y - 20} width="60" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={bounce1.x} y={bounce1.y - 11} fill="#facc15" fontSize="8" fontWeight="bold" textAnchor="middle">เด้ง 1 (ฝั่งรับ)</text>
            
            <rect x={bounce2.x - 32} y={bounce2.y + 8} width="64" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={bounce2.x} y={bounce2.y + 17} fill="#a3e635" fontSize="8" fontWeight="bold" textAnchor="middle">เด้ง 2 (ฝั่งเสิร์ฟ)</text>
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
      const cx = 155;
      const cy = 52;
      const iso = (x: number, y: number, z: number = 0) => {
        const cos = 0.707106781;
        const sin = 0.707106781;
        const rx = x * cos - y * sin;
        const ry = x * sin + y * cos;
        return {
          x: cx + rx,
          y: cy + ry * 0.5 - z
        };
      };

      const p1 = iso(-3, 66, 0); 
      const p1Top = iso(-3, 66, 16); 
      const p2 = iso(63, 66, 0); 
      const p2Top = iso(63, 66, 16); 
      
      const pBad = iso(45, 87, 0);
      const pBadHand = iso(45, 87, 12);
      const badBallIncoming = iso(25, 65, 14); // Ball flying in over net
      const badBallHit = iso(35, 75, 12);      // Ball hit in the air

      const pGood = iso(15, 55, 0);
      const pGoodHand = iso(15, 55, 10);
      const goodBallBounce = iso(15, 62, 0);   // Ball hitting ground
      const goodBallHit = iso(15, 58, 6);      // Ball hit after bounce

      return (
        <div style={containerStyle}>
          <style>
            {`
              .anim-step-1 { animation: step1 3s infinite; }
              .anim-step-2 { animation: step2 3s infinite; }
              .anim-step-3 { animation: step3 3s infinite; }
              
              @keyframes step1 {
                0%, 25% { opacity: 1; }
                30%, 100% { opacity: 0; }
              }
              @keyframes step2 {
                0%, 25% { opacity: 0; }
                30%, 55% { opacity: 1; }
                60%, 100% { opacity: 0; }
              }
              @keyframes step3 {
                0%, 45% { opacity: 0; transform: scale(0.5); }
                55%, 90% { opacity: 1; transform: scale(1); }
                95%, 100% { opacity: 0; transform: scale(0.8); }
              }
            `}
          </style>
          <svg width="100%" height="100%" viewBox="30 25 200 135" fill="none">
            {/* Shadow */}
            <g transform={`translate(${cx + 5}, ${cy + 15}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#000000" opacity="0.25" />
            </g>

            {/* 3D Base Extrusion */}
            {[8, 7, 6, 5, 4, 3, 2, 1].map((i) => (
              <g key={`base-${i}`} transform={`translate(${cx}, ${cy + i}) scale(1, 0.5) rotate(45)`}>
                <rect x="-15" y="-15" width="90" height="162" fill="#4a3b32" />
              </g>
            ))}

            {/* Top Surface */}
            <g transform={`translate(${cx}, ${cy}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#65a34e" />
              <rect x="0" y="0" width="60" height="132" fill="#4273b8" />
              
              {/* Highlight Kitchen area in red */}
              <rect x="0" y="45" width="60" height="42" fill="#ef4444" opacity="0.35" />
              
              <rect x="0" y="0" width="60" height="132" fill="none" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="45" x2="60" y2="45" stroke="#ffffff" strokeWidth="2.5" />
              <line x1="0" y1="87" x2="60" y2="87" stroke="#ffffff" strokeWidth="2.5" />
              <line x1="30" y1="0" x2="30" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="87" x2="30" y2="132" stroke="#ffffff" strokeWidth="2" />
            </g>
            
            {/* Net Mesh Background */}
            <polygon points={`
              ${iso(-3, 66, 14).x},${iso(-3, 66, 14).y} 
              ${iso(63, 66, 14).x},${iso(63, 66, 14).y} 
              ${iso(63, 66, 0).x},${iso(63, 66, 0).y} 
              ${iso(-3, 66, 0).x},${iso(-3, 66, 0).y}
            `} fill="#1e293b" opacity="0.6" />
            
            {/* Net Grid */}
            {Array.from({ length: 4 }).map((_, i) => {
               const z = (i + 1) * 3;
               return <line key={`h-${i}`} x1={iso(-3, 66, z).x} y1={iso(-3, 66, z).y} x2={iso(63, 66, z).x} y2={iso(63, 66, z).y} stroke="#ffffff" strokeWidth="0.5" opacity="0.4" />
            })}
            {Array.from({ length: 21 }).map((_, i) => {
               const x = -3 + i * (66 / 20); 
               return <line key={`v-${i}`} x1={iso(x, 66, 14).x} y1={iso(x, 66, 14).y} x2={iso(x, 66, 0).x} y2={iso(x, 66, 0).y} stroke="#ffffff" strokeWidth="0.5" opacity="0.4" />
            })}

            {/* Net Top Tape */}
            <line x1={iso(-3, 66, 14).x} y1={iso(-3, 66, 14).y} x2={iso(63, 66, 14).x} y2={iso(63, 66, 14).y} stroke="#ffffff" strokeWidth="2.5" />
            
            {/* Posts */}
            <line x1={p1.x} y1={p1.y} x2={p1Top.x} y2={p1Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />
            <line x1={p2.x} y1={p2.y} x2={p2Top.x} y2={p2Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />

            {/* STATIC: Players Bodies */}
            <circle cx={pBad.x} cy={pBad.y - 12} r="5" fill="#ef4444" />
            <path d={`M ${pBad.x} ${pBad.y - 12} L ${pBad.x} ${pBad.y}`} stroke="#ef4444" strokeWidth="3" />
            
            <circle cx={pGood.x} cy={pGood.y - 12} r="5" fill="#22c55e" />
            <path d={`M ${pGood.x} ${pGood.y - 12} L ${pGood.x} ${pGood.y}`} stroke="#22c55e" strokeWidth="3" />

            {/* BAD ACTION ANIMATION */}
            {/* Frame 1: Ball flying in */}
            <g className="anim-step-1">
              <circle cx={badBallIncoming.x} cy={badBallIncoming.y} r="4" fill="#facc15" />
              <path d={`M ${iso(15, 55, 16).x} ${iso(15, 55, 16).y} Q ${iso(20, 60, 15).x} ${iso(20, 60, 15).y} ${badBallIncoming.x} ${badBallIncoming.y}`} stroke="#facc15" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>
            {/* Frame 2: Hitting ball in air */}
            <g className="anim-step-2">
              <path d={`M ${pBad.x} ${pBad.y - 8} L ${pBadHand.x} ${pBadHand.y}`} stroke="#ef4444" strokeWidth="2" />
              <circle cx={badBallHit.x} cy={badBallHit.y} r="4" fill="#facc15" />
            </g>
            {/* Frame 3: Result X */}
            <g className="anim-step-3" style={{ transformOrigin: `${badBallHit.x}px ${badBallHit.y}px` }}>
              <path d={`M ${pBad.x} ${pBad.y - 8} L ${pBadHand.x} ${pBadHand.y}`} stroke="#ef4444" strokeWidth="2" opacity="0.5" />
              <path d={`M ${badBallHit.x - 6} ${badBallHit.y - 6} L ${badBallHit.x + 6} ${badBallHit.y + 6} M ${badBallHit.x - 6} ${badBallHit.y + 6} L ${badBallHit.x + 6} ${badBallHit.y - 6}`} stroke="#ef4444" strokeWidth="3" />
            </g>
            {/* Label */}
            <rect x={pBad.x - 30} y={pBad.y + 5} width="66" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={pBad.x + 3} y={pBad.y + 14} fill="#fca5a5" fontSize="8" fontWeight="bold" textAnchor="middle">วอลเลย์ในครัว ❌</text>


            {/* GOOD ACTION ANIMATION */}
            {/* Frame 1: Ball bouncing */}
            <g className="anim-step-1">
              <circle cx={goodBallBounce.x} cy={goodBallBounce.y} r="4" fill="#facc15" />
              <path d={`M ${iso(15, 75, 14).x} ${iso(15, 75, 14).y} Q ${iso(15, 68, 4).x} ${iso(15, 68, 4).y} ${goodBallBounce.x} ${goodBallBounce.y}`} stroke="#facc15" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>
            {/* Frame 2: Hitting after bounce */}
            <g className="anim-step-2">
              <path d={`M ${pGood.x} ${pGood.y - 8} L ${pGoodHand.x} ${pGoodHand.y}`} stroke="#22c55e" strokeWidth="2" />
              <circle cx={goodBallHit.x} cy={goodBallHit.y} r="4" fill="#facc15" />
              <path d={`M ${goodBallBounce.x} ${goodBallBounce.y} Q ${iso(15, 60, 3).x} ${iso(15, 60, 3).y} ${goodBallHit.x} ${goodBallHit.y}`} stroke="#facc15" strokeWidth="1" strokeDasharray="2 2" fill="none" />
            </g>
            {/* Frame 3: Result Check */}
            <g className="anim-step-3" style={{ transformOrigin: `${goodBallHit.x}px ${goodBallHit.y}px` }}>
              <path d={`M ${pGood.x} ${pGood.y - 8} L ${pGoodHand.x} ${pGoodHand.y}`} stroke="#22c55e" strokeWidth="2" opacity="0.5" />
              <path d={`M ${goodBallHit.x - 5} ${goodBallHit.y - 2} L ${goodBallHit.x - 1} ${goodBallHit.y + 4} L ${goodBallHit.x + 6} ${goodBallHit.y - 6}`} stroke="#22c55e" strokeWidth="3" fill="none" />
            </g>
            {/* Label */}
            <rect x={pGood.x - 45} y={pGood.y - 26} width="66" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={pGood.x - 12} y={pGood.y - 17} fill="#bbf7d0" fontSize="8" fontWeight="bold" textAnchor="middle">เด้งแล้วตีได้ ✅</text>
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
      const cx = 155;
      const cy = 52;
      const iso = (x: number, y: number, z: number = 0) => {
        const cos = 0.707106781;
        const sin = 0.707106781;
        const rx = x * cos - y * sin;
        const ry = x * sin + y * cos;
        return {
          x: cx + rx,
          y: cy + ry * 0.5 - z
        };
      };

      const p1 = iso(-3, 66, 0); 
      const p1Top = iso(-3, 66, 16); 
      const p2 = iso(63, 66, 0); 
      const p2Top = iso(63, 66, 16); 
      
      const serverRight = iso(45, 110, 0);
      const serverLeft = iso(15, 110, 0);
      const receiverRight = iso(15, 20, 0); // Receiver stands cross-court
      const receiverLeft = iso(45, 20, 0); // Partner stands on the other side

      return (
        <div style={containerStyle}>
          <style>
            {`
              .switch-step-1 { animation: sw-step1 4s infinite; }
              .switch-step-2 { animation: sw-step2 4s infinite; }
              .switch-step-3 { animation: sw-step3 4s infinite; }
              
              @keyframes sw-step1 {
                0%, 30% { opacity: 1; }
                35%, 100% { opacity: 0; }
              }
              @keyframes sw-step2 {
                0%, 30% { opacity: 0; transform: translateY(5px); }
                35%, 60% { opacity: 1; transform: translateY(0px); }
                65%, 100% { opacity: 0; }
              }
              @keyframes sw-step3 {
                0%, 60% { opacity: 0; }
                65%, 95% { opacity: 1; }
                100% { opacity: 0; }
              }
            `}
          </style>
          <svg width="100%" height="100%" viewBox="30 25 200 135" fill="none">
            {/* Shadow */}
            <g transform={`translate(${cx + 5}, ${cy + 15}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#000000" opacity="0.25" />
            </g>

            {/* 3D Base Extrusion */}
            {[8, 7, 6, 5, 4, 3, 2, 1].map((i) => (
              <g key={`base-${i}`} transform={`translate(${cx}, ${cy + i}) scale(1, 0.5) rotate(45)`}>
                <rect x="-15" y="-15" width="90" height="162" fill="#4a3b32" />
              </g>
            ))}

            {/* Top Surface */}
            <g transform={`translate(${cx}, ${cy}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#65a34e" />
              <rect x="0" y="0" width="60" height="132" fill="#4273b8" />
              <rect x="0" y="0" width="60" height="132" fill="none" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="45" x2="60" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="87" x2="60" y2="87" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="0" x2="30" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="87" x2="30" y2="132" stroke="#ffffff" strokeWidth="2" />
            </g>
            
            {/* Net Mesh Background */}
            <polygon points={`
              ${iso(-3, 66, 14).x},${iso(-3, 66, 14).y} 
              ${iso(63, 66, 14).x},${iso(63, 66, 14).y} 
              ${iso(63, 66, 0).x},${iso(63, 66, 0).y} 
              ${iso(-3, 66, 0).x},${iso(-3, 66, 0).y}
            `} fill="#1e293b" opacity="0.6" />
            
            {/* Net Top Tape */}
            <line x1={iso(-3, 66, 14).x} y1={iso(-3, 66, 14).y} x2={iso(63, 66, 14).x} y2={iso(63, 66, 14).y} stroke="#ffffff" strokeWidth="2.5" />
            
            {/* Posts */}
            <line x1={p1.x} y1={p1.y} x2={p1Top.x} y2={p1Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />
            <line x1={p2.x} y1={p2.y} x2={p2Top.x} y2={p2Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />

            {/* Receivers (Static) */}
            <circle cx={receiverRight.x} cy={receiverRight.y - 12} r="5" fill="#e11d48" />
            <path d={`M ${receiverRight.x} ${receiverRight.y - 12} L ${receiverRight.x} ${receiverRight.y}`} stroke="#e11d48" strokeWidth="3" />
            <circle cx={receiverLeft.x} cy={receiverLeft.y - 12} r="5" fill="#e11d48" opacity="0.6" />
            <path d={`M ${receiverLeft.x} ${receiverLeft.y - 12} L ${receiverLeft.x} ${receiverLeft.y}`} stroke="#e11d48" strokeWidth="3" opacity="0.6" />

            <rect x={receiverRight.x - 25} y={receiverRight.y - 25} width="50" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={receiverRight.x} y={receiverRight.y - 16} fill="#fca5a5" fontSize="7" textAnchor="middle">ฝ่ายรับ (ยืนที่เดิม)</text>

            {/* Frame 1: Server on Right */}
            <g className="switch-step-1">
              <circle cx={serverRight.x} cy={serverRight.y - 12} r="5" fill="#38bdf8" />
              <path d={`M ${serverRight.x} ${serverRight.y - 12} L ${serverRight.x} ${serverRight.y}`} stroke="#38bdf8" strokeWidth="3" />
              <path d={`M ${serverRight.x} ${serverRight.y - 8} Q ${iso(30, 65, 20).x} ${iso(30, 65, 20).y} ${receiverRight.x} ${receiverRight.y - 8}`} stroke="#facc15" strokeWidth="1" strokeDasharray="2 2" fill="none" />
              <circle cx={serverLeft.x} cy={serverLeft.y - 12} r="5" fill="#38bdf8" opacity="0.2" />
              
              <rect x={serverRight.x - 25} y={serverRight.y + 5} width="50" height="12" rx="2" fill="#0f172a" opacity="0.75" />
              <text x={serverRight.x} y={serverRight.y + 14} fill="#bae6fd" fontSize="7" textAnchor="middle">เริ่มเสิร์ฟขวา</text>
            </g>

            {/* Frame 2: Score! */}
            <g className="switch-step-2">
              <circle cx={serverRight.x} cy={serverRight.y - 12} r="5" fill="#38bdf8" />
              <path d={`M ${serverRight.x} ${serverRight.y - 12} L ${serverRight.x} ${serverRight.y}`} stroke="#38bdf8" strokeWidth="3" />
              <circle cx={serverLeft.x} cy={serverLeft.y - 12} r="5" fill="#38bdf8" opacity="0.2" />
              
              <rect x={serverRight.x - 30} y={serverRight.y - 32} width="40" height="16" rx="8" fill="#a3e635" />
              <text x={serverRight.x - 10} y={serverRight.y - 21} fill="#0f172a" fontSize="10" fontWeight="bold" textAnchor="middle">+1 แต้ม</text>
            </g>

            {/* Frame 3: Server switched to Left */}
            <g className="switch-step-3">
              <circle cx={serverLeft.x} cy={serverLeft.y - 12} r="5" fill="#38bdf8" />
              <path d={`M ${serverLeft.x} ${serverLeft.y - 12} L ${serverLeft.x} ${serverLeft.y}`} stroke="#38bdf8" strokeWidth="3" />
              <circle cx={serverRight.x} cy={serverRight.y - 12} r="5" fill="#38bdf8" opacity="0.2" />
              
              <path d={`M ${serverRight.x - 10} ${serverRight.y} Q ${iso(30, 110, 5).x} ${iso(30, 110, 5).y} ${serverLeft.x + 10} ${serverLeft.y}`} stroke="#facc15" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />

              <rect x={serverLeft.x - 32} y={serverLeft.y + 5} width="64" height="12" rx="2" fill="#0f172a" opacity="0.75" />
              <text x={serverLeft.x} y={serverLeft.y + 14} fill="#a3e635" fontSize="7" textAnchor="middle" fontWeight="bold">ได้แต้ม สลับไปซ้าย</text>
            </g>

          </svg>
        </div>
      );
    }

    case "doubles": {
      const cx = 155;
      const cy = 52;
      const iso = (x: number, y: number, z: number = 0) => {
        const cos = 0.707106781;
        const sin = 0.707106781;
        const rx = x * cos - y * sin;
        const ry = x * sin + y * cos;
        return {
          x: cx + rx,
          y: cy + ry * 0.5 - z
        };
      };

      const p1 = iso(-3, 66, 0); 
      const p1Top = iso(-3, 66, 16); 
      const p2 = iso(63, 66, 0); 
      const p2Top = iso(63, 66, 16); 
      
      const server1 = iso(45, 110, 0);
      const server2 = iso(15, 110, 0);
      const receiver1 = iso(15, 20, 0);
      const receiver2 = iso(45, 20, 0);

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
          <svg width="100%" height="100%" viewBox="30 25 200 135" fill="none">
            {/* Shadow */}
            <g transform={`translate(${cx + 5}, ${cy + 15}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#000000" opacity="0.25" />
            </g>

            {/* 3D Base Extrusion */}
            {[8, 7, 6, 5, 4, 3, 2, 1].map((i) => (
              <g key={`base-${i}`} transform={`translate(${cx}, ${cy + i}) scale(1, 0.5) rotate(45)`}>
                <rect x="-15" y="-15" width="90" height="162" fill="#4a3b32" />
              </g>
            ))}

            {/* Top Surface */}
            <g transform={`translate(${cx}, ${cy}) scale(1, 0.5) rotate(45)`}>
              <rect x="-15" y="-15" width="90" height="162" fill="#65a34e" />
              <rect x="0" y="0" width="60" height="132" fill="#4273b8" />
              <rect x="0" y="0" width="60" height="132" fill="none" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="45" x2="60" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="0" y1="87" x2="60" y2="87" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="0" x2="30" y2="45" stroke="#ffffff" strokeWidth="2" />
              <line x1="30" y1="87" x2="30" y2="132" stroke="#ffffff" strokeWidth="2" />
            </g>
            
            {/* Net Mesh Background */}
            <polygon points={`
              ${iso(-3, 66, 14).x},${iso(-3, 66, 14).y} 
              ${iso(63, 66, 14).x},${iso(63, 66, 14).y} 
              ${iso(63, 66, 0).x},${iso(63, 66, 0).y} 
              ${iso(-3, 66, 0).x},${iso(-3, 66, 0).y}
            `} fill="#1e293b" opacity="0.6" />
            
            {/* Net Top Tape */}
            <line x1={iso(-3, 66, 14).x} y1={iso(-3, 66, 14).y} x2={iso(63, 66, 14).x} y2={iso(63, 66, 14).y} stroke="#ffffff" strokeWidth="2.5" />
            
            {/* Posts */}
            <line x1={p1.x} y1={p1.y} x2={p1Top.x} y2={p1Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />
            <line x1={p2.x} y1={p2.y} x2={p2Top.x} y2={p2Top.y} stroke="#8c4a23" strokeWidth="4" strokeLinecap="round" />

            {/* Receivers (Static) */}
            <circle cx={receiver1.x} cy={receiver1.y - 12} r="5" fill="#e11d48" />
            <path d={`M ${receiver1.x} ${receiver1.y - 12} L ${receiver1.x} ${receiver1.y}`} stroke="#e11d48" strokeWidth="3" />
            <circle cx={receiver2.x} cy={receiver2.y - 12} r="5" fill="#e11d48" />
            <path d={`M ${receiver2.x} ${receiver2.y - 12} L ${receiver2.x} ${receiver2.y}`} stroke="#e11d48" strokeWidth="3" />

            <rect x={receiver1.x - 22} y={receiver1.y - 25} width="44" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={receiver1.x} y={receiver1.y - 16} fill="#fca5a5" fontSize="7" textAnchor="middle">ฝ่ายรับ</text>

            {/* Server Bodies (Always visible) */}
            <circle cx={server1.x} cy={server1.y - 12} r="5" fill="#38bdf8" />
            <path d={`M ${server1.x} ${server1.y - 12} L ${server1.x} ${server1.y}`} stroke="#38bdf8" strokeWidth="3" />
            <rect x={server1.x - 20} y={server1.y + 5} width="40" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={server1.x} y={server1.y + 14} fill="#bae6fd" fontSize="7" textAnchor="middle">ผู้เสิร์ฟ 1</text>
            
            <circle cx={server2.x} cy={server2.y - 12} r="5" fill="#0ea5e9" />
            <path d={`M ${server2.x} ${server2.y - 12} L ${server2.x} ${server2.y}`} stroke="#0ea5e9" strokeWidth="3" />
            <rect x={server2.x - 20} y={server2.y + 5} width="40" height="12" rx="2" fill="#0f172a" opacity="0.75" />
            <text x={server2.x} y={server2.y + 14} fill="#bae6fd" fontSize="7" textAnchor="middle">ผู้เสิร์ฟ 2</text>

            {/* Frame 1: Server 1 Serves */}
            <g className="dbl-step-1">
              <circle cx={server1.x} cy={server1.y} r="15" fill="#facc15" opacity="0.2" />
              <path d={`M ${server1.x} ${server1.y - 8} Q ${iso(30, 65, 20).x} ${iso(30, 65, 20).y} ${receiver1.x} ${receiver1.y - 8}`} stroke="#facc15" strokeWidth="1" strokeDasharray="2 2" fill="none" />
              
              <rect x={server1.x - 30} y={server1.y - 32} width="60" height="14" rx="4" fill="#1e293b" stroke="#facc15" strokeWidth="1" />
              <text x={server1.x} y={server1.y - 23} fill="#facc15" fontSize="7" textAnchor="middle" fontWeight="bold">เสิร์ฟคนที่ 1</text>
            </g>

            {/* Frame 2: Server 1 loses rally */}
            <g className="dbl-step-2">
              <circle cx={server1.x} cy={server1.y} r="15" fill="#ef4444" opacity="0.2" />
              <path d={`M ${server1.x - 8} ${server1.y - 20} L ${server1.x + 8} ${server1.y - 4} M ${server1.x - 8} ${server1.y - 4} L ${server1.x + 8} ${server1.y - 20}`} stroke="#ef4444" strokeWidth="3" />
              
              <rect x={server1.x - 30} y={server1.y - 36} width="60" height="14" rx="4" fill="#1e293b" stroke="#ef4444" strokeWidth="1" />
              <text x={server1.x} y={server1.y - 27} fill="#fca5a5" fontSize="7" textAnchor="middle" fontWeight="bold">ตีเสีย (หมดสิทธิ์)</text>
            </g>

            {/* Frame 3: Serve passes to Server 2 */}
            <g className="dbl-step-3">
              <path d={`M ${server1.x - 15} ${server1.y - 6} Q ${iso(30, 110, 5).x} ${iso(30, 110, 5).y} ${server2.x + 15} ${server2.y - 6}`} stroke="#a3e635" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
              
              <circle cx={server2.x} cy={server2.y} r="15" fill="#a3e635" opacity="0.2" />
              <path d={`M ${server2.x} ${server2.y - 8} Q ${iso(30, 65, 20).x} ${iso(30, 65, 20).y} ${receiver2.x} ${receiver2.y - 8}`} stroke="#a3e635" strokeWidth="1" strokeDasharray="2 2" fill="none" />
              
              <rect x={server2.x - 30} y={server2.y - 32} width="60" height="14" rx="4" fill="#1e293b" stroke="#a3e635" strokeWidth="1" />
              <text x={server2.x} y={server2.y - 23} fill="#a3e635" fontSize="7" textAnchor="middle" fontWeight="bold">เปลี่ยนให้คนที่ 2</text>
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
