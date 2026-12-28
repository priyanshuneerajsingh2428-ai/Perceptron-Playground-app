import {usePerceptron} from '../store/perceptronStore'
import {gates,explanations} from '../datasets'
export default function DatasetSelector(){const {gate,selectGate}=usePerceptron();return <><div className="section-label">DATASET</div><div className="gate-grid">{gates.map(g=><button key={g} className={gate===g?'selected':''} onClick={()=>selectGate(g)}>{g}</button>)}</div><p className="hint">{explanations[gate]}</p></>}
