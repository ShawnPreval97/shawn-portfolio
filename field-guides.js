// Original worked examples. The numbers are hypothetical throughout.
export const guides = {
  'vendor-evaluation': {
    title:'Marketing technology vendor evaluation checklist',
    label:'Vendor management', art:'reporting',
    heading:'Can the vendor show me one missing lead?',
    intro:'The hardest part of a platform demo is finding out what happens on a bad day. I’d ask the vendor to walk through one ordinary signup, then repeat the exercise with a missing record.',
    sections:[
      ['Give every vendor the same assignment','Use a fictional lead. Have the vendor submit a form, change the email address and record a booked meeting. Ask someone from the team who will actually use the tool to locate the original campaign. Watch where they have to ask for help.'],
      ['Take away one piece','Suppose the meeting never reaches the CRM. Ask where an operator would see the failure, which identifier connects it to the form and who can retry it. Have the vendor retry twice. Count the meetings after both attempts.'],
      ['A scorecard you can reuse',['Traceability — Can a marketer get from the meeting back to the source without an export?','Recovery — Can a user find a failed update and retry it without creating duplicates?','Ownership — Who gets the alert, and which plan includes the required permissions?','Portability — Can the team export the identifiers, timestamps and history it needs to switch vendors?']],
      ['How I’d make the call','Mark each item demonstrated, documented only or unresolved. Decide which failures would stop the purchase before adding up scores. A polished dashboard is little comfort if your team has no way to recover a lost meeting.']
    ], related:['crm-nurture','marketing-attribution','tracking-plan']
  },
  'lead-qualification': {
    title:'How to define a qualified lead with sales',
    label:'Sales and marketing', art:'media-planning',
    heading:'Would two people qualify the same lead?',
    intro:'I’d give two people the same ten inquiries and ask them to score each independently. The rows where they disagree usually teach me more than another meeting about lead quality.',
    sections:[
      ['Write down what counts','Take a fictional design studio. A qualified inquiry needs an active website, a project the studio offers and a decision maker willing to meet. “Looks promising” gives the next reviewer very little to go on.'],
      ['Try three awkward examples',['An owner wants a redesign next month and gives a live URL. Record a fit if the studio offers that service.','An assistant is gathering prices and has no decision maker on the call yet. Keep the lead open and mark the decision maker unknown.','A job applicant uses the sales form. Exclude the inquiry from the sales queue and record why.']],
      ['Check how often the rule works','If two reviewers agree on seven of ten cases, their raw agreement is 70%. Inspect the other three before using qualification as a campaign goal. If all three lack a launch date, decide together whether timing belongs in the definition.'],
      ['Keep the original count','Report submitted, eligible, qualified and still unknown separately. A low qualification rate can reflect slow follow-up. Give each channel the same amount of time to reach a decision.']
    ],related:['sales-handoff','media-budget-planner','creative-testing']
  },
  'sales-handoff':{
    title:'Diagnosing the handoff from marketing to sales',
    label:'Client strategy', art:'readers',
    heading:'Where did the next appointment go?',
    intro:'A campaign can keep sending inquiries while the calendar gets quieter. I’d follow the handoff through four timestamps before changing the ads.',
    sections:[
      ['Build one row per inquiry',['When did the form arrive?','When did an owner receive the inquiry?','When did someone make the first contact attempt?','When did the prospect book? Keep attendance as a separate outcome.']],
      ['Locate the delay','Imagine 100 inquiries, 90 assigned, 60 contacted and 18 booked. The booking rate is 18% of inquiries and 30% of contacted prospects. There are ten unassigned records and 30 assigned records without an attempt. I’d first ask the manager to show me the queue for those 30.'],
      ['Ask the person doing the work','A rep may see an inquiry only after a nightly sync, even if the report marks it assigned immediately. Compare when it became visible with when the rep could reasonably respond. Check weekends and local time before treating elapsed hours as working hours.'],
      ['Design a small test','Try an alert for a randomly chosen subset of eligible inquiries. Compare the share contacted within one business day and the share booked within a week. If contact improves while booking stays flat, listen to the objections before expanding the alert.']
    ],related:['marketing-funnel-calculator','lead-qualification','vendor-evaluation']
  },
  'crm-nurture':{
    title:'A CRM lead nurturing workflow with exit rules',
    label:'CRM automation', art:'crm',
    heading:'When should the next email stop?',
    intro:'Before writing the second message in an automated sequence, I’d decide what a person could do today that would make that message awkward tomorrow.',
    sections:[
      ['Draw the exit first','Imagine someone asks for a sample design brief and opts into follow-up. The team plans to offer a review three days later. If that person has already booked, another invitation tells them nobody was paying attention.'],
      ['Write the decision in plain language',['At entry, check permission, a valid address and whether an active sequence already exists.','Before each message, recheck permission and suppression status. Stop on unsubscribe.','If there is a booking, cancel the invitation. If the person replied, pause and route the conversation to its owner.','If the booking feed is stale, hold the send until the team can check it.']],
      ['Test the timing','Create dummy contacts for a booking just before send time, a duplicate form and a reply to the first message. Ask the CRM operator to show the decision history for each. Check whether a second enrollment can restart a sequence that should have stopped.'],
      ['Measure the mistake you care about','Count invitations sent after the booking timestamp. For each one, compare the booking time with the time the CRM received it. That separates a delay in the data feed from a rule that needs rewriting.']
    ],related:['vendor-evaluation','sales-handoff','marketing-attribution']
  },
  'newsletter-experiment':{
    title:'How to test whether a newsletter brings readers back',
    label:'Audience analytics',art:'readers',
    heading:'Did the invitation bring readers back?',
    intro:'Newsletter subscribers may already like the publication more than casual visitors do. To test the invitation itself, I’d compare everyone offered the invitation with everyone assigned to the usual page.',
    sections:[
      ['Choose the return visit before launch','For a worked example, define a return as a separate visit on days 1 through 14 after the first eligible visit. Exclude current subscribers before assignment. Give each eligible reader one stable assignment and keep the rest of the page identical.'],
      ['Count the people who ignored it','Imagine 2,000 readers in each group. In the invitation group, 260 return. In the usual-page group, 220 return. That is 13% versus 11%, a two percentage point difference. Including people who ignored the prompt preserves the original comparison.'],
      ['Wait for the last reader','Someone assigned on Friday needs the same 14 days as someone assigned on Monday. Decide the sample size and end date before launch. Check for uneven tracking loss across groups and record how often you could recognize returning readers.'],
      ['What the result can support','This test estimates the effect of offering the invitation under those conditions. A higher return rate alone cannot tell you what happened to donations. A separate outcome needs its own follow-up period and enough observations.']
    ],related:['ab-test-calculator','marketing-attribution','tracking-plan']
  },
  'creative-diagnostics':{
    title:'How to diagnose an ad with high clicks and low conversions',
    label:'Creative strategy',art:'media-planning',
    heading:'The ad won the click. What happened next?',
    intro:'I’d put the ad and the first screen of the landing page next to each other. Then I’d ask a writer and a designer to point to the exact place where the page delivers the promise.',
    sections:[
      ['Read it as a first-time visitor','Suppose an ad offers a sample marketing plan. The page opens with “Talk to our team” and a seven-field form. Someone who expected to see a plan may leave even if the work is excellent.'],
      ['Find the earliest unexpected drop',['Clicks to loaded pages — check the destination, speed and tracking on the device where the drop is largest.','Loaded pages to form starts — can a visitor see the promised sample and understand the next step?','Starts to completed forms — try the form on a phone and record the first field that causes trouble.','Submissions to qualified inquiries — compare the promise in the ad with the actual offer.']],
      ['Give each collaborator a clean test','Ask the designer to move a preview of the sample above the form, keeping the copy fixed. In a separate test, ask the writer to clarify what happens after submission. Agree on qualified inquiries per assigned visitor as the primary measure.'],
      ['Read the tradeoff','More form starts with fewer qualified inquiries may mean the promise became broader. Review a few anonymized reasons for rejection before writing the next brief.']
    ],related:['creative-testing','ab-test-calculator','lead-qualification']
  },
  'brand-search':{
    title:'Brand versus nonbrand search in paid media reporting',
    label:'Search advertising',art:'reporting',
    heading:'Can cost per lead improve while both campaigns get worse?',
    intro:'Yes. A larger share of cheap brand searches can pull down the overall average even when both brand and nonbrand leads have become more expensive.',
    sections:[
      ['Run the numbers','In month one, ten brand leads at $10 cost $100. Ninety nonbrand leads at $50 cost $4,500. Total spend was $4,600 for 100 leads, or $46 per lead.'],
      ['Switch the mix','In month two, 80 brand leads at $12 cost $960. Twenty nonbrand leads at $55 cost $1,100. Now the same 100 leads cost $2,060, or $20.60 each. Both individual prices rose.'],
      ['Hold the lead mix fixed','Apply the new prices to the old quantities. Ten at $12 and ninety at $55 would cost $5,070, or $50.70 per lead. That gives the client a way to see the price change separately from the mix change.'],
      ['Before moving budget','Separate the company name, common misspellings and product names from service searches. Keep ambiguous queries in a review group. Check new-customer share and qualified leads before interpreting cheaper brand traffic as a growth opportunity.']
    ],related:['paid-media-planning','media-budget-planner','customer-acquisition-cost']
  },
  'tracking-plan':{
    title:'A tracking plan for developers and marketing teams',
    label:'Marketing technology',art:'reporting',
    heading:'What should a signup event actually mean?',
    intro:'A button click, a successful submission and a new subscriber can all look like “signup” in a report. I’d give each a separate name and assign one system to confirm it.',
    sections:[
      ['Start with a failed submission','A visitor enters an invalid email and presses submit twice. After correcting it, they join a list they already belong to. How many new subscribers did the campaign acquire? Zero. The interface can still show a successful form submission.'],
      ['A sample event dictionary',['submit_attempt — the interface records a deliberate submission attempt, even if it fails validation.','form_accepted — the server accepts a valid request. Retries reuse the same submission ID.','subscriber_created — the subscription system confirms a new subscription. Decide separately how to count a returning subscriber.']],
      ['Agree on the fields','Document an event ID, event time with time zone, source system, form version and campaign code. Keep names, email addresses and free-text form responses out of analytics events and campaign URLs.'],
      ['Reconcile before release','Try an invalid form, a retry, an existing subscriber and a genuinely new one. Write expected counts first. Compare the source records with the report after the normal processing delay, then ask who investigates if the totals diverge.']
    ],related:['marketing-attribution','vendor-evaluation','crm-nurture']
  },
  'pricing-research':{
    title:'Designing a willingness-to-pay research question',
    label:'Market research',art:'market-research',
    heading:'Would the buyer pay extra for that feature?',
    intro:'A buyer can care deeply about a feature and still refuse to pay a premium for it. In purchasing research I’d separate the rules that get a product onto the shortlist from the tradeoffs that decide the sale.',
    sections:[
      ['Ask about the last purchase','Start with a specific purchase. Who set the requirements? Which options were ruled out? What did the buyer ultimately choose? Ask about energy use or other features after the buyer has described the decision in their own words.'],
      ['Build a choice with a real tradeoff','Imagine two printers with the same speed, service contract and expected life. Model A costs $1,000. Model B costs $1,100 and uses less electricity. Allow the buyer to choose neither. Ask what information they still need to decide.'],
      ['Listen for the budget owner','If the facilities team pays the electricity bill and procurement pays for the printer, the savings and the price premium land in different budgets. A buyer who asks about lifetime cost may be describing an approval process.'],
      ['Keep the conclusion narrow','One hypothetical choice tells you what a respondent selected under those conditions. To explore a price range, vary the premium across comparable groups and check responses against actual purchase behavior when possible.']
    ],related:['ai-adoption-research','vendor-evaluation','executive-brief']
  },
  'executive-brief':{
    title:'How to present marketing analytics to executives',
    label:'Consulting and communication',art:'readers',
    heading:'What decision belongs on the first slide?',
    intro:'I’d start with the decision the room can make today. If it takes six slides to reach that decision, the audience has to guess why the first five matter.',
    sections:[
      ['Write the ask in one sentence','For a fictional publication, try “Approve a two-week follow-up window to measure whether a newsletter invitation brings more readers back.” That gives the audience something concrete to accept, revise or decline.'],
      ['Give each slide one job',['Show the observed pattern. Readers who sign up return more often in this example.','Name a competing explanation. People who were already likely to return might also be more likely to sign up.','Show the proposed test. Randomly offer the invitation to one group, then compare return visits across everyone assigned.']],
      ['Prepare for the revenue question','If someone asks how much money the test will raise, separate the next measurable step from the final goal. A return visit gives a reader another chance to give. The test needs a separate measurement plan before anyone can estimate incremental donations.'],
      ['End with the owner','Write down who can change the page, who will check assignment and when the last reader will have completed the follow-up period. Send that decision record with the deck so nobody has to reconstruct it from a chart.']
    ],related:['newsletter-experiment','marketing-funnel-calculator','pricing-research']
  }
}
