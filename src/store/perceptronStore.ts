import {create} from 'zustand'
import type {Model,Sample,Calculation,EpochRecord} from '../engine/types'
import {initialize,learn} from '../engine/perceptron'
import {accuracy} from '../engine/training'
import {dataFor,type Gate} from '../datasets'
export type Mode='operations'|'prediction'|'training'
type State={gate:Gate;dataset:Sample[];initial:Model;model:Model;rate:number;maxEpoch:number;speed:number;mode:Mode;playing:boolean;sampleIndex:number;epoch:number;errors:number;totalErrors:number;history:EpochRecord[];trace:Calculation|null;phase:number;status:'ready'|'running'|'converged'|'limit';log:string[]}
type Actions={selectGate:(gate:Gate)=>void;setInitial:(model:Model)=>void;setDataset:(data:Sample[])=>void;setRate:(n:number)=>void;setMax:(n:number)=>void;setSpeed:(n:number)=>void;setMode:(m:Mode)=>void;setPlaying:(b:boolean)=>void;reset:()=>void;advance:()=>void;stepSample:()=>void;nextEpoch:()=>void}
const initial=initialize()
function resetFields(model:Model):Partial<State>{return {model:{weights:[...model.weights],bias:model.bias},playing:false,sampleIndex:0,epoch:0,errors:0,totalErrors:0,history:[],trace:null,phase:-1,status:'ready',log:[]}}
export const usePerceptron=create<State&Actions>((set,get)=>({
 gate:'AND',dataset:dataFor('AND'),initial,model:initial,rate:0.1,maxEpoch:50,speed:1,mode:'operations',playing:false,sampleIndex:0,epoch:0,errors:0,totalErrors:0,history:[],trace:null,phase:-1,status:'ready',log:[],
 selectGate:gate=>set(s=>{const model=initialize();return {gate,dataset:dataFor(gate),initial:model,...resetFields(model),rate:s.rate}}),
 setInitial:model=>set({initial:model,...resetFields(model)}),
 setDataset:dataset=>set({dataset,...resetFields(get().initial)}),
 setRate:rate=>set({rate,...resetFields(get().initial)}),
 setMax:maxEpoch=>set({maxEpoch,...resetFields(get().initial)}),
 setSpeed:speed=>set({speed}),setMode:mode=>set({mode,playing:false}),setPlaying:playing=>set(s=>({playing:playing&&s.status!=='converged'&&s.status!=='limit'})),
 reset:()=>set(resetFields(get().initial)),
 advance:()=>{
 const s=get();if(s.status==='converged'||s.status==='limit'||!s.dataset.length)return
 if(s.phase<0||s.phase===9){const trace=learn(s.model,s.dataset[s.sampleIndex],s.rate);set({trace,phase:0,status:'running'});return}
 const phase=s.phase+1;const c=s.trace!
 if(phase===8){set({phase,model:{weights:[...c.after.weights],bias:c.before.bias}});return}
 if(phase!==9){set({phase});return}
 const model=c.after,errors=s.errors+Math.abs(c.error),totalErrors=s.totalErrors+Math.abs(c.error)
 const ended=s.sampleIndex+1===s.dataset.length
 const epoch=s.epoch+(ended?1:0)
 const history=ended?[...s.history,{epoch,totalErrors:errors,accuracy:accuracy(model,s.dataset),weights:[...model.weights],bias:model.bias}]:s.history
 const converged=ended&&accuracy(model,s.dataset)===100
 const status=converged?'converged':ended&&epoch>=s.maxEpoch?'limit':'running'
 set({phase,model,errors:ended?0:errors,totalErrors,epoch,history,sampleIndex:ended?0:s.sampleIndex+1,status,playing:status==='running'&&s.playing,log:[`x=[${c.sample.x.join(', ')}] · predicted ${c.prediction}, target ${c.sample.y} · error ${c.error}`,...s.log].slice(0,30)})
 },
 stepSample:()=>{const s=get();if(s.status==='converged'||s.status==='limit')return; if(s.phase===-1||s.phase===9)get().advance();for(let i=0;i<10&&get().phase!==9;i++)get().advance()},
 nextEpoch:()=>{const start=get().epoch;for(let i=0;i<=get().dataset.length&&get().epoch===start&&get().status!=='limit'&&get().status!=='converged';i++)get().stepSample()}
}))
