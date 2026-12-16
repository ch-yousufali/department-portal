import { memo } from "react"

// Deterministic illustration inspired by curved particle tracks in a magnetic field.
export const Collision = memo(function Collision() {
  let seed = 83
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  return <svg aria-hidden="true" viewBox="-350 -105 580 210">
    <defs>
      <radialGradient id="flare">
        <stop stopColor="white"/><stop offset=".16" stopColor="#bbfaff" stopOpacity=".9"/>
        <stop offset="1" stopColor="#519eff" stopOpacity="0"/>
      </radialGradient>
    </defs>
    {[78,83,110,115,145,156,184,210].map((r,i)=>
      <circle key={r} r={r} fill="none" stroke="#a5eaff" opacity=".24"
        strokeWidth={i%2?3:0.7} strokeDasharray={i%2?"1 4":"none"}/>)}
    {Array.from({length:560}, (_,i) =>
      <circle key={i} cx={random()*580-350} cy={random()*210-105} r={random()**4*1.6+.35} opacity={random()}/>)}
    {Array.from({length:105}, (_,i) => {
      const radius = 12 + random()**2 * 450
      const direction = random()>.5 ? 1 : -1
      const length = 25+random()*400
      const points = Array.from({length:101},(_,step)=>{
        const t = step/100*Math.min(5.6,length/radius)
        return [radius*Math.sin(t), direction*radius*(1-Math.cos(t))]
      })
      return <g key={i} transform={`rotate(${random()*360})`} opacity={.21+random()*.75}>
        <polyline points={points.join(" ")} fill="none" stroke={i%6===0?"#ffc578":i%3===0?"#fff":"#76eaff"} strokeWidth={i%7 ? .65 : 1.35} strokeDasharray={i%4 ? undefined : "1 3"}/>
        <circle cx={points[100][0]} cy={points[100][1]} r={random()*2}/>
      </g>
    })}
    <path d="M-340 0H250" stroke="#91e8ff" strokeWidth=".6"/>
    <ellipse rx="165" ry="5" fill="url(#flare)"/>
    <circle r="40" fill="url(#flare)"/>
    <circle r="4"/>
  </svg>
})
