import MathView from './Math'
export const concepts=[
['What is a perceptron?','A perceptron is a binary classifier that predicts one of two classes using a weighted combination of inputs and a threshold.'],
['History of the perceptron','The perceptron dates to the 1950s, when researchers began exploring learning machines.'],
['Frank Rosenblatt','Frank Rosenblatt developed the perceptron as a model of learning inspired by simplified biological neurons.'],
['Structure','Inputs feed weighted connections. A summation node adds their contributions and bias, then a step activation produces a class.'],
['Weights and bias','A weight controls the influence of an input; a positive weight increases the score for a positive input. Bias shifts the threshold.'],
['Weighted sum','Multiply each input by its weight, add the products, then add the bias.'],
['Step activation','A nonnegative score predicts class 1; a negative score predicts class 0. The step is discontinuous at zero.'],
['Learning rule','Compare the target with the prediction. If they differ, adjust each weight by learning rate × error × input and bias by learning rate × error.'],
['Epoch and convergence','An epoch is one pass through the training set. Convergence here means all samples are classified correctly after an epoch.'],
['Linear separability','If a single line (or hyperplane in more dimensions) separates the classes, a perceptron can represent that separation.'],
['Limitations','XOR has opposite corners in the same class. A single linear boundary cannot separate XOR. Training may cycle or reach the epoch limit.'],
['Single-layer vs multilayer','A multilayer neural network uses hidden layers and nonlinear activations to represent nonlinear patterns. Its training generally uses differentiable losses and backpropagation; the perceptron update is different.']
]
export default function ConceptAccordion(){return <div className="concepts">{concepts.map(([q,a],i)=><details key={q}><summary>{q}</summary><p>{a}</p>{i===5&&<MathView tex="z=\\sum_i w_ix_i+b" block/>}{i===7&&<MathView tex="w_i'=w_i+\\eta(y-\\hat y)x_i" block/>}</details>)}</div>}
