import {usePerceptron} from '../store/perceptronStore'
import {fmt} from '../components/Math'
export default function WeightVisualization(){const {model,trace,phase}=usePerceptron();return <div className="weight-grid">{model.weights.map((w,i)=><div key={i}><span className="purple">w{i+1}</span><strong>{fmt(w)}</strong><small>{trace&&phase>=8?'Δ '+fmt(trace.deltas[i]):'Weight'}</small></div>)}<div><span className="yellow">b</span><strong>{fmt(model.bias)}</strong><small>{trace&&phase===9?'Δ '+fmt(trace.biasDelta):'Bias'}</small></div></div>}
