import {usePerceptron} from '../store/perceptronStore'
import MathView,{fmt} from './Math'
export const phaseNames=['Read inputs','Multiply inputs and weights','Weighted contributions','Sum contributions','Add bias','Step activation','Prediction','Calculate error','Update weights','Update bias']
export default function StepExplainer(){
 const {trace:c,phase}=usePerceptron();if(!c)return <div className="empty-explainer"><div className="empty-symbol">Σ</div><h3>Ready to experiment</h3><p>Press Next operation to inspect every calculation, or Play to animate the learning process.</p><MathView tex="z=\\sum_i w_i x_i+b" block/></div>
 const f=fmt,vec=(v:number[])=>'['+v.map(f).join(', ')+']',eq=(a:number[])=>a.map(x=>'('+f(x)+')').join('+')
 const rows=[
 {formula:'x='+vec(c.sample.x),result:'y='+c.sample.y,desc:'Read the feature values and the actual target for the current training sample.'},
 {formula:'z_i=w_i x_i',result:c.sample.x.map((x,i)=>'z_{'+(i+1)+'}=('+f(c.before.weights[i])+')('+f(x)+')='+f(c.contributions[i])).join('\\\\'),desc:'Multiply each input by its corresponding weight.'},
 {formula:'[z_1,\\ldots,z_n]='+vec(c.contributions),result:'\\text{Contributions}='+vec(c.contributions),desc:'Each input contributes a weighted value to the neuron.'},
 {formula:'s=\\sum_i z_i',result:'s='+eq(c.contributions)+'='+f(c.sum),desc:'Add all weighted contributions before applying bias.'},
 {formula:'z=s+b',result:'z='+f(c.sum)+'+('+f(c.before.bias)+')='+f(c.z),desc:'Bias shifts the decision threshold independently of the inputs.'},
 {formula:'H(z)=\\begin{cases}1&z\\geq0\\\\0&z<0\\end{cases}',result:'H('+f(c.z)+')='+c.prediction,desc:'The step function converts the weighted sum into a binary value.'},
 {formula:'\\hat y=H(z)',result:'\\hat y='+c.prediction,desc:'The neuron predicts class '+c.prediction+'.'},
 {formula:'e=y-\\hat y',result:'e='+c.sample.y+'-'+c.prediction+'='+c.error,desc:c.error===0?'The prediction is correct; no correction is needed.':'The prediction is incorrect. The sign of the error determines how the weights change.'},
 {formula:'w_i^{new}=w_i+\\eta e x_i',result:c.sample.x.map((x,i)=>'w_{'+(i+1)+'}='+f(c.before.weights[i])+'+('+f(c.rate)+')('+c.error+')('+f(x)+')='+f(c.after.weights[i])).join('\\\\'),desc:'Update each weight using the perceptron rule, not gradient backpropagation.'},
 {formula:'b^{new}=b+\\eta e',result:'b^{new}='+f(c.before.bias)+'+('+f(c.rate)+')('+c.error+')='+f(c.after.bias),desc:'Update the bias; the sample is now complete.'}
 ];const p=rows[phase]
 return <div><div className="stage-head"><span>OPERATION {phase+1} OF 10</span><span>{Math.round((phase+1)*10)}%</span></div><div className="phase-track">{phaseNames.map((_,i)=><i key={i} className={i<=phase?'done':''}/>)}</div><h3>{phaseNames[phase]}</h3><p>{p.desc}</p><div className="equation"><MathView tex={p.formula} block/></div><div className="equation substituted"><MathView tex={'\\begin{gathered}'+p.result+'\\end{gathered}'} block/></div><div className="trace-meta"><span>Input <b>{vec(c.sample.x)}</b></span><span>Target <b>{c.sample.y}</b></span><span>Prediction <b>{phase>=6?c.prediction:'—'}</b></span><span>Error <b className={phase>=7&&c.error?'red':'green'}>{phase>=7?c.error:'—'}</b></span></div></div>
}
