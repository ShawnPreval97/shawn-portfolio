// Shared between the static examples and the live calculator.
const fmt = (n, digits = 2) => {
  if (n !== 0 && Math.abs(n) < .005) return n.toExponential(2)
  return n.toLocaleString('en-US', { maximumFractionDigits: digits })
}
const usd = n => (n < 0 ? '−' : '') + '$' + fmt(Math.abs(n))
const pct = n => fmt(n) + '%'
const field = (label, value, unit = '$', min = 0, max = unit === '%' ? 100 : 1000000000) =>
  ({ label, value, min, max, step: unit ? 0.01 : 1, unit })
const counts = (label, value, min = 0) => field(label, value, '', min)
const result = (label, value, rows, note, bars) => ({ label, value, rows, note, bars })

export const calculators = {
  'ad-break-even-calculator': {
    title: 'Advertising break-even calculator',
    heading: 'What can I afford to pay for a lead?',
    intro: 'Work backward from a sale to the most you could spend on each lead or click before the first purchase stops covering your advertising.',
    fields: [field('Revenue per sale',400,'$',.01),field('Variable cost per sale',160),field('Leads that buy',20,'%'),field('Clicks that become leads',5,'%')],
    compute: ([price,cost,close,rate]) => {
      if (cost >= price) return {error:'Variable costs already use up the sale. There is no positive first-sale ad budget at this margin.'}
      const margin=price-cost, lead=margin*close/100
      return result('Break-even cost per lead',usd(lead),[
        ['Contribution per sale',usd(margin)],['Break-even cost per click',usd(lead*rate/100)],['Break-even return on ad spend',fmt(price/margin,3)+'×']
      ],!close||!rate?'With a zero conversion rate at either step, paid clicks bring in no sales.':'Allow room below these ceilings for overhead and profit. This assumes the same sales mix and no repeat purchases.',[['Variable cost',cost],['Available before ads',margin]])
    },
    method:'Subtract the variable cost of fulfilling one sale from its revenue. Multiply that contribution by the share of leads that buy, then by the share of clicks that become leads. Each step converts a sale into the expected value of the previous step.',
    example:'A $400 sale with $160 in variable costs leaves $240. If one in five leads buys, each lead supports $48 of ad spend. With five leads per 100 clicks, the ceiling is $2.40 per click. A bid above that needs a better margin or conversion rate.',
    related:['customer-acquisition-cost','paid-media-planning','lead-qualification']
  },
  'media-budget-planner': {
    title:'Media budget allocation planner',
    heading:'How should I split a media budget?',
    intro:'Move spend between paid search and paid social. Compare the qualified leads you expect from each channel at the costs you enter.',
    fields:[field('Monthly budget',6000,'$',.01),field('Share for search',60,'%'),field('Search cost per qualified lead',100,'$',.01),field('Social cost per qualified lead',150,'$',.01)],
    compute: ([budget,share,searchCost,socialCost]) => {
      const search=Math.round(budget*share)/100, social=Math.round((budget-search)*100)/100
      const a=search/searchCost, b=social/socialCost
      return result('Expected qualified leads',fmt(a+b),[
        ['Search',usd(search)+' · '+fmt(a)+' leads'],['Social',usd(social)+' · '+fmt(b)+' leads'],['Blended cost per qualified lead',usd(budget/(a+b))]
      ],'Expected counts can be fractional. This scenario holds channel costs constant as spending changes.',[['Search budget',search],['Social budget',social]])
    },
    method:'Allocate the search share first and give social the remainder. Divide each channel’s budget by its cost per qualified lead. Add the two lead estimates, then divide total spend by that sum for a blended cost.',
    example:'At a 60% search allocation, $6,000 buys an estimated 36 qualified search leads and 16 qualified social leads. Change search to 70% and the total rises from 52 to 54. Before moving the money, check whether the extra search traffic is available at the same cost.',
    related:['paid-media-planning','brand-search','lead-qualification']
  },
  'customer-acquisition-cost': {
    title:'Customer acquisition cost calculator',
    heading:'What does a new customer cost?',
    intro:'Compare ad spend per customer with a broader acquisition cost that includes sales time, creative work and software.',
    fields:[field('Paid media spend',4800),field('Sales and marketing labor',2100),field('Other acquisition costs',600),counts('New customers won',30,1)],
    compute: ([ads,labor,other,n]) => {
      const total=ads+labor+other
      return result('Blended acquisition cost',usd(total/n),[['Total acquisition spend',usd(total)],['Ads alone per customer',usd(ads/n)],['Other costs per customer',usd((labor+other)/n)]],
        'Count each new customer once. Use the same group and acquisition period for costs and customers.',[['Ads',ads],['Labor',labor],['Other',other]])
    },
    method:'Add the costs of winning new business and divide by the number of first-time customers those costs helped acquire. Allocate shared staff time consistently and exclude costs already counted elsewhere. If deals take months to close, match expenses to the customers they helped win.',
    example:'Dividing $4,800 in spend by 30 customers gives $160. Include $2,100 of labor and $600 of other costs and the figure becomes $250. If the team also closed renewals, keep those out of the denominator.',
    related:['ad-break-even-calculator','sales-handoff','media-budget-planner']
  },
  'marketing-funnel-calculator': {
    title:'Marketing funnel simulator',
    heading:'What would one better step change?',
    intro:'Trace a group of visitors through inquiry, booking and purchase. Change one rate at a time to see what a better follow-up process could be worth.',
    fields:[counts('Unique visitors',10000,1),field('Visitors who inquire',4,'%'),field('Inquiries that book',30,'%'),field('Bookings that buy',25,'%'),field('Revenue per sale',500)],
    compute: ([n,inquiry,book,win,price]) => {
      const leads=n*inquiry/100, calls=leads*book/100, sales=calls*win/100
      return result('Expected sales',fmt(sales),[['Inquiries',fmt(leads)],['Bookings',fmt(calls)],['Visitor-to-sale rate',pct(sales/n*100)],['Gross revenue',usd(sales*price)]],
        'Each percentage applies only to the previous step. Expected counts can include fractions.',[['Inquiries',leads],['Bookings',calls],['Sales',sales]])
    },
    method:'Multiply unique visitors by the inquiry rate. Apply the booking rate to inquiries, then the purchase rate to bookings. The final estimate times revenue per sale gives gross revenue before costs. Use rates from the same group of people.',
    example:'With 400 inquiries, a move from 30% to 35% booked creates 20 extra bookings. If one in four buys, that is five more expected sales. Check whether your team has room for those 20 appointments before spending more on traffic.',
    related:['sales-handoff','crm-nurture','customer-acquisition-cost']
  },
  'ab-test-calculator': {
    title:'A/B conversion rate calculator',
    heading:'How big is the difference between A and B?',
    intro:'Compare two independent groups on one yes-or-no outcome. See the change in percentage points, relative lift and an approximate 95% confidence interval.',
    fields:[counts('Visitors in A',2000,1),counts('Converters in A',100),counts('Visitors in B',2000,1),counts('Converters in B',140)],
    compute: ([na,a,nb,b]) => {
      if (a>na||b>nb) return {error:'Converters cannot exceed visitors in either group. Count each visitor only once.'}
      const x=a/na,y=b/nb,d=(y-x)*100,margin=196*Math.sqrt(x*(1-x)/na+y*(1-y)/nb)
      const small=Math.min(a,b,na-a,nb-b)<10
      const note=small?'Too few observations for this approximation. Both groups need at least 10 converters and 10 non-converters.':Math.abs(d)<=margin?'The interval includes zero. These data are consistent with no difference.':'The interval excludes zero. '+(d>0?'B':'A')+' has the higher observed rate. Check whether the difference matters for your business.'
      return result('B minus A',fmt(d,3)+' pp',[['Conversion rate A',pct(100*x)],['Conversion rate B',pct(100*y)],['Relative lift',x?pct(d/x):'Undefined at 0% baseline'],['Approx. 95% interval',small?'Insufficient counts':fmt(d-margin,3)+' to '+fmt(d+margin,3)+' pp']],note,[['A',100*x],['B',100*y]])
    },
    method:'Divide converters by visitors for each group. Subtract A from B for the absolute change in percentage points (pp). Divide this change by the baseline rate for relative lift. The interval uses the difference plus or minus 1.96 times the unpooled standard error for two independent proportions.',
    example:'Going from 5% to 7% is a gain of two percentage points, or 40% relative lift. This approximation assumes random assignment, one outcome per person and a sample size fixed in advance. It can be unreliable for rare events, repeated checks or many simultaneous comparisons.',
    related:['creative-testing','newsletter-experiment','creative-diagnostics']
  }
}

export function calculate(slug, inputs) {
  const tool = calculators[slug]
  const values = inputs.map(Number)
  for (const [i,f] of tool.fields.entries()) {
    const v = values[i]
    if(inputs[i] == null || String(inputs[i]).trim()==='' || !Number.isFinite(v) || v<f.min || v>f.max)
      return {error: f.label+' must be between '+f.min+' and '+f.max.toLocaleString('en-US')+'.'}
    if(Math.abs(Math.round(v/f.step)-v/f.step)>0.00005)
      return {error: f.label+(f.unit?' accepts up to two decimal places.':' must be a whole number.')}
  }
  return tool.compute(values)
}
