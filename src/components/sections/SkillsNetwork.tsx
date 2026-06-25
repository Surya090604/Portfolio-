import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'


/* ─── Data ───────────────────────────────────────────────────────────────── */
const SKILL_NODES = [
  { id:'python',   label:'Python',        group:'programming', size:24, desc:'Primary language for AI/ML' },
  { id:'java',     label:'Java',          group:'programming', size:15, desc:'Backend & systems' },
  { id:'cpp',      label:'C++',           group:'programming', size:14, desc:'Systems & ML ops' },
  { id:'js',       label:'JavaScript',    group:'programming', size:18, desc:'Web & fullstack' },
  { id:'go',       label:'Go',            group:'programming', size:13, desc:'Concurrent systems' },
  { id:'ts',       label:'TypeScript',    group:'programming', size:16, desc:'Type-safe web dev' },
  { id:'ml',       label:'Machine Learning', group:'ai', size:24, desc:'Core AI expertise' },
  { id:'dl',       label:'Deep Learning', group:'ai', size:18, desc:'Neural architectures' },
  { id:'llms',     label:'LLMs',          group:'ai', size:22, desc:'GPT, Claude, Gemini' },
  { id:'nlp',      label:'NLP',           group:'ai', size:17, desc:'Text & language models' },
  { id:'shap',     label:'SHAP / XGBoost',group:'ai', size:15, desc:'Explainable AI' },
  { id:'aws',      label:'AWS',           group:'cloud', size:22, desc:'CloudTrail, EC2, S3' },
  { id:'gcp',      label:'Google Cloud',  group:'cloud', size:20, desc:'GCP Professional Certified' },
  { id:'docker',   label:'Docker',        group:'cloud', size:16, desc:'Containerization' },
  { id:'cicd',     label:'CI/CD',         group:'cloud', size:14, desc:'GitHub Actions, pipelines' },
  { id:'pentest',  label:'Pen Testing',   group:'security', size:18, desc:'Vulnerability assessment' },
  { id:'cloudsec', label:'Cloud Security',group:'security', size:21, desc:'IEEE-published research' },
  { id:'netsec',   label:'Network Sec',   group:'security', size:15, desc:'Threat detection & analysis' },
  { id:'react',    label:'React',         group:'web', size:20, desc:'Frontend ecosystem' },
  { id:'nodejs',   label:'Node.js',       group:'web', size:16, desc:'Backend runtime' },
  { id:'fastapi',  label:'FastAPI',       group:'web', size:14, desc:'Python API framework' },
  { id:'bigquery', label:'BigQuery',      group:'data', size:17, desc:'Google Cloud analytics' },
  { id:'etl',      label:'ETL Pipelines', group:'data', size:15, desc:'Data engineering' },
  { id:'streamlit',label:'Streamlit',     group:'data', size:14, desc:'ML dashboards' },
]

const EDGES:[string,string][]=[
  ['python','ml'],['python','dl'],['python','llms'],['python','nlp'],['python','shap'],
  ['python','fastapi'],['python','etl'],['python','bigquery'],['python','streamlit'],
  ['ml','dl'],['ml','llms'],['ml','shap'],['ml','nlp'],['ml','aws'],
  ['llms','nlp'],['llms','aws'],['llms','cloudsec'],
  ['aws','cloudsec'],['aws','gcp'],['aws','docker'],['aws','etl'],['aws','bigquery'],['aws','cicd'],
  ['gcp','bigquery'],['gcp','cloudsec'],['gcp','etl'],
  ['cloudsec','pentest'],['cloudsec','netsec'],
  ['react','js'],['react','ts'],['react','nodejs'],['react','fastapi'],
  ['js','ts'],['nodejs','fastapi'],['nodejs','etl'],
  ['docker','cicd'],['docker','aws'],
  ['bigquery','streamlit'],['etl','streamlit'],
  ['java','fastapi'],['cpp','ml'],['go','fastapi'],
  ['pentest','netsec'],['netsec','aws'],
]

const GROUP_COLORS:Record<string,{hue:number;label:string;icon:string}>={
  programming:{ hue:215, label:'Languages',      icon:'</>'},
  ai:         { hue:270, label:'AI & ML',         icon:'🧠'},
  cloud:      { hue:190, label:'Cloud & DevOps',  icon:'☁️'},
  security:   { hue:355, label:'Security',         icon:'🔐'},
  web:        { hue:145, label:'Web & Backend',    icon:'⚡'},
  data:       { hue:35,  label:'Data Eng.',         icon:'📊'},
}

/* ─── Physics node ───────────────────────────────────────────────────────── */
interface PhysNode {
  x:number;y:number;vx:number;vy:number
  baseX:number;baseY:number
  px:number;py:number  // previous (for inertia)
  phase:number;speed:number;ampl:number
  highlighted:boolean;dimmed:boolean;active:boolean
}

function buildLayout(W:number,H:number){
  const groups=Object.keys(GROUP_COLORS)
  const pos:Record<string,PhysNode>={}
  const cx=W/2,cy=H/2
  const ring=Math.min(W,H)*0.3

  for(let gi=0;gi<groups.length;gi++){
    const g=groups[gi]
    const gAngle=(gi/groups.length)*Math.PI*2-Math.PI/2
    const gNodes=SKILL_NODES.filter(n=>n.group===g)
    const gcx=cx+Math.cos(gAngle)*ring*0.52
    const gcy=cy+Math.sin(gAngle)*ring*0.52
    const nodeRing=gNodes.length<=3?32:50

    for(let ni=0;ni<gNodes.length;ni++){
      const angle=(ni/gNodes.length)*Math.PI*2+gAngle
      const r=gNodes.length<=1?0:nodeRing
      const bx=gcx+Math.cos(angle)*r
      const by=gcy+Math.sin(angle)*r
      pos[gNodes[ni].id]={x:bx,y:by,vx:0,vy:0,baseX:bx,baseY:by,px:bx,py:by,
        phase:Math.random()*Math.PI*2,speed:Math.random()*0.0006+0.0003,ampl:Math.random()*7+4,
        highlighted:false,dimmed:false,active:false}
    }
  }
  return pos
}

/* ─── Connections lookup ─────────────────────────────────────────────────── */
function buildConnections(){
  const c:Record<string,Set<string>>={}
  for(const n of SKILL_NODES)c[n.id]=new Set()
  for(const [a,b] of EDGES){c[a]?.add(b);c[b]?.add(a)}
  return c
}

const CONNECTIONS=buildConnections()

/* ─── Edge particle ──────────────────────────────────────────────────────── */
interface EdgeP { a:string;b:string;t:number;speed:number;size:number }

export default function SkillsNetwork(){
  const containerRef=useRef<HTMLDivElement>(null)
  const canvasRef=useRef<HTMLCanvasElement>(null)
  const inView=useInView(containerRef,{once:true,margin:'-100px'})
  const [hoveredId,setHoveredId]=useState<string|null>(null)
  const [activeInfo,setActiveInfo]=useState<{label:string;desc:string;group:string;x:number;y:number}|null>(null)
  const posRef=useRef<Record<string,PhysNode>>({})
  const hoveredRef=useRef<string|null>(null)
  const rafRef=useRef<number>(0)
  const timeRef=useRef(0)
  const edgePRef=useRef<EdgeP[]>([])
  const mouseRef=useRef({x:-999,y:-999})
  const [filter,setFilter]=useState<string|null>(null)
  const filterRef=useRef<string|null>(null)

  useEffect(()=>{hoveredRef.current=hoveredId},[hoveredId])
  useEffect(()=>{filterRef.current=filter},[filter])

  /* ── Canvas init & loop ── */
  useEffect(()=>{
    if(!inView)return
    const canvas=canvasRef.current,container=containerRef.current
    if(!canvas||!container)return
    const ctx=canvas.getContext('2d')!
    const W=container.clientWidth,H=Math.max(container.clientHeight,560)
    canvas.width=W;canvas.height=H
    posRef.current=buildLayout(W,H)

    // Seed edge particles
    edgePRef.current=[]
    for(const [a,b] of EDGES){
      if(Math.random()>0.5)continue
      edgePRef.current.push({a,b,t:Math.random(),speed:(Math.random()*0.004+0.002)*(Math.random()>0.5?1:-1),size:0})
    }

    const draw=()=>{
      timeRef.current++
      const t=timeRef.current
      ctx.clearRect(0,0,W,H)
      const hovered=hoveredRef.current
      const filt=filterRef.current
      const pos=posRef.current
      const mx=mouseRef.current.x,my=mouseRef.current.y

      /* Determine visibility */
      const activeGroup=filt??(hovered?SKILL_NODES.find(n=>n.id===hovered)?.group??null:null)
      for(const n of SKILL_NODES){
        const p=pos[n.id];if(!p)continue
        p.active=n.id===hovered
        p.highlighted=(hovered?CONNECTIONS[hovered]?.has(n.id):false)||
                      (filt?n.group===filt:false)||
                      (!hovered&&!filt)
        p.dimmed=!!hovered&&!p.active&&!CONNECTIONS[hovered]?.has(n.id)
      }

      /* Physics: gentle float + spring back to base */
      for(const n of SKILL_NODES){
        const p=pos[n.id];if(!p)continue
        // Attraction toward cursor if hovered
        if(p.active){
          p.vx+=(mx-p.x)*0.06;p.vy+=(my-p.y)*0.06
        } else if(!p.dimmed&&mx>0){
          // Very slight cursor awareness
          const dx=mx-p.x,dy=my-p.y,d=Math.sqrt(dx*dx+dy*dy)
          if(d<120){p.vx+=dx/d*0.3;p.vy+=dy/d*0.3}
        }
        // Spring to base
        const targetX=p.baseX+Math.sin(t*p.speed+p.phase)*p.ampl
        const targetY=p.baseY+Math.cos(t*p.speed*0.8+p.phase)*p.ampl
        p.vx+=(targetX-p.x)*0.04;p.vy+=(targetY-p.y)*0.04
        // Damping
        p.vx*=0.78;p.vy*=0.78
        p.px=p.x;p.py=p.y
        p.x+=p.vx;p.y+=p.vy
      }

      /* Update edge particles */
      for(const ep of edgePRef.current){
        ep.t+=ep.speed;if(ep.t>1)ep.t=0;if(ep.t<0)ep.t=1
      }

      /* ── Draw edges ── */
      for(const [a,b] of EDGES){
        const pa=pos[a],pb=pos[b];if(!pa||!pb)continue
        const hueA=GROUP_COLORS[SKILL_NODES.find(n=>n.id===a)!.group].hue
        const hueB=GROUP_COLORS[SKILL_NODES.find(n=>n.id===b)!.group].hue
        const isHighlighted=hovered&&(a===hovered||b===hovered)
        const isFiltHighlighted=filt&&(SKILL_NODES.find(n=>n.id===a)?.group===filt||SKILL_NODES.find(n=>n.id===b)?.group===filt)
        const isDimmed=(hovered||filt)&&!isHighlighted&&!isFiltHighlighted
        const alpha=isHighlighted?0.65:isFiltHighlighted?0.4:isDimmed?0.03:0.14
        const grad=ctx.createLinearGradient(pa.x,pa.y,pb.x,pb.y)
        grad.addColorStop(0,`hsla(${hueA},80%,65%,${alpha})`)
        grad.addColorStop(1,`hsla(${hueB},80%,65%,${alpha})`)
        ctx.beginPath();ctx.moveTo(pa.x,pa.y);ctx.lineTo(pb.x,pb.y)
        ctx.strokeStyle=grad;ctx.lineWidth=isHighlighted?1.5:0.7;ctx.stroke()

        // Flowing particles along highlighted edges
        if(isHighlighted||isFiltHighlighted){
          const ep=edgePRef.current.find(e=>e.a===a&&e.b===b)
          if(ep){
            const px=pa.x+(pb.x-pa.x)*ep.t,py=pa.y+(pb.y-pa.y)*ep.t
            const hue=(hueA+hueB)/2
            const g2=ctx.createRadialGradient(px,py,0,px,py,6)
            g2.addColorStop(0,`hsla(${hue},100%,85%,0.9)`);g2.addColorStop(1,'rgba(0,0,0,0)')
            ctx.beginPath();ctx.arc(px,py,6,0,Math.PI*2);ctx.fillStyle=g2;ctx.fill()
            ctx.beginPath();ctx.arc(px,py,2,0,Math.PI*2);ctx.fillStyle=`hsla(${hue},100%,95%,1)`;ctx.fill()
          }
        }
      }

      /* ── Draw nodes ── */
      for(const n of SKILL_NODES){
        const p=pos[n.id];if(!p)continue
        const hue=GROUP_COLORS[n.group].hue
        const isActive=p.active
        const isHighlighted=p.highlighted&&!isActive
        const isDimmed=p.dimmed

        const baseOpacity=isDimmed?0.12:1
        const glowR=isActive?n.size*2.2:isHighlighted?n.size*1.4:n.size*0.8
        const nodeR=isActive?n.size/2+2:n.size/3

        // Glow halo
        const grd=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,glowR)
        grd.addColorStop(0,`hsla(${hue},85%,68%,${baseOpacity*(isActive?0.55:0.22)})`)
        grd.addColorStop(0.5,`hsla(${hue},80%,65%,${baseOpacity*0.06})`)
        grd.addColorStop(1,'rgba(0,0,0,0)')
        ctx.beginPath();ctx.arc(p.x,p.y,glowR,0,Math.PI*2);ctx.fillStyle=grd;ctx.fill()

        // Active ring
        if(isActive){
          ctx.beginPath();ctx.arc(p.x,p.y,nodeR+4,0,Math.PI*2)
          ctx.strokeStyle=`hsla(${hue},90%,75%,0.6)`;ctx.lineWidth=1;ctx.stroke()
          // Pulse ring
          const pulseFactor=0.5+0.5*Math.sin(t*0.08)
          ctx.beginPath();ctx.arc(p.x,p.y,nodeR+8+pulseFactor*12,0,Math.PI*2)
          ctx.strokeStyle=`hsla(${hue},90%,75%,${0.3*(1-pulseFactor)})`;ctx.lineWidth=0.8;ctx.stroke()
        }

        // Core
        ctx.beginPath();ctx.arc(p.x,p.y,nodeR,0,Math.PI*2)
        ctx.fillStyle=`hsla(${hue},90%,${isActive?88:isDimmed?40:72}%,${baseOpacity})`;ctx.fill()

        // Label
        if(isActive||isHighlighted){
          const fontSize=isActive?12:9
          ctx.font=`${isActive?700:500} ${fontSize}px Inter, sans-serif`
          ctx.textAlign='center';ctx.textBaseline='middle'
          // Shadow
          ctx.shadowColor=`hsla(${hue},90%,60%,0.8)`;ctx.shadowBlur=isActive?12:4
          ctx.fillStyle=`hsla(${hue},80%,${isActive?95:85}%,${baseOpacity})`
          ctx.fillText(n.label,p.x,p.y+nodeR+fontSize+2)
          ctx.shadowBlur=0;ctx.textBaseline='alphabetic'
        }
      }

      rafRef.current=requestAnimationFrame(draw)
    }

    rafRef.current=requestAnimationFrame(draw)
    return()=>cancelAnimationFrame(rafRef.current)
  },[inView])

  const handleMouseMove=useCallback((e:React.MouseEvent<HTMLCanvasElement>)=>{
    const rect=canvasRef.current!.getBoundingClientRect()
    const mx=e.clientX-rect.left,my=e.clientY-rect.top
    mouseRef.current={x:mx,y:my}

    let found:string|null=null
    for(const n of SKILL_NODES){
      const p=posRef.current[n.id];if(!p)continue
      if(Math.sqrt((mx-p.x)**2+(my-p.y)**2)<n.size+4){found=n.id;break}
    }

    if(found!==hoveredRef.current){
      setHoveredId(found)
      if(found){
        const p=posRef.current[found]
        const n=SKILL_NODES.find(sk=>sk.id===found)!
        setActiveInfo({label:n.label,desc:n.desc,group:n.group,x:p.x,y:p.y})
      } else {
        setActiveInfo(null)
      }
    }
  },[])

  const handleMouseLeave=useCallback(()=>{
    mouseRef.current={x:-999,y:-999}
    setHoveredId(null);setActiveInfo(null)
  },[])

  return(
    <div ref={containerRef} className="relative" style={{height:580}}>
      {/* Legend */}
      <motion.div className="absolute top-0 left-0 right-0 flex flex-wrap justify-center gap-2 z-10"
        initial={{opacity:0,y:-8}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:0.3,duration:0.5}}>
        <button onClick={()=>setFilter(null)}
          className="text-xs px-2.5 py-1 rounded-lg transition-all"
          style={{background:filter===null?'rgba(255,255,255,0.08)':'rgba(255,255,255,0.02)',
            border:'1px solid rgba(255,255,255,0.1)',color:filter===null?'#f0f0f8':'rgba(255,255,255,0.35)',
            fontFamily:'monospace',fontSize:9,letterSpacing:'0.1em'}}>
          ALL
        </button>
        {Object.entries(GROUP_COLORS).map(([g,{hue,label}])=>(
          <button key={g} onClick={()=>setFilter(f=>f===g?null:g)}
            className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg transition-all"
            style={{background:filter===g?`hsla(${hue},80%,60%,0.15)`:`hsla(${hue},80%,60%,0.06)`,
              border:`1px solid hsla(${hue},80%,60%,${filter===g?0.4:0.18})`,
              color:filter===g?`hsl(${hue},70%,80%)`:`hsl(${hue},70%,65%)`,
              fontFamily:'monospace',fontSize:9,letterSpacing:'0.08em'}}>
            <span className="w-1.5 h-1.5 rounded-full" style={{background:`hsl(${hue},80%,65%)`}}/>
            {label}
          </button>
        ))}
      </motion.div>

      <motion.canvas ref={canvasRef} style={{width:'100%',height:'100%',cursor:hoveredId?'crosshair':'default'}}
        onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
        initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:0.2,duration:0.8}}/>

      {/* Tooltip */}
      <AnimatePresence>
        {activeInfo&&(
          <motion.div className="absolute pointer-events-none px-4 py-2.5 rounded-xl z-20"
            style={{
              left:Math.min(activeInfo.x,canvasRef.current?.clientWidth??800-180),
              top:Math.max(activeInfo.y-70,10),
              transform:'translateX(-50%)',
              background:'rgba(8,8,20,0.95)',
              border:`1px solid hsla(${GROUP_COLORS[activeInfo.group].hue},70%,60%,0.35)`,
              backdropFilter:'blur(16px)',
              boxShadow:`0 0 24px hsla(${GROUP_COLORS[activeInfo.group].hue},70%,60%,0.12)`,
              maxWidth:200,
            }}
            initial={{opacity:0,scale:0.9,y:6}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:0.9}}
            transition={{duration:0.2}}>
            <div style={{fontFamily:'monospace',fontSize:11,color:`hsl(${GROUP_COLORS[activeInfo.group].hue},70%,75%)`,letterSpacing:'0.06em',marginBottom:3}}>
              {activeInfo.label}
            </div>
            <div style={{fontSize:10,color:'rgba(255,255,255,0.45)',lineHeight:1.4}}>{activeInfo.desc}</div>
            <div style={{marginTop:5,fontSize:9,fontFamily:'monospace',color:`hsla(${GROUP_COLORS[activeInfo.group].hue},70%,60%,0.6)`,letterSpacing:'0.12em'}}>
              {GROUP_COLORS[activeInfo.group].label}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hint */}
      {!hoveredId&&!filter&&(
        <motion.p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs pointer-events-none"
          style={{color:'#2a2a3a',fontFamily:'monospace',fontSize:9,letterSpacing:'0.15em'}}
          animate={{opacity:[0.4,0.8,0.4]}} transition={{duration:3,repeat:Infinity}}>
          INTERACT WITH NODES — EXPLORE CONNECTIONS
        </motion.p>
      )}
    </div>
  )
}
