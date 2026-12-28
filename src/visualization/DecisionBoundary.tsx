import {useEffect,useRef} from 'react'
import {usePerceptron} from '../store/perceptronStore'
import {forward} from '../engine/prediction'
export default function DecisionBoundary(){
 const ref=useRef<HTMLCanvasElement>(null);const {model,dataset}=usePerceptron()
 const previous=useRef(model)
 useEffect(()=>{const el=ref.current!;let id=0;const start=performance.now(),from=previous.current;previous.current=model
 const draw=(now:number)=>{const w=el.clientWidth,h=el.clientHeight,dpr=Math.min(devicePixelRatio||1,2);el.width=w*dpr;el.height=h*dpr;const ctx=el.getContext('2d')!;ctx.scale(dpr,dpr)
 const text=getComputedStyle(el).getPropertyValue('--muted').trim(),grid=getComputedStyle(el).getPropertyValue('--border').trim()
 if(model.weights.length!==2){ctx.fillStyle=text;ctx.font='13px system-ui';ctx.textAlign='center';ctx.fillText('Decision boundary shown for two input features.',w/2,h/2);id=requestAnimationFrame(draw);return}
 const pad=35,lo=Math.min(-.5,...dataset.flatMap(s=>s.x))-.1,hi=Math.max(1.5,...dataset.flatMap(s=>s.x))+.1
 const X=(x:number)=>pad+(x-lo)/(hi-lo)*(w-2*pad),Y=(y:number)=>h-pad-(y-lo)/(hi-lo)*(h-2*pad)
 const t=Math.min(1,(now-start)/240),m={weights:model.weights.map((v,i)=>v*t+(from.weights[i]??v)*(1-t)),bias:model.bias*t+from.bias*(1-t)}
 ctx.save();ctx.beginPath();ctx.rect(pad,pad,w-2*pad,h-2*pad);ctx.clip()
 const cell=8;for(let x=pad;x<w-pad;x+=cell)for(let y=pad;y<h-pad;y+=cell){const a=lo+(x-pad)/(w-2*pad)*(hi-lo),b=lo+(h-pad-y)/(h-2*pad)*(hi-lo);ctx.fillStyle=forward(m,[a,b]).prediction?'rgba(251,146,60,.09)':'rgba(56,189,248,.09)';ctx.fillRect(x,y,cell,cell)}
 ctx.strokeStyle=grid;ctx.lineWidth=1;for(let i=0;i<=4;i++){const v=lo+(hi-lo)*i/4;ctx.beginPath();ctx.moveTo(X(v),pad);ctx.lineTo(X(v),h-pad);ctx.stroke();ctx.beginPath();ctx.moveTo(pad,Y(v));ctx.lineTo(w-pad,Y(v));ctx.stroke()}
 const [a,b]=m.weights;ctx.strokeStyle='#a78bfa';ctx.lineWidth=2.5;ctx.setLineDash([7,4]);if(Math.abs(b)>1e-9){ctx.beginPath();ctx.moveTo(X(lo),Y(-(a*lo+m.bias)/b));ctx.lineTo(X(hi),Y(-(a*hi+m.bias)/b));ctx.stroke()}else if(Math.abs(a)>1e-9){ctx.beginPath();ctx.moveTo(X(-m.bias/a),pad);ctx.lineTo(X(-m.bias/a),h-pad);ctx.stroke()}ctx.setLineDash([]);ctx.restore()
 ctx.fillStyle=text;ctx.font='11px system-ui';ctx.textAlign='center';for(let v=0;v<=1;v++){ctx.fillText(String(v),X(v),h-pad+15);ctx.fillText(String(v),pad-12,Y(v)+4)}ctx.fillText('x₁',w/2,h-5);ctx.fillText('x₂',13,20)
 dataset.forEach(s=>{const x=X(s.x[0]),y=Y(s.x[1]),correct=forward(model,s.x).prediction===s.y;ctx.beginPath();ctx.arc(x,y,11,0,Math.PI*2);ctx.fillStyle=s.y?'#fb923c':'#38bdf8';ctx.fill();ctx.strokeStyle=correct?'#34d399':'#fb7185';ctx.lineWidth=3;ctx.stroke();ctx.font='bold 11px system-ui';ctx.fillStyle='#0f172a';ctx.fillText(String(s.y),x,y+4)})
 id=requestAnimationFrame(draw)
 };id=requestAnimationFrame(draw);return()=>cancelAnimationFrame(id)},[model,dataset])
 return <canvas ref={ref} className="boundary-canvas" role="img" aria-label="Decision regions with blue class zero, orange class one and a purple decision boundary"/>
}
