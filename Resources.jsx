import { calculators, calculate } from './calculator-models.js'
import { guides } from './field-guides.js'
import styles from './resource.css?raw'

const topics = {
  'creative-testing': ['Creative testing for copywriters and designers','ab-test-calculator','creative-diagnostics'],
  'marketing-attribution': ['Marketing attribution and duplicate donations','tracking-plan','crm-nurture'],
  'paid-media-planning': ['Paid media planning and lead quality','media-budget-planner','brand-search'],
  'ai-adoption-research': ['Interpreting AI adoption surveys','pricing-research','executive-brief']
}
const names = Object.fromEntries(Object.entries({...calculators,...guides}).map(([id,p])=>[id,p.title]))
for (const [id,[title]] of Object.entries(topics)) names[id]=title

function ReadingList({ ids, directory=false }) {
  return <ul className="reading">{ids.map(id=>
    <li key={id}><a href={'/'+id+'/'}><span>{names[id]}
      {directory && calculators[id] && <small>{calculators[id].heading}</small>}
    </span><span aria-hidden="true">↗</span></a></li>)}</ul>
}

function Calculator({ id }) {
  const tool=calculators[id]
  const demo=calculate(id,tool.fields.map(f=>f.value))
  const peak=Math.max(...demo.bars.map(b=>b[1]))
  return <>
    <div className="bench">
      <form data-calculator={id} autoComplete="off">
        <div className="control-head"><h2>Inputs</h2><button type="button" data-reset="" disabled>Reset example</button></div>
        {tool.fields.map((f,i)=><label key={f.label}>
          {f.label}
          <span><input type="number" aria-label={f.label+(f.unit==='%'?' (%)':f.unit?' (USD)':'')} inputMode={f.unit?'decimal':'numeric'} min={f.min} max={f.max} step={f.step} defaultValue={f.value} data-label={f.label} data-unit={f.unit} disabled required id={'field-'+i}/><b aria-hidden="true">{f.unit==='$'?'USD':f.unit}</b></span>
        </label>)}
        <button type="button" className="copy" data-copy="" disabled>Copy summary</button>
        <span role="status" data-status=""/>
      </form>
      <div className="panel" aria-live="polite" aria-atomic="true" data-answer="">
        <span>{demo.label}</span><strong>{demo.value}</strong>
        <dl>{demo.rows.map(([key,v])=><div key={key}><dt>{key}</dt><dd>{v}</dd></div>)}</dl>
        <div className="bars" aria-hidden="true">{demo.bars.map(([name,v])=>
          <div key={name}><span>{name}</span><div><i style={{width:v/peak*100+'%'}}/></div></div>)}</div>
        <p>{demo.note}</p>
      </div>
    </div>
    <noscript>Enable JavaScript to edit the sample values. The example and method are available below.</noscript>
    <p className="local">Example inputs · Calculations run in your browser. Your numbers stay on this device unless you share them.</p>
    <div className="prose"><h2>How the math works</h2><p>{tool.method}</p>
      <h2>Try this example</h2><p>{tool.example}</p>
      {id==='ab-test-calculator'&&<p>For the interval, use each group’s observed rate as a fraction. Divide the rate times one minus the rate by that group’s size. Add the two results and take the square root to get the standard error. Multiply by 100 to express it in percentage points.</p>}
      <h2>Where to go next</h2><ReadingList ids={tool.related}/>
    </div>
  </>
}

function Directory() {
  return <div className="directory">
    <section id="calculators"><h2>Five free calculators</h2><ReadingList ids={Object.keys(calculators)} directory/></section>
    <section id="guides"><h2>Practical guides</h2>
      {[
        ['Campaigns and creative',['creative-testing','creative-diagnostics','paid-media-planning','brand-search']],
        ['CRM and analytics',['tracking-plan','marketing-attribution','crm-nurture','newsletter-experiment']],
        ['Working with clients',['lead-qualification','sales-handoff','vendor-evaluation','executive-brief']],
        ['Market research',['ai-adoption-research','pricing-research']]
      ].map(([label,ids])=><div key={label}><h3>{label}</h3><ReadingList ids={ids}/></div>)}
    </section>
  </div>
}

function Resource({ slug }) {
  if (slug === 'resources') return <Directory/>
  if (calculators[slug]) return <Calculator id={slug}/>
  const guide = guides[slug]
  if (!guide) return null
  return <div className="prose">{guide.sections.map(([label,body])=><section key={label}>
    <h2>{label}</h2>{Array.isArray(body)?<ol>{body.map(s=><li key={s}>{s}</li>)}</ol>:<p>{body}</p>}
  </section>)}<h2>Related tools and guides</h2><ReadingList ids={guide.related}/></div>
}

function resourcePages() {
  const pages={
    resources:{title:'Free marketing calculators and practical guides',heading:'Tools & guides',label:'Marketing analytics',intro:'Start with a question from a campaign, a client meeting or a research project. Try the numbers, check the assumptions and take a copy of your results.',description:'Free marketing calculators and practical guides by Shawn Preval for paid media, A/B tests, CRM, client consulting and research.',art:'media-planning',collection:true,subject:'A question about your tools',invite:'Have a calculation you keep doing by hand? Tell me what decision you use it for.'}
  }
  for(const [id,item] of Object.entries({...guides,...calculators})){
    const tool=Boolean(calculators[id])
    pages[id]={...item,tool,description:item.intro,label:tool?'Free marketing tool':item.label,
      subject:item.title,invite:tool?'Tell me which assumption you’re trying to check. An example with made-up numbers is enough.':'Working through a similar question? Send me the decision you’re facing and what you’ve tried.'}
  }
  return pages
}
Resource.pages=resourcePages()
Resource.styles=styles
Resource.related=slug=>topics[slug]?<><h2>Try it yourself</h2><ReadingList ids={topics[slug].slice(1)}/></>:null
export default Resource
