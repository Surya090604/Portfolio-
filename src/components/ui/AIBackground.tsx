import { useEffect, useRef } from 'react'

/* ─── Types ─────────────────────────────────────────────────────────────── */
interface AINode { x:number;y:number;baseX:number;baseY:number;radius:number;hue:number;phase:number;speed:number;amplX:number;amplY:number;brightness:number }
interface EdgeParticle { a:number;b:number;t:number;speed:number;size:number;hue:number }
interface WorldObject { type:'cube'|'satellite'|'ring'|'cluster';x:number;y:number;size:number;hue:number;angle:number;speed:number;orbitR:number;orbitCX:number;orbitCY:number;pulse:number }

const clamp=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v))

/* ─── Section themes ─────────────────────────────────────────────────────── */
const THEMES:Record<string,{hue1:number;hue2:number}>={
  home:{hue1:215,hue2:265},about:{hue1:200,hue2:240},experience:{hue1:260,hue2:310},
  projects:{hue1:195,hue2:235},research:{hue1:250,hue2:290},skills:{hue1:185,hue2:250},
  certifications:{hue1:175,hue2:215},achievements:{hue1:35,hue2:55},contact:{hue1:200,hue2:260},
}

function getSection(){
  const ids=['contact','achievements','certifications','skills','research','projects','experience','about','home']
  for(const id of ids){
    const el=document.getElementById(id);if(!el)continue
    const r=el.getBoundingClientRect()
    if(r.top<=window.innerHeight*0.5&&r.bottom>=0)return id
  }
  return'home'
}

export default function AIBackground(){
  const canvasRef=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return
    const ctx=canvas.getContext('2d',{alpha:true})!
    let raf:number,nodes:AINode[]=[],adj:[number,number][]=[]=[],particles:EdgeParticle[]=[],worldObjects:WorldObject[]=[]
    let mouse={x:0.5,y:0.5},targetMouse={x:0.5,y:0.5},prevMouse={x:0.5,y:0.5}
    let time=0,hue1=215,hue2=265,targetHue1=215,targetHue2=265

    const CONNECT=200,PMIN=0.0004,PMAX=0.002

    /* ── Init nodes ── */
    const init=()=>{
      const W=canvas.width,H=canvas.height
      const count=clamp(Math.floor(W*H/13000),55,115)
      nodes=Array.from({length:count},()=>{
        const x=Math.random()*W,y=Math.random()*H
        return{x,y,baseX:x,baseY:y,radius:Math.random()*1.8+0.5,hue:Math.random()>0.55?215:265,
          phase:Math.random()*Math.PI*2,speed:Math.random()*0.0007+0.0003,
          amplX:Math.random()*22+8,amplY:Math.random()*22+8,brightness:Math.random()*25+55}
      })
      adj=[]
      for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
        const dx=nodes[i].baseX-nodes[j].baseX,dy=nodes[i].baseY-nodes[j].baseY
        if(Math.sqrt(dx*dx+dy*dy)<CONNECT)adj.push([i,j])
      }
      particles=[]
      for(const [a,b] of adj){
        if(Math.random()>0.45)continue
        particles.push({a,b,t:Math.random(),speed:Math.random()*(PMAX-PMIN)+PMIN,size:Math.random()*1.4+0.6,hue:nodes[a].hue})
      }

      /* ── World objects ── */
      worldObjects=[]
      const W2=W/2,H2=H/2

      // Data cubes (floating geometric shapes)
      for(let i=0;i<8;i++){
        const angle=Math.random()*Math.PI*2
        const orbitR=Math.min(W,H)*0.25+Math.random()*Math.min(W,H)*0.25
        worldObjects.push({type:'cube',x:0,y:0,size:8+Math.random()*12,hue:210+Math.random()*60,
          angle:Math.random()*Math.PI*2,speed:(Math.random()*0.0003+0.0001)*(Math.random()>0.5?1:-1),
          orbitR,orbitCX:W2+(Math.random()-0.5)*W*0.3,orbitCY:H2+(Math.random()-0.5)*H*0.3,pulse:Math.random()*Math.PI*2})
      }
      // Orbital rings
      for(let i=0;i<4;i++){
        worldObjects.push({type:'ring',x:W2,y:H2,size:60+Math.random()*80,hue:215+i*15,
          angle:Math.random()*Math.PI*2,speed:0.0002+Math.random()*0.0002,
          orbitR:0,orbitCX:Math.random()*W,orbitCY:Math.random()*H,pulse:Math.random()*Math.PI*2})
      }
      // Satellite nodes
      for(let i=0;i<6;i++){
        const orbitR=Math.min(W,H)*0.12+Math.random()*Math.min(W,H)*0.08
        worldObjects.push({type:'satellite',x:0,y:0,size:4+Math.random()*6,hue:260+Math.random()*40,
          angle:Math.random()*Math.PI*2,speed:(0.001+Math.random()*0.001)*(Math.random()>0.5?1:-1),
          orbitR,orbitCX:Math.random()*W,orbitCY:Math.random()*H,pulse:Math.random()*Math.PI*2})
      }
    }

    /* ── Draw world object ── */
    const drawCube=(ctx:CanvasRenderingContext2D,x:number,y:number,s:number,hue:number,angle:number,alpha:number)=>{
      ctx.save();ctx.translate(x,y);ctx.rotate(angle)
      ctx.strokeStyle=`hsla(${hue},80%,65%,${alpha})`;ctx.lineWidth=0.8
      const h=s*0.6
      // Front face
      ctx.strokeRect(-s/2,-h/2,s,h)
      // Top parallelogram
      ctx.beginPath();ctx.moveTo(-s/2,-h/2);ctx.lineTo(-s/2+s*0.3,-h/2-h*0.4)
      ctx.lineTo(s/2+s*0.3,-h/2-h*0.4);ctx.lineTo(s/2,-h/2);ctx.stroke()
      // Right face
      ctx.beginPath();ctx.moveTo(s/2,-h/2);ctx.lineTo(s/2+s*0.3,-h/2-h*0.4)
      ctx.lineTo(s/2+s*0.3,h/2-h*0.4);ctx.lineTo(s/2,h/2);ctx.stroke()
      ctx.restore()
    }

    /* ── Main draw loop ── */
    const draw=()=>{
      time++
      prevMouse={...mouse}
      mouse.x+=(targetMouse.x-mouse.x)*0.05
      mouse.y+=(targetMouse.y-mouse.y)*0.05

      // Theme blend
      const section=getSection(),theme=THEMES[section]??THEMES.home
      targetHue1=theme.hue1;targetHue2=theme.hue2
      hue1+=(targetHue1-hue1)*0.012;hue2+=(targetHue2-hue2)*0.012

      ctx.clearRect(0,0,canvas.width,canvas.height)
      const W=canvas.width,H=canvas.height
      const offX=(mouse.x-0.5)*28,offY=(mouse.y-0.5)*18

      const mx=mouse.x*W,my=mouse.y*H

      /* ── World objects ── */
      for(const obj of worldObjects){
        obj.angle+=obj.speed;obj.pulse+=0.025
        if(obj.type==='cube'||obj.type==='satellite'){
          obj.x=obj.orbitCX+Math.cos(obj.angle)*obj.orbitR
          obj.y=obj.orbitCY+Math.sin(obj.angle)*obj.orbitR
        }
        const pulseFactor=0.7+Math.sin(obj.pulse)*0.3
        const alpha=pulseFactor*0.25

        if(obj.type==='cube'){
          drawCube(ctx,obj.x+offX*0.3,obj.y+offY*0.3,obj.size,obj.hue,obj.angle*0.5,alpha*0.6)
          // Glow
          const g=ctx.createRadialGradient(obj.x+offX*0.3,obj.y+offY*0.3,0,obj.x+offX*0.3,obj.y+offY*0.3,obj.size*2)
          g.addColorStop(0,`hsla(${obj.hue},80%,65%,${alpha*0.3})`);g.addColorStop(1,'rgba(0,0,0,0)')
          ctx.beginPath();ctx.arc(obj.x+offX*0.3,obj.y+offY*0.3,obj.size*2,0,Math.PI*2);ctx.fillStyle=g;ctx.fill()
        }else if(obj.type==='ring'){
          ctx.save();ctx.translate(obj.orbitCX+offX*0.15,obj.orbitCY+offY*0.15)
          ctx.rotate(obj.angle)
          ctx.strokeStyle=`hsla(${obj.hue},70%,60%,${alpha*0.4})`;ctx.lineWidth=0.6
          ctx.setLineDash([4,8]);ctx.beginPath();ctx.arc(0,0,obj.size,0,Math.PI*2);ctx.stroke()
          ctx.setLineDash([]);ctx.restore()
        }else if(obj.type==='satellite'){
          const sx=obj.x+offX*0.5,sy=obj.y+offY*0.5
          ctx.beginPath();ctx.arc(sx,sy,obj.size*0.5,0,Math.PI*2)
          ctx.fillStyle=`hsla(${obj.hue},85%,70%,${alpha})`;ctx.fill()
          // Solar panel lines
          ctx.strokeStyle=`hsla(${obj.hue},80%,65%,${alpha*0.8})`;ctx.lineWidth=0.6
          ctx.beginPath();ctx.moveTo(sx-obj.size*1.5,sy);ctx.lineTo(sx+obj.size*1.5,sy);ctx.stroke()
          ctx.beginPath();ctx.moveTo(sx-obj.size*1.5,sy-obj.size*0.4);ctx.lineTo(sx-obj.size*1.5,sy+obj.size*0.4);ctx.stroke()
          ctx.beginPath();ctx.moveTo(sx+obj.size*1.5,sy-obj.size*0.4);ctx.lineTo(sx+obj.size*1.5,sy+obj.size*0.4);ctx.stroke()
        }
      }

      ctx.save();ctx.translate(offX,offY)

      /* ── Update node positions + cursor attraction ── */
      for(const n of nodes){
        n.x=n.baseX+Math.sin(time*n.speed+n.phase)*n.amplX
        n.y=n.baseY+Math.cos(time*n.speed*0.7+n.phase)*n.amplY
        n.hue+=(((nodes.indexOf(n)%2===0)?hue1:hue2)-n.hue)*0.018
        const dx=mx-offX-n.x,dy=my-offY-n.y,d=Math.sqrt(dx*dx+dy*dy)
        if(d<140&&d>0){const pull=(1-d/140)*10;n.x+=dx/d*pull;n.y+=dy/d*pull}
      }

      /* ── Edges ── */
      for(const [a,b] of adj){
        const na=nodes[a],nb=nodes[b]
        const dx=na.x-nb.x,dy=na.y-nb.y,dist=Math.sqrt(dx*dx+dy*dy)
        if(dist>CONNECT+30)continue
        const alpha=clamp((1-dist/(CONNECT+30))*0.17,0,0.17)
        const grad=ctx.createLinearGradient(na.x,na.y,nb.x,nb.y)
        grad.addColorStop(0,`hsla(${na.hue},75%,${na.brightness}%,${alpha})`)
        grad.addColorStop(0.5,`hsla(${(na.hue+nb.hue)/2},80%,70%,${alpha*1.5})`)
        grad.addColorStop(1,`hsla(${nb.hue},75%,${nb.brightness}%,${alpha})`)
        ctx.beginPath();ctx.moveTo(na.x,na.y);ctx.lineTo(nb.x,nb.y)
        ctx.strokeStyle=grad;ctx.lineWidth=0.7;ctx.stroke()
      }

      /* ── Edge particles ── */
      for(const p of particles){
        p.t+=p.speed;if(p.t>1)p.t=0
        const na=nodes[p.a],nb=nodes[p.b]
        const px=na.x+(nb.x-na.x)*p.t,py=na.y+(nb.y-na.y)*p.t
        const hue=p.t<0.5?na.hue:nb.hue
        const grd=ctx.createRadialGradient(px,py,0,px,py,p.size*5)
        grd.addColorStop(0,`hsla(${hue},95%,78%,0.8)`);grd.addColorStop(0.4,`hsla(${hue},90%,70%,0.25)`);grd.addColorStop(1,'rgba(0,0,0,0)')
        ctx.beginPath();ctx.arc(px,py,p.size*5,0,Math.PI*2);ctx.fillStyle=grd;ctx.fill()
        ctx.beginPath();ctx.arc(px,py,p.size*0.9,0,Math.PI*2);ctx.fillStyle=`hsla(${hue},100%,92%,0.95)`;ctx.fill()
      }

      /* ── Nodes ── */
      for(const n of nodes){
        const grd=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.radius*8)
        grd.addColorStop(0,`hsla(${n.hue},80%,${n.brightness}%,0.4)`)
        grd.addColorStop(0.5,`hsla(${n.hue},75%,${n.brightness}%,0.12)`)
        grd.addColorStop(1,`hsla(${n.hue},70%,${n.brightness}%,0)`)
        ctx.beginPath();ctx.arc(n.x,n.y,n.radius*8,0,Math.PI*2);ctx.fillStyle=grd;ctx.fill()
        ctx.beginPath();ctx.arc(n.x,n.y,n.radius,0,Math.PI*2);ctx.fillStyle=`hsla(${n.hue},90%,80%,0.9)`;ctx.fill()
      }

      /* ── CURSOR LIGHTNING — electric arcs to nearby nodes ── */
      const cmx=mx-offX,cmy=my-offY
      for(const n of nodes){
        const dx=cmx-n.x,dy=cmy-n.y,d=Math.sqrt(dx*dx+dy*dy)
        if(d>180||d<2)continue
        const intensity=Math.max(0,1-d/180)
        if(intensity<0.05)continue

        // Draw jagged lightning arc
        ctx.save()
        ctx.globalAlpha=intensity*0.7
        ctx.strokeStyle=`hsla(${n.hue},100%,85%,1)`
        ctx.lineWidth=0.6+intensity*0.8
        ctx.shadowColor=`hsla(${n.hue},100%,80%,0.8)`
        ctx.shadowBlur=6+intensity*8
        ctx.setLineDash([])
        ctx.beginPath()
        ctx.moveTo(n.x,n.y)
        // Jagged path
        const segments=4
        for(let s=1;s<segments;s++){
          const t=s/segments
          const midX=n.x+(cmx-n.x)*t+(Math.random()-0.5)*(1-intensity)*20
          const midY=n.y+(cmy-n.y)*t+(Math.random()-0.5)*(1-intensity)*20
          ctx.lineTo(midX,midY)
        }
        ctx.lineTo(cmx,cmy)
        ctx.stroke()
        ctx.globalAlpha=1;ctx.shadowBlur=0
        ctx.restore()

        // Particle traveling along arc
        const tp=(time*0.015*n.speed*1000)%1
        const arcX=n.x+(cmx-n.x)*tp,arcY=n.y+(cmy-n.y)*tp
        ctx.beginPath();ctx.arc(arcX,arcY,1.5*intensity,0,Math.PI*2)
        ctx.fillStyle=`hsla(${n.hue},100%,92%,${intensity*0.9})`;ctx.fill()
      }

      /* ── Cursor glow ── */
      const cg=ctx.createRadialGradient(cmx,cmy,0,cmx,cmy,90)
      cg.addColorStop(0,`hsla(${hue1},80%,65%,0.07)`);cg.addColorStop(1,'rgba(0,0,0,0)')
      ctx.beginPath();ctx.arc(cmx,cmy,90,0,Math.PI*2);ctx.fillStyle=cg;ctx.fill()

      ctx.restore()

      // Pulse ring burst
      if(time%240===0){
        const idx=Math.floor(Math.random()*nodes.length);const n=nodes[idx]
        pulseRing(ctx,n.x+offX,n.y+offY,n.hue)
      }

      raf=requestAnimationFrame(draw)
    }

    const pulseRing=(c:CanvasRenderingContext2D,x:number,y:number,hue:number)=>{
      let r=5,alpha=0.6
      const step=()=>{
        c.beginPath();c.arc(x,y,r,0,Math.PI*2)
        c.strokeStyle=`hsla(${hue},90%,75%,${alpha})`;c.lineWidth=0.9;c.stroke()
        r+=2.8;alpha*=0.8;if(r<55)requestAnimationFrame(step)
      }
      step()
    }

    const onMove=(e:MouseEvent)=>{targetMouse.x=e.clientX/window.innerWidth;targetMouse.y=e.clientY/window.innerHeight}
    const resize=()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight;init()}
    resize()
    window.addEventListener('resize',resize);window.addEventListener('mousemove',onMove)
    raf=requestAnimationFrame(draw)
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('mousemove',onMove)}
  },[])

  return <canvas ref={canvasRef} style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',zIndex:0,pointerEvents:'none',opacity:0.82}} aria-hidden="true"/>
}
