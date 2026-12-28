import {describe,it,expect} from 'vitest'
import {initialize,learn} from '../src/engine/perceptron'
import {forward} from '../src/engine/prediction'
import {step} from '../src/engine/activation'
import {trainEpoch,accuracy} from '../src/engine/training'
import {dataFor} from '../src/datasets'
import {usePerceptron} from '../src/store/perceptronStore'
describe('perceptron math',()=>{
 it('initializes a configurable model',()=>expect(initialize(3,[1,2,3],4)).toEqual({weights:[1,2,3],bias:4}))
 it('calculates individual contributions, sum and biased score',()=>{const f=forward(initialize(2,[.2,.3],-.1),[1,0]);expect(f.contributions).toEqual([.2,0]);expect(f.sum).toBeCloseTo(.2);expect(f.z).toBeCloseTo(.1);expect(f.prediction).toBe(1)})
 it('applies the exact binary threshold',()=>{expect(step(-.001)).toBe(0);expect(step(0)).toBe(1);expect(step(2)).toBe(1)})
 it('updates weights and bias for an incorrect prediction',()=>{const c=learn(initialize(2,[.2,.3],-.1),{x:[1,0],y:0},.1);expect(c.error).toBe(-1);expect(c.after.weights[0]).toBeCloseTo(.1);expect(c.after.weights[1]).toBeCloseTo(.3);expect(c.after.bias).toBeCloseTo(-.2)})
 it('does not update for a correct prediction',()=>{const m=initialize();expect(learn(m,{x:[1,0],y:1},.1).after).toEqual(m)})
 for(const gate of ['AND','OR','NAND','XOR'] as const)it(gate+' convergence behavior',()=>{let m=initialize();let best=0;for(let i=1;i<=100;i++){const r=trainEpoch(m,dataFor(gate),.1,i);m=r.model;best=Math.max(best,accuracy(m,dataFor(gate)))}if(gate==='XOR')expect(best).toBeLessThan(100);else expect(best).toBe(100)})
 it('resets model and history',()=>{const s=usePerceptron.getState();s.selectGate('AND');s.nextEpoch();expect(usePerceptron.getState().epoch).toBe(1);s.reset();expect(usePerceptron.getState().epoch).toBe(0);expect(usePerceptron.getState().history).toEqual([]);expect(usePerceptron.getState().model).toEqual(initialize())})
})
