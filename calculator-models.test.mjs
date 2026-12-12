import assert from 'node:assert/strict'
import { calculators, calculate } from './calculator-models.js'
const expected = {
  'ad-break-even-calculator':'$48',
  'media-budget-planner':'52',
  'customer-acquisition-cost':'$250',
  'marketing-funnel-calculator':'30',
  'ab-test-calculator':'2 pp'
}
for(const [id,tool] of Object.entries(calculators)) {
  const data=tool.fields.map(f=>f.value)
  assert.equal(calculate(id,data).value,expected[id])
  tool.fields.forEach((field,i)=>{
    for(const value of [field.min-1,field.max+1,field.step/2,'','not a number',Infinity]){
      assert.ok(calculate(id,data.with(i,value)).error)
    }
  })
}
const test=(...x)=>calculate('ab-test-calculator',x)
assert.match(test(10,1,10,2).note,/Too few/)
assert.match(test(1000,0,1000,10).rows[2][1],/Undefined/)
assert.ok(test(20,21,30,20).error)
assert.match(test(2000,100,2000,140).rows[3][1],/^0.529 to 3.471 pp$/)
assert.match(test(2000,100,2000,100).note,/includes zero/)
assert.match(test(2000,140,2000,100).note,/A has the higher/)
assert.equal(calculate('marketing-funnel-calculator',[10000,4,35,25,500]).value,'35')
assert.equal(calculate('marketing-funnel-calculator',[10000,4,0,25,500]).value,'0')
assert.equal(calculate('media-budget-planner',[6000,70,100,150]).value,'54')
assert.equal(calculate('media-budget-planner',[6000,0,100,150]).value,'40')
assert.equal(calculate('media-budget-planner',[6000,100,100,150]).value,'60')
assert.ok(calculate('ad-break-even-calculator',[100,120,25,10]).error)
assert.equal(calculate('ad-break-even-calculator',[100,20,25,10]).rows[1][1],'$2')
assert.equal(calculate('customer-acquisition-cost',[0,0,0,1]).value,'$0')
