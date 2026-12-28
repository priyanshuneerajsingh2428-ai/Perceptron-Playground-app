import {useEffect,useRef} from 'react'
import {Chart,registerables} from 'chart.js'
import type {EpochRecord} from '../engine/types'
Chart.register(...registerables)
export default function TrainingTrends({history,initialAccuracy,currentAccuracy,theme}:{history:EpochRecord[];initialAccuracy:number;currentAccuracy:number;theme:string}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const muted=theme==='light'?'#526780':'#9baec5';const c=new Chart(ref.current!,{type:'line',data:{labels:['Start',...history.map(h=>String(h.epoch))],datasets:[{label:'Accuracy %',data:[initialAccuracy,...history.map(h=>h.accuracy)],borderColor:'#38bdf8',backgroundColor:'#38bdf820',fill:true,tension:.25,yAxisID:'accuracy',pointRadius:history.length>35?0:3},{label:'Mistakes per epoch',data:[null,...history.map(h=>h.totalErrors)],borderColor:'#fb923c',tension:.25,yAxisID:'mistakes',pointRadius:history.length>35?0:3}]},options:{responsive:true,maintainAspectRatio:false,animation:false,interaction:{mode:'index',intersect:false},plugins:{legend:{labels:{color:muted,usePointStyle:true}}},scales:{x:{title:{display:true,text:'Epoch',color:muted},ticks:{color:muted,maxTicksLimit:9},grid:{display:false}},accuracy:{min:0,max:100,position:'left',ticks:{color:muted,callback:v=>v+'%'},grid:{color:'#94a3b822'}},mistakes:{min:0,position:'right',ticks:{color:muted,precision:0},grid:{drawOnChartArea:false}}}}});return()=>c.destroy()},[history,initialAccuracy,theme])
 return <div className="dash-trend"><canvas ref={ref} aria-label="Line chart of training accuracy and mistakes per epoch"/>{history.length===0&&<div className="dash-chart-hint">Train the model to see the learning curve. Current accuracy: {currentAccuracy.toFixed(0)}%.</div>}</div>
}
