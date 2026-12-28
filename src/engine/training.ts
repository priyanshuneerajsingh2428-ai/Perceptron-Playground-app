import type {Model,Sample,EpochRecord} from './types'
import {learn} from './perceptron'
import {forward} from './prediction'
export function accuracy(model:Model,dataset:Sample[]){return dataset.length?100*dataset.filter(s=>forward(model,s.x).prediction===s.y).length/dataset.length:0}
export function trainEpoch(model:Model,dataset:Sample[],rate:number,epoch=1){
 let current=model,totalErrors=0
 const history=dataset.map(sample=>{const c=learn(current,sample,rate);current=c.after;totalErrors+=Math.abs(c.error);return c})
 const record:EpochRecord={epoch,totalErrors,accuracy:accuracy(current,dataset),weights:[...current.weights],bias:current.bias}
 return {model:current,record,history}
}
