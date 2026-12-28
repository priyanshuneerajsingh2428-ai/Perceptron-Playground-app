import katex from 'katex'
export const fmt=(n:number)=>Number(n.toFixed(5)).toString()
export default function Math({tex,block=false}:{tex:string;block?:boolean}){return <span className={block?'math-block':'math-inline'} dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{throwOnError:false,displayMode:block,output:'htmlAndMathml'})}}/>}
