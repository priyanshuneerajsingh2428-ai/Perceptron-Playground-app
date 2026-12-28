import {it,expect} from 'vitest'
import {learn,initialize} from '../src/engine/perceptron'
import {usePerceptron} from '../src/store/perceptronStore'
it('applies the update independently to each feature',()=>{const c=learn(initialize(3,[0,0,0],-1),{x:[2,-1,0],y:1},.2);expect(c.deltas).toEqual([.4,-.2,0]);expect(c.biasDelta).toBe(.2);expect(c.after.bias).toBeCloseTo(-.8)})
it('commits weights and bias at separate animation phases',()=>{const s=usePerceptron.getState();s.selectGate('AND');s.setInitial(initialize(2,[.2,.3],.1));for(let i=0;i<=8;i++)s.advance();expect(usePerceptron.getState().phase).toBe(8);expect(usePerceptron.getState().model.bias).toBe(.1);s.advance();expect(usePerceptron.getState().model.bias).toBeCloseTo(0);expect(usePerceptron.getState().totalErrors).toBe(1)})
