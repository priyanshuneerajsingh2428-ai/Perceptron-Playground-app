import { step } from './activation'
import type {Model} from './types'
export function forward(model:Model,x:number[]){
  if(model.weights.length!==x.length) throw new Error('Feature count does not match model')
  const contributions=model.weights.map((w,i)=>w*x[i])
  const sum=contributions.reduce((a,b)=>a+b,0)
  const z=sum+model.bias
  return {contributions,sum,z,prediction:step(z)}
}
