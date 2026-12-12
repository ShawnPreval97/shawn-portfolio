import { inject, track } from '@vercel/analytics'
import { calculate } from './calculator-models.js'

// Original home and service entries already inject Vercel page views.
if (document.body.classList.contains('guide')) inject()
const slug = document.querySelector('link[rel=canonical]')?.href.split('/')[3] || 'home'
const record = name => track(name, {page:slug})
document.addEventListener('click', event => {
  const a = event.target.closest('a')
  if (!a) return
  if (a.protocol === 'mailto:') record('Email link clicked')
  else if (a.hostname === 'cal.com') record('Booking link clicked')
  else if (a.hostname === 'www.linkedin.com') record('LinkedIn link clicked')
})

const form = document.querySelector('[data-calculator]')
if(form) {
  const inputs = [...form.querySelectorAll('input')]
  const output = document.querySelector('[data-answer]')
  const reset = form.querySelector('[data-reset]')
  const copy = form.querySelector('[data-copy]')
  const initial = output.innerHTML
  const status = form.querySelector('[data-status]')
  let changed = false
  function update() {
    const info = calculate(form.dataset.calculator, inputs.map(i=>i.value))
    status.textContent = ''
    copy.disabled = Boolean(info.error)
    if (info.error) {
      output.textContent = info.error
      return
    }
    if(!output.querySelector('strong')) output.innerHTML = initial
    output.querySelector('strong').textContent = info.value
    output.querySelector('p').textContent = info.note
    output.querySelectorAll('dd').forEach((d,i)=>{d.textContent = info.rows[i][1]})
    const max = Math.max(...info.bars.map(b=>b[1])) || 1
    output.querySelectorAll('i').forEach((bar,i)=>{bar.style.width = (info.bars[i][1]/max*100)+'%'})
  }
  form.addEventListener('submit',e=>e.preventDefault())
  form.addEventListener('input',()=> {
    update()
    if (!changed) { changed = true; record('Calculator edited') }
  })
  reset.onclick = ()=>{form.reset();update();inputs[0].focus()}
  copy.onclick = async ()=>{
    const values = inputs.map(i=>i.value)
    const info = calculate(form.dataset.calculator, values)
    if(info.error) return
    const fields=inputs.map((i,n)=>i.dataset.label+' = '+values[n]+(i.dataset.unit?' '+i.dataset.unit:''))
    const summary=[document.title,...fields, info.label+' = '+info.value, ...info.rows.map(r=>r.join(' = ')),info.note,location.origin+location.pathname].join('\n')
    try { await navigator.clipboard.writeText(summary); status.textContent='Summary copied.' }
    catch { status.textContent='Select the results and copy them manually.' }
  }
  update()
  reset.disabled = false
  inputs.forEach(i=>{i.disabled=false})
}
