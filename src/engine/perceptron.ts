import type {Model,Sample,Calculation} from './types'
import {forward} from './prediction'
export function initialize(count=2,weights?:number[],bias=-0.1):Model{
  if(!Number.isInteger(count)||count<1||weights&&weights.length!==count)throw new Error('Invalid feature count')
  return {weights:weights?[...weights]:Array.from({length:count},(_,i)=>i%2===0?0.2:0.3),bias}
}
export function learn(model:Model,sample:Sample,rate:number):Calculation{
  const f=forward(model,sample.x),error=sample.y-f.prediction
  const deltas=sample.x.map(x=>rate*error*x),biasDelta=rate*error
  return {sample,before:{weights:[...model.weights],bias:model.bias},...f,error,rate,deltas,biasDelta,after:{weights:model.weights.map((w,i)=>w+deltas[i]),bias:model.bias+biasDelta}}
}
