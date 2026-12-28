import {usePerceptron} from '../store/perceptronStore'
export default function LearningRateSlider(){const {rate,setRate}=usePerceptron();return <label className="field">Learning rate <strong>{rate.toFixed(2)}</strong><input type="range" min=".01" max="1" step=".01" value={rate} onChange={e=>setRate(+e.target.value)}/></label>}
