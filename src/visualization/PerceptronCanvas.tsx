import {useEffect,useRef} from 'react'
import {usePerceptron} from '../store/perceptronStore'
import {fmt} from '../components/Math'
const C={blue:'#38bdf8',purple:'#a78bfa',yellow:'#facc15',green:'#34d399',red:'#fb7185',orange:'#fb923c',muted:'#94a3b8'}
export default function PerceptronCanvas(){
 const ref=useRef<HTMLCanvasElement>(null)
 const {model,trace,phase,dataset,sampleIndex,playing}=usePerceptron()
 useEffect(()=>{
 const el=ref.current!;let id=0;let start=performance.now()
 const draw=(now:number)=>{
 const dpr=Math.min(devicePixelRatio||1,2),w=el.clientWidth,h=el.clientHeight
 if(el.width!==w*dpr||el.height!==h*dpr){el.width=w*dpr;el.height=h*dpr}
 const ctx=el.getContext('2d')!;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
 const theme=getComputedStyle(el),ink=theme.getPropertyValue('--text').trim()||'#e2e8f0',surface=theme.getPropertyValue('--panel').trim()||'#172133'
 const inputs=trace?.sample.x??dataset[sampleIndex]?.x??model.weights.map(()=>0),old=trace?.before??model
 const x0=w*.10,x1=w*.52,x2=w*.74,x3=w*.92,mid=h*.47,rad=Math.min(28,w*.052),n=inputs.length
 const label=(t:string,x:number,y:number,color=ink,size=11)=>{ctx.fillStyle=color;ctx.font=`600 ${size}px system-ui`;ctx.textAlign='center';ctx.fillText(t,x,y)}
 const node=(x:number,y:number,value:string,col:string,active:boolean)=>{ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.fillStyle=active?col+'30':surface;ctx.fill();ctx.lineWidth=active?2.5:1.5;ctx.strokeStyle=col;ctx.stroke();label(value,x,y+4,active?col:ink,Math.min(13,w*.026))}
 const line=(ax:number,ay:number,bx:number,by:number,col:string,active:boolean,strength=1)=>{ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.strokeStyle=col;ctx.globalAlpha=active?Math.min(1,.55+Math.abs(strength)*.45):.30;ctx.lineWidth=active?2.5:1.2;ctx.stroke();ctx.globalAlpha=1;if(active&&playing){const t=((now-start)/800)%1;ctx.beginPath();ctx.arc(ax+(bx-ax)*t,ay+(by-ay)*t,4,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}}
 inputs.forEach((x,i)=>{const y=36+(h-90)*(i+.5)/n;const color=phase>=8?C.orange:C.purple;line(x0+rad,y,x1-rad,mid,color,phase>=1&&phase<=3||phase>=8,trace?.contributions[i]);node(x0,y,fmt(x),C.blue,phase>=0&&phase<=2);label('x'+(i+1),x0,y-rad-8,C.blue);const wt=phase>=8?model.weights[i]:old.weights[i];label('w'+(i+1)+'='+fmt(wt),w*.30,y+(mid-y)*.32-8,color,Math.min(11,w*.023));if(trace&&phase>=2)label(fmt(trace.contributions[i]),w*.36,y+(mid-y)*.59+12,C.purple,10)})
 line(x1+rad,mid,x2-rad,mid,C.yellow,phase>=3&&phase<=5);line(x2+rad,mid,x3-rad,mid,C.green,phase>=6)
 node(x1,mid,trace&&phase>=4?fmt(trace.z):trace&&phase>=3?fmt(trace.sum):'Σ',C.yellow,phase>=3&&phase<=4);node(x2,mid,'H(z)',C.purple,phase===5);node(x3,mid,trace&&phase>=6?String(trace.prediction):'?',trace&&phase>=7&&trace.error!==0?C.red:C.green,phase>=6)
 label('SUM',x1,mid-rad-12,C.muted);label('STEP',x2,mid-rad-12,C.muted);label('OUTPUT',x3,mid-rad-12,C.muted)
 label('bias '+fmt(model.bias),x1,mid+rad+22,C.yellow);if(trace&&phase>=7)label('error '+fmt(trace.error),x3,mid+rad+22,trace.error?C.red:C.green)
 id=requestAnimationFrame(draw)
 };id=requestAnimationFrame(draw);return()=>cancelAnimationFrame(id)
 },[model,trace,phase,dataset,sampleIndex,playing])
 return <canvas ref={ref} className="network-canvas" role="img" aria-label="Animated perceptron network: inputs, weights, summation, step activation and output"/>
}
