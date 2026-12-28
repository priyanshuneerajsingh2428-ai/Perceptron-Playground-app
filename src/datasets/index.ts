import type {Sample,Binary} from '../engine/types'
export const gates=['AND','OR','NAND','XOR','Custom'] as const
export type Gate=typeof gates[number]
const bits=[[0,0],[0,1],[1,0],[1,1]]
export const dataFor=(gate:Gate):Sample[]=>bits.map(x=>({x:[...x],y:(gate==='AND'?x[0]&x[1]:gate==='OR'?x[0]|x[1]:gate==='NAND'?1-(x[0]&x[1]):x[0]^x[1]) as Binary}))
export const explanations:Record<Gate,string>={AND:'Output 1 only when both inputs are 1.',OR:'Output 1 when either input is 1.',NAND:'Output 0 only when both inputs are 1.',XOR:'Output 1 when inputs differ. No single straight line separates these classes.',Custom:'Create your own samples and explore whether the classes are separable.'}
