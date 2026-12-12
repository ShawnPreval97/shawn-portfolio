// Static, public portfolio pages. Only the build imports this entry.
import Resource from './Resources.jsx'
import Home from './src/App.jsx'
import WorkArt from './src/WorkArt.jsx'
import portrait from './src/shawn-preval.webp'

const origin = 'https://shawnpreval.org'
const email = 'ShawnPreval2020@outlook.com'
const profile = 'https://www.linkedin.com/in/shawnpreval/'
const consumer = 'https://keypointintelligence.com/keypoint-blogs/consumer-perspective-of-artificial-intelligence'
const workflow = 'https://whattheythink.com/articles/121193-streamlining-your-workflow-ai-lessons-jetsons/'

const portfolio = {
  ...Resource.pages,
  experience: {
    title: 'Marketing analytics and client consulting experience',
    label: 'For recruiters and hiring teams',
    heading: 'Where I fit on a team',
    description: 'Explore Shawn Preval’s experience in client consulting, marketing analytics, paid media planning, CRM automation and technology vendor management.',
    intro: 'I’m Shawn Preval, based in the New York area. I started in media planning, moved into client research and now work with marketing and fundraising teams. I like being the person who can lead the client conversation and check the numbers afterward.',
    subject: 'A role on our team',
    invite: 'Tell me what the person you hire needs to accomplish in their first few months. I can point you to the most relevant work or send a résumé.',
    body: <>
      <h2>Client strategy and solutions consulting</h2>
      <p>When I studied how companies choose office printers, I wanted to separate two questions. Could energy use disqualify a product? And would a buyer actually pay more for a more efficient machine?</p>
      <p>I compared how buyers across regions approached those decisions and presented the research to clients. In one month, I supported a team that delivered approximately <strong>$700,000 in client consulting engagements</strong>.</p>
      <p><a href="/#market-research">See the purchasing research</a> · <a href="/ai-adoption-research/">Read my approach to survey findings</a></p>
      <h2>Paid media and account strategy</h2>
      <p>I managed and analyzed media budgets of <strong>up to $3 million</strong>. I worked with creative teams on which ads to show each audience and used campaign results to recommend where clients should spend next.</p>
      <p><a href="/paid-media-planning/">Walk through a budget decision</a> · <a href="/creative-testing/">See a creative test brief</a></p>
      <h2>Marketing technology and CRM</h2>
      <p>I helped design a fundraising email sequence, then built and ran it in the CRM. It generated approximately <strong>$7,000 in new fundraising revenue</strong>. The work started with deciding who should hear from us and when.</p>
      <p>I also manage technology vendors and work with technical teams to define what a report should count. I use SQL in Snowflake to check how the records fit together and explain the gaps to leadership.</p>
      <p><a href="/#crm">See the CRM project</a> · <a href="/marketing-attribution/">Review a tracking example</a></p>
      <p><a href="/vendor-evaluation/">How I’d evaluate a software vendor</a> · <a href="/executive-brief/">A sample executive briefing</a></p>
      <h2>Education and public work</h2>
      <p>I studied integrated marketing communication at Emerson College, where I helped redesign the <a href="/#emerson">campus app</a>. I’ve also written about <a href="/#writing">AI adoption and workplace technology</a>.</p>
    </>,
  },
  collaborate: {
    title: 'Collaborate with Shawn Preval on marketing and research',
    label: 'For collaborators',
    heading: 'What are you working on?',
    description: 'Meet Shawn Preval, a marketing analytics collaborator for copywriters, designers, developers, researchers, media buyers and independent consultants.',
    intro: 'I’m Shawn Preval. I work in marketing analytics and consulting in the New York area. I’d like to meet people who make the ads, build the sites and study the audiences I work with. If you have a draft, a puzzling result or just a question, that’s enough to start a conversation.',
    art: 'readers',
    subject: 'An idea for a collaboration',
    invite: 'Send me a link to something you made and the question you’re stuck on. A short note is plenty.',
    body: <>
      <h2>Copywriters and designers</h2>
      <p>Say you’ve written two versions of a landing page. One promises a faster answer. The other shows a sample of the work. I’d like to know which person you imagined reading each one. Together we could design a test that follows each version all the way to a qualified conversation.</p>
      <p><a href="/creative-testing/">Try a brief for testing copy and design</a></p>
      <p><a href="/ab-test-calculator/">Compare two conversion rates</a></p>
      <h2>Developers and CRM specialists</h2>
      <p>You know what the form sends. I can trace what the marketing report counts. Let’s walk a single test signup through the site and CRM, then submit it twice to see what breaks.</p>
      <p><a href="/marketing-attribution/">Compare tracking notes</a> · <a href="/tracking-plan/">Draft a tracking plan</a></p>
      <h2>Researchers and writers</h2>
      <p>Send a public chart you think people are misreading. I’m interested in how a survey question becomes a headline, and what gets lost along the way. We could write a short explanation together or design a better follow-up question.</p>
      <p><a href="/ai-adoption-research/">See an example from my AI research</a></p>
      <h2>Media buyers, founders and consultants</h2>
      <p>If an ad account looks healthy but the sales team is disappointed, I’d start by comparing the two teams’ definitions of a good lead. You bring the context behind the campaign. I can help put the spend and the sales conversations on the same page.</p>
      <p><a href="/paid-media-planning/">Work through a media plan</a> · <a href="/media-budget-planner/">Try a budget split</a></p>
    </>,
  },
  'creative-testing': {
    title: 'Creative testing for copywriters and designers',
    label: 'Creative testing · A sample brief',
    heading: 'Which headline brings in better leads?',
    description: 'A practical A/B test brief for copywriters and designers from Shawn Preval. Compare two headlines using qualified inquiries and keep the visual design consistent.',
    intro: 'A headline can bring in twice as many forms and leave the sales team with fewer people to call. Before I ask a writer for another version, I want to know what happened to the last ten inquiries.',
    art: 'crm',
    subject: 'A creative test idea',
    invite: 'Have two versions of an ad or landing page? Tell me what you changed and what you hope a reader will do.',
    body: <>
      <h2>Start with a promise</h2>
      <p>Imagine a design studio selling a homepage review. The copywriter has two ways of explaining the offer. The designer has a sample critique ready to show. Here’s how I’d separate those ideas into two tests.</p>
      <aside><strong>Headline A · Speed</strong><p>Get a homepage review in two days.</p><strong>Headline B · Specificity</strong><p>Find the three places visitors get stuck.</p></aside>
      <p>Assume the studio can deliver on both promises. For the first test, keep the sample critique, page layout, audience and button identical. Randomly assign each visitor to one headline and keep that assignment on return visits.</p>
      <h2>Agree on a good inquiry</h2>
      <p>For this example, the studio wants a live site, a decision maker and a project planned within 90 days. Ask the person reviewing forms to apply those criteria without seeing the headline.</p>
      <table><caption>Illustrative results after the same follow-up period</caption>
        <thead><tr><th scope="col">Measure</th><th scope="col">A</th><th scope="col">B</th></tr></thead>
        <tbody>{[['Visitors',1000,1000],['Forms',60,30],['Qualified inquiries',6,9],['Qualified inquiries per visitor','0.6%','0.9%']].map(([k,a,b])=><tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
      </table>
      <h2>What I’d tell the creative team</h2>
      <p>A attracted more forms. B produced three more qualified inquiries. With only 15 qualified inquiries between the two versions, I’d treat that gap as a reason to keep testing. Agree on the smallest improvement worth acting on and the sample size before the next run.</p>
      <p>For the design test, hold the headline steady and move the sample critique above the form. If you change the headline at the same time, you lose the chance to learn which change mattered.</p>
      <p><a href="/paid-media-planning/">How I’d use lead quality in a budget decision</a></p>
    </>,
  },
  'paid-media-planning': {
    title: 'Paid media planning and lead quality',
    label: 'Paid media · Budget planning',
    heading: 'Where would you spend the next $1,000?',
    description: 'Shawn Preval compares two paid media channels using cost per qualified lead, then shows media buyers how to test a budget shift with a sales team.',
    intro: 'I’ve managed and analyzed media budgets of up to $3 million. One question I’d ask on a much smaller account is whether the cheapest leads are the ones the client actually wants.',
    art: 'media-planning',
    subject: 'A paid media planning question',
    invite: 'If you’re planning a campaign, tell me which two places you’re considering spending the next dollar and why.',
    body: <>
      <h2>Put the ad report next to the sales report</h2>
      <p>Here’s a fictional month for a business that books consultations. Both channels had the same time to follow up, and the sales team used the same qualification rule for both.</p>
      <table><caption>Illustrative monthly campaign</caption>
        <thead><tr><th scope="col">Measure</th><th scope="col">Search</th><th scope="col">Social</th></tr></thead>
        <tbody>{[['Spend','$2,000','$2,000'],['Leads',40,80],['Cost per lead','$50','$25'],['Qualified leads',20,10],['Cost per qualified lead','$100','$200']].map(([k,a,b])=><tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
      </table>
      <p>Social brought in twice the leads. Search brought in twice the qualified leads. Divide the $2,000 search spend by 20 qualified leads and you get $100 each. The same spend on social bought ten at $200 each.</p>
      <h2>The question that could change my recommendation</h2>
      <p>How many of those searchers typed the company’s name? Someone who saw a social ad yesterday may have searched for the brand today. Search could be taking credit for demand the other campaign helped create.</p>
      <aside><strong>My next move</strong><p>Separate brand searches from searches for the service. If the service terms still produce qualified leads at an acceptable cost and have room for more traffic, test a small increase there first.</p></aside>
      <p>I’d review the added spend and the additional qualified conversations after the usual sales delay. The next $1,000 might buy fewer leads than the first $1,000 did.</p>
      <p><a href="/#media-planning">See my media planning work</a> · <a href="/marketing-attribution/">Check the attribution behind a report</a></p>
    </>,
  },
  'marketing-attribution': {
    title: 'Marketing attribution, SQL and CRM tracking',
    label: 'Marketing analytics · CRM implementation',
    heading: 'How did two donations turn into six?',
    description: 'Shawn Preval shows how developers and marketing teams can spot duplicate records, check CRM tracking in SQL and report unmatched donations honestly.',
    intro: 'I’ve traced how readers move from articles to newsletter signups and donations. One of the first things I check is whether the number of gifts stays the same when I add reading history.',
    art: 'reporting',
    subject: 'A tracking or CRM project',
    invite: 'Working on an integration? Tell me what one row in each system represents. A fictional example is enough.',
    body: <>
      <h2>One reader, two tables</h2>
      <p>Imagine one reader visits three times and gives twice. A developer matches the visits and donations using the reader ID. Each gift finds three matching visits, so the report now has six rows. If the gifts were $10 and $15, summing those rows would turn $25 into $75.</p>
      <aside><strong>A quick check in SQL</strong><pre><code>{`SELECT
  COUNT(*) AS matched_rows,
  COUNT(DISTINCT gift_id) AS gifts
FROM matched_visits_and_gifts;`}</code></pre><p>In the example, this returns six rows and two distinct gifts. These table and column names are illustrative.</p></aside>
      <p>For a revenue report, I’d total the transactions at one row per gift before combining them with visit summaries. Adding up distinct dollar amounts would lose a real gift if two people each gave $10.</p>
      <h2>What I’d ask the vendor to show us</h2>
      <ol><li>Submit one test form twice. Which identifier stays the same? Does the CRM record a second submission or a second person?</li><li>Record two separate gifts for the same amount. Can we still identify both transactions?</li><li>Leave one gift without a reader ID. Does the total still include it?</li></ol>
      <h2>What I’d show the fundraising team</h2>
      <p>I’d show total gifts first, then the subset we can connect to readers. A visit before a gift tells us what happened in sequence. To learn whether a newsletter invitation brought people back, I’d compare randomly assigned groups with and without the invitation.</p>
      <p><a href="/#readers">See my audience analysis</a> · <a href="/#reporting">How I worked with reporting teams</a></p>
    </>,
  },
  'ai-adoption-research': {
    title: 'AI adoption research and survey interpretation',
    label: 'Consumer research · Generative AI',
    heading: 'What does “tried AI” tell us?',
    description: 'Shawn Preval revisits consumer AI research with Gabriel Alers and proposes follow-up questions for researchers studying repeat use at work and school.',
    intro: 'In the 2023 consumer survey Gabriel Alers and I wrote about, 72% of Gen Z respondents had tried generative AI. If I were deciding what to build for them, my next question would be when they came back for a second try.',
    art: 'consumer-ai',
    subject: 'A research or writing collaboration',
    invite: 'Have a public finding that deserves a second look? Send the source and the question you wish the survey had asked.',
    body: <>
      <h2>What the chart leaves out</h2>
      <p>In that survey, 42% of Gen Z respondents reported using generative AI for school and 35% for work. Those figures describe the survey at the time. They don’t tell us how often anyone used a tool, or whether the same person used it in both settings.</p>
      <p>Imagine two people who both answered yes. One tried a chatbot once to plan a class presentation. The other uses it every Friday to prepare a report. They count equally in the chart, but only one describes a weekly habit.</p>
      <p><a href={consumer}>Read our original consumer AI article</a></p>
      <h2>Three questions I’d add to the survey</h2>
      <ol><li>On how many days in the past 30 days did you use a generative AI tool?</li><li>Think about the last time you used it. What were you trying to finish?</li><li>The next time that task came up, did you use the tool again? Include an option for people who haven’t had another chance yet.</li></ol>
      <h2>How I’d use the answers</h2>
      <p>I’d compare repeat use among people who had another chance to do the same task. A student who gives one presentation a semester has fewer opportunities to return than someone writing a weekly report. That difference could otherwise look like a product problem.</p>
      <p>For the business perspective, I also wrote about <a href={workflow}>which everyday tasks companies might hand over to AI</a>.</p>
    </>,
  },
}

const styles = `
body{margin:0}
.guide .masthead{height:auto;min-height:80px;gap:.8rem;flex-wrap:wrap;padding-block:1rem}
.guide .masthead nav{gap:clamp(.9rem,3vw,2.3rem);flex-wrap:wrap}
.guide .masthead [aria-current]{color:var(--accent);text-decoration:underline;text-underline-offset:5px}
.guide .feature{display:grid;grid-template-columns:1.36fr 1fr;align-items:center;gap:6%;padding-block:clamp(3rem,6vw,6rem);border-bottom:1px solid var(--rule)}
.guide h1{font:450 clamp(3rem,5.6vw,5rem)/1.01 Newsreader,Georgia,serif;letter-spacing:-.055em;text-wrap:balance;margin:1.4rem 0}
.guide .feature p:not(.kicker){font-size:clamp(1.08rem,1.55vw,1.28rem);max-width:51ch}
.guide .photo{width:100%;max-width:355px;justify-self:center;filter:grayscale(1);border-radius:3px}
.guide .prose{max-width:680px;margin:auto;padding:1.25rem 0 4.75rem;line-height:1.72}
.guide .prose h2{font-size:clamp(2rem,3vw,2.65rem);margin:2.8rem 0 1.1rem;letter-spacing:-.035em}
.guide .prose p,.guide li{margin:.95rem 0;color:var(--soft)}
.guide .prose a{color:var(--accent);text-decoration:underline;text-underline-offset:4px;font-weight:550}
.guide .prose a:hover{color:var(--ink)}
.guide aside{background:#f2ede4;padding:1.5rem;margin-block:1.8rem;border-left:3px solid var(--accent)}
.guide aside p:last-child{margin-bottom:0}
.guide ol{padding-left:1.45rem;list-style:decimal}
.guide li::marker{color:var(--accent);font-weight:650}
.guide pre{font-size:clamp(.78rem,2.9vw,1rem);white-space:pre-wrap;overflow-wrap:anywhere;margin-top:1rem}
.guide table{width:100%;font-variant-numeric:tabular-nums;margin:1.8rem 0;border-collapse:collapse}
.guide caption{text-align:left;font-size:.92rem;color:var(--soft);margin-bottom:.6rem}
.guide th,.guide td{padding:.6rem;text-align:right;border-bottom:1px solid var(--rule)}
.guide th:first-child{text-align:left}
.guide tbody th{font-weight:450}
.guide tbody tr:last-child{background:#e4e9d9}
.guide .address{display:inline-block;overflow-wrap:anywhere;max-width:100%}
@media(max-width:760px){.guide .feature{grid-template-columns:1fr;gap:2rem;padding-block:2.25rem}.guide .photo{aspect-ratio:1.5;object-fit:cover;object-position:center 25%;max-width:100%}.guide .masthead nav{font-size:.88rem}.guide table{font-size:.92rem}.guide th,.guide td{padding:.55rem .32rem}.guide .prose{padding-top:0}.guide h1{font-size:clamp(2.7rem,10vw,4.4rem)}}
`

export default function PortfolioPage({ slug, css }) {
  const page = portfolio[slug]
  const url = origin + '/' + slug + '/'
  const title = page.title + (slug === 'collaborate' ? '' : ' | Shawn Preval')
  const article = !page.tool && !page.collection && !['experience','collaborate'].includes(slug)
  const author = { '@type':'Person','@id':origin+'/#person',name:'Shawn Preval',url:origin+'/' }
  const crumbs = [['Shawn Preval','/']]
  if (article || page.tool) crumbs.push(['Tools & guides','/resources/'])
  crumbs.push([page.collection?'Tools & guides':page.title,'/'+slug+'/'])
  const meta = {
    '@context':'https://schema.org', '@type':page.collection?'CollectionPage':'WebPage', url,
    name:title, description:page.description, author,
    breadcrumb:{'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,path],i)=>({
      '@type':'ListItem',position:i+1,name,item:origin+path
    }))},
    ...(article && {mainEntity:{'@type':'Article',headline:page.heading,url,
      description:page.description,author,mainEntityOfPage:url}}),
    ...(page.tool && {mainEntity:{'@type':'WebApplication',name:page.title,url,author,
      applicationCategory:'BusinessApplication',operatingSystem:'Any',isAccessibleForFree:true}})
  }
  return <html lang="en">
    <head>
      <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>{title}</title><meta name="description" content={page.description}/>
      <link rel="canonical" href={url}/><link rel="icon" type="image/svg+xml" href="/mark.svg"/>
      <meta property="og:title" content={title}/><meta property="og:url" content={url}/>
      <meta property="og:description" content={page.description}/><meta property="og:type" content={article?"article":"website"}/>
      <meta property="og:site_name" content="Shawn Preval"/><meta name="twitter:card" content="summary"/>
      <meta name="twitter:title" content={title}/><meta name="twitter:description" content={page.description}/>
      <meta name="twitter:image" content={origin+'/shawn-social.jpg'}/><meta property="og:image" content={origin+'/shawn-social.jpg'}/><meta property="og:image:width" content="1254"/><meta property="og:image:height" content="1254"/><meta property="og:image:alt" content="Shawn Preval"/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(meta).replace(/</g,'\\u003c')}}/>
      {css.map(href=><link key={href} rel="stylesheet" href={href}/>)}
      <style>{styles+Resource.styles}</style>
    </head>
    <body className="portfolio guide">
      <a href="#main" className="skip">Skip to content</a>
      <header className="folio-width masthead">
        <a className="mark" href="/" aria-label="Shawn Preval, home">SP<span>.</span></a>
        <nav aria-label="Main">
          <a href="/#projects">Work</a>
          <a href="/resources/" aria-current={page.collection?'page':undefined}>Tools &amp; guides</a>
          <a href="/experience/" aria-current={slug==='experience'?'page':undefined}>Experience</a>
          <a href="/collaborate/" aria-current={slug==='collaborate'?'page':undefined}>Collaborate</a>
        </nav>
      </header>
      <main className="folio-width" id="main">
        <nav aria-label="Breadcrumb" className="crumbs">{crumbs.map(([name,path],i)=>
          i===crumbs.length-1 ? <span key={path} aria-current="page">{name}</span> :
          <a key={path} href={path}>{name} <span aria-hidden="true"> /</span></a>)}</nav>
        <div className={page.tool?'mini':'feature'}>
          <div><p className="kicker field">{page.label}</p><h1>{page.heading}</h1><p>{page.intro}</p>
            {(article || page.tool || page.collection) && <a className="text-link" href="/#about">By Shawn Preval</a>}</div>
          {!page.tool && (page.art ? <WorkArt kind={page.art}/> : <img src={portrait} className="photo" width="1254" height="1254" alt="Shawn Preval in a charcoal blazer"/>)}
        </div>
        {page.body ? <div className="prose">{page.body}{Resource.related(slug)}</div> : <Resource slug={slug}/>}
      </main>
      <footer><div className="folio-width">
        <h2>{slug==='experience'?'Discuss a role':'Compare notes with me'}</h2>
        <p>{page.invite}</p>
        <a className="address" href={'mailto:'+email+'?subject='+encodeURIComponent(page.subject)}>{email}</a>
        <div className="endline"><span><a href="/">Shawn Preval</a></span><a href={profile}>LinkedIn</a><a href="/#writing">Writing</a><a href="/#projects">Selected work</a></div>
      </div></footer>
    </body>
  </html>
}

PortfolioPage.slugs = Object.keys(portfolio)
export { Home }
