export type Binary = 0|1
export interface Sample { x:number[]; y:Binary }
export interface Model { weights:number[]; bias:number }
export interface Calculation { sample:Sample; before:Model; contributions:number[]; sum:number; z:number; prediction:Binary; error:number; rate:number; deltas:number[]; biasDelta:number; after:Model }
export interface EpochRecord { epoch:number; totalErrors:number; accuracy:number; weights:number[]; bias:number }
