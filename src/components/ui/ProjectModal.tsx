import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '@/data/portfolio'

type Project = typeof projects[0]

interface Props {
  project: Project | null
  onClose: () => void
}

function DataFlowCanvas({ accentColor, tech }: { accentColor: string; tech: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight
    const W = canvas.width, H = canvas.height
    const hue = parseInt(accentColor.replace('#','0x').slice(0,8)) || 215

    // Create pipeline nodes
    const nodes = tech.slice(0,6).map((t,i)=>({
      x: (i+1)*(W/(tech.slice(0,6).length+1)),
      y: H/2 + Math.sin(i)*30,
      label: t, size: 24,
    }))

    interface FlowP { nodeIdx:number; t:number; speed:number }
    const flowPs: FlowP[] = []
    for(let i=0;i<nodes.length-1;i++){
      flowPs.push({nodeIdx:i,t:Math.random(),speed:0.004+Math.random()*0.004})
    }

    let raf:number, frame=0
    const draw=()=>{
      frame++
      ctx.clearRect(0,0,W,H)

      // Edges
      for(let i=0;i<nodes.length-1;i++){
        const a=nodes[i],b=nodes[i+1]
        const alpha=0.25+0.1*Math.sin(frame*0.03+i)
        const g=ctx.createLinearGradient(a.x,a.y,b.x,b.y)
        g.addColorStop(0,`hsla(215,80%,65%,${alpha})`);g.addColorStop(1,`hsla(265,80%,65%,${alpha})`)
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)
        ctx.strokeStyle=g;ctx.lineWidth=1;ctx.stroke()
      }

      // Flow particles
      for(const fp of flowPs){
        fp.t+=fp.speed;if(fp.t>1)fp.t=0
        const a=nodes[fp.nodeIdx],b=nodes[fp.nodeIdx+1]
        const px=a.x+(b.x-a.x)*fp.t,py=a.y+(b.y-a.y)*fp.t
        const g2=ctx.createRadialGradient(px,py,0,px,py,8)
        g2.addColorStop(0,'rgba(79,142,247,0.9)');g2.addColorStop(1,'rgba(79,142,247,0)')
        ctx.beginPath();ctx.arc(px,py,8,0,Math.PI*2);ctx.fillStyle=g2;ctx.fill()
        ctx.beginPath();ctx.arc(px,py,2,0,Math.PI*2);ctx.fillStyle='rgba(200,220,255,1)';ctx.fill()
      }

      // Nodes
      for(const n of nodes){
        const pulse=1+0.15*Math.sin(frame*0.05)
        const g=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.size*pulse)
        g.addColorStop(0,'rgba(79,142,247,0.35)');g.addColorStop(1,'rgba(79,142,247,0)')
        ctx.beginPath();ctx.arc(n.x,n.y,n.size*pulse,0,Math.PI*2);ctx.fillStyle=g;ctx.fill()
        ctx.beginPath();ctx.arc(n.x,n.y,5,0,Math.PI*2);ctx.fillStyle='rgba(150,200,255,0.9)';ctx.fill()

        ctx.font='bold 9px monospace';ctx.textAlign='center'
        ctx.fillStyle='rgba(255,255,255,0.65)';ctx.fillText(n.label,n.x,n.y+n.size+12)
      }

      raf=requestAnimationFrame(draw)
    }
    raf=requestAnimationFrame(draw)
    return()=>cancelAnimationFrame(raf)
  },[accentColor,tech])
  return <canvas ref={canvasRef} style={{width:'100%',height:'100%'}}/>
}

export default function ProjectModal({ project, onClose }: Props) {
  const [phase, setPhase] = useState<'boot'|'content'>('boot')
  const [bootLines, setBootLines] = useState<string[]>([])

  useEffect(() => {
    if (!project) { setPhase('boot'); setBootLines([]); return }
    setPhase('boot')
    setBootLines([])
    const lines = [
      `ACCESSING PROJECT DATABASE...`,
      `MISSION ID: ${String(project.id).padStart(3,'0')} // ${project.badge.toUpperCase()}`,
      `CLEARANCE: GRANTED`,
      `LOADING MISSION BRIEFING...`,
    ]
    lines.forEach((line, i) => {
      setTimeout(()=>{
        setBootLines(prev=>[...prev, line])
        if(i===lines.length-1) setTimeout(()=>setPhase('content'), 400)
      }, i*280)
    })
  }, [project])

  useEffect(() => {
    const onKey=(e:KeyboardEvent)=>{ if(e.key==='Escape') onClose() }
    window.addEventListener('keydown',onKey)
    return()=>window.removeEventListener('keydown',onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div className="fixed inset-0 z-[800]"
            style={{ background:'rgba(4,4,12,0.92)', backdropFilter:'blur(12px)' }}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            transition={{duration:0.3}} onClick={onClose}/>

          <motion.div className="fixed inset-4 md:inset-8 z-[801] rounded-2xl overflow-hidden flex flex-col"
            style={{ background:'rgba(8,8,20,0.98)', border:`1px solid ${project.accentColor}30`,
              boxShadow:`0 0 80px ${project.accentColor}15, 0 40px 100px rgba(0,0,0,0.8)` }}
            initial={{opacity:0,scale:0.93,y:30}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:0.95,y:20}}
            transition={{duration:0.4,ease:[0.16,1,0.3,1]}}>

            {/* Boot phase */}
            <AnimatePresence>
              {phase==='boot' && (
                <motion.div className="absolute inset-0 z-10 flex flex-col justify-center items-center"
                  style={{background:'rgba(8,8,20,0.98)'}}
                  exit={{opacity:0,scale:1.02}} transition={{duration:0.4}}>
                  <div style={{width:320, fontFamily:'monospace'}}>
                    {bootLines.map((line,i)=>(
                      <motion.div key={i} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{duration:0.2}}
                        style={{fontSize:11,color:i===bootLines.length-1?project.accentColor:'rgba(255,255,255,0.4)',
                          lineHeight:2,letterSpacing:'0.05em'}}>
                        <span style={{color:`${project.accentColor}60`,marginRight:8}}>›</span>{line}
                      </motion.div>
                    ))}
                    {bootLines.length<4&&<motion.span style={{fontFamily:'monospace',fontSize:12,color:project.accentColor}}
                      animate={{opacity:[1,0,1]}} transition={{duration:0.5,repeat:Infinity}}>▋</motion.span>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header */}
            <div style={{padding:'16px 24px',borderBottom:`1px solid rgba(255,255,255,0.06)`,
              display:'flex',alignItems:'center',justifyContent:'space-between',
              background:'rgba(255,255,255,0.015)'}}>
              <div style={{display:'flex',alignItems:'center',gap:12}}>
                <div style={{width:3,height:28,background:project.accentColor,borderRadius:2}}/>
                <div>
                  <div style={{fontFamily:'monospace',fontSize:9,color:`${project.accentColor}80`,letterSpacing:'0.3em',marginBottom:2}}>
                    MISSION BRIEFING // {String(project.id).padStart(3,'0')}
                  </div>
                  <div style={{fontSize:15,fontWeight:700,color:'#f0f0f8',letterSpacing:'0.02em'}}>
                    {project.title}
                  </div>
                </div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <span style={{fontFamily:'monospace',fontSize:10,color:'rgba(52,211,153,0.8)',letterSpacing:'0.15em'}}>
                  ● {project.badge.toUpperCase()}
                </span>
                <button onClick={onClose}
                  style={{width:32,height:32,borderRadius:8,background:'rgba(255,255,255,0.04)',
                    border:'1px solid rgba(255,255,255,0.1)',color:'rgba(255,255,255,0.5)',
                    cursor:'pointer',fontFamily:'monospace',fontSize:12,display:'flex',alignItems:'center',justifyContent:'center'}}>
                  ✕
                </button>
              </div>
            </div>

            {/* Content */}
            <AnimatePresence>
              {phase==='content' && (
                <motion.div className="flex-1 overflow-y-auto p-6 md:p-8 grid md:grid-cols-2 gap-6"
                  initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>

                  {/* Left: mission details */}
                  <div style={{display:'flex',flexDirection:'column',gap:20}}>
                    {/* Subtitle */}
                    <div>
                      <div style={{fontFamily:'monospace',fontSize:9,color:`${project.accentColor}70`,letterSpacing:'0.25em',marginBottom:6}}>OBJECTIVE</div>
                      <p style={{fontSize:14,color:'rgba(255,255,255,0.75)',lineHeight:1.7}}>{project.description}</p>
                    </div>

                    {/* Metrics */}
                    {'metrics' in project && project.metrics && (
                      <div>
                        <div style={{fontFamily:'monospace',fontSize:9,color:`${project.accentColor}70`,letterSpacing:'0.25em',marginBottom:10}}>MISSION STATS</div>
                        <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:8}}>
                          {project.metrics.map(m=>(
                            <motion.div key={m.label}
                              style={{background:'rgba(255,255,255,0.025)',border:`1px solid ${project.accentColor}20`,
                                borderRadius:10,padding:'12px 14px'}}
                              whileHover={{borderColor:`${project.accentColor}50`,background:'rgba(255,255,255,0.04)'}}>
                              <div style={{fontSize:20,fontWeight:800,color:project.accentColor,fontFamily:'monospace'}}>{m.value}</div>
                              <div style={{fontSize:10,color:'rgba(255,255,255,0.35)',marginTop:2,letterSpacing:'0.1em'}}>{m.label}</div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Problem / Solution */}
                    <div style={{display:'flex',flexDirection:'column',gap:10}}>
                      {[
                        {label:'PROBLEM',text:project.problem,color:'#fb7185'},
                        {label:'SOLUTION',text:project.solution,color:'#34d399'},
                        {label:'IMPACT',text:project.impact,color:project.accentColor},
                      ].map(({label,text,color})=>(
                        <div key={label} style={{borderLeft:`2px solid ${color}40`,paddingLeft:12}}>
                          <div style={{fontFamily:'monospace',fontSize:8,color:`${color}80`,letterSpacing:'0.2em',marginBottom:4}}>{label}</div>
                          <p style={{fontSize:12,color:'rgba(255,255,255,0.55)',lineHeight:1.6}}>{text}</p>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                      {project.github&&(
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
                          style={{background:`${project.accentColor}15`,border:`1px solid ${project.accentColor}35`,color:project.accentColor}}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                          GitHub
                        </a>
                      )}
                      {'demo' in project && project.demo && (
                        <a href={project.demo as string} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
                          style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.12)',color:'rgba(255,255,255,0.7)'}}>
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: data flow viz */}
                  <div style={{display:'flex',flexDirection:'column',gap:16}}>
                    <div style={{fontFamily:'monospace',fontSize:9,color:`${project.accentColor}70`,letterSpacing:'0.25em'}}>TECH PIPELINE</div>
                    <div style={{flex:1,minHeight:160,borderRadius:12,overflow:'hidden',
                      background:'rgba(255,255,255,0.015)',border:`1px solid ${project.accentColor}15`}}>
                      <DataFlowCanvas accentColor={project.accentColor} tech={project.tech}/>
                    </div>

                    {/* Tech stack tags */}
                    <div>
                      <div style={{fontFamily:'monospace',fontSize:9,color:`${project.accentColor}70`,letterSpacing:'0.25em',marginBottom:8}}>TECHNOLOGIES</div>
                      <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
                        {project.tech.map((t,i)=>(
                          <motion.span key={t}
                            initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}}
                            transition={{delay:i*0.04,duration:0.25}}
                            style={{padding:'4px 10px',borderRadius:7,fontSize:11,fontFamily:'monospace',
                              background:`${project.accentColor}10`,border:`1px solid ${project.accentColor}25`,
                              color:`${project.accentColor}CC`}}>
                            {t}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Scanning animation box */}
                    <div style={{padding:16,borderRadius:12,background:'rgba(255,255,255,0.02)',
                      border:`1px solid rgba(255,255,255,0.05)`,position:'relative',overflow:'hidden'}}>
                      <motion.div style={{position:'absolute',left:0,right:0,height:1,
                        background:`linear-gradient(90deg,transparent,${project.accentColor}60,transparent)`}}
                        animate={{top:['0%','100%']}} transition={{duration:3,repeat:Infinity,ease:'linear'}}/>
                      <div style={{fontFamily:'monospace',fontSize:9,color:'rgba(255,255,255,0.25)',letterSpacing:'0.12em',marginBottom:6}}>
                        SYSTEM ANALYSIS
                      </div>
                      <div style={{fontSize:11,color:'rgba(255,255,255,0.45)',lineHeight:1.8}}>
                        {project.impact}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom accent line */}
            <motion.div style={{height:2,background:`linear-gradient(90deg,transparent,${project.accentColor},transparent)`}}
              initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:0.8,delay:0.3}}/>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
