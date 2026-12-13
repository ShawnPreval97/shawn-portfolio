import { useEffect, useLayoutEffect, useState } from "react";
import BlogSection from "./components/BlogSection.jsx";
import BlogPost from "./components/BlogPost.jsx";
import {
  getPostBySlug,
  getPublishedPosts,
  parseBlogHash,
} from "./lib/blog.js";

import WorkArt from "./WorkArt.jsx";
import headshot from "./shawn-preval.webp";
import "./portfolio.css";

const SITE_TITLE = typeof document === "undefined" ? "" : document.title;
const linkedin = "https://www.linkedin.com/in/shawnpreval/";
const github = "https://github.com/ShawnPreval97";
const contact = "ShawnPreval2020@outlook.com";
const emerson = "https://web.archive.org/web/20190824135615/https://today.emerson.edu/2018/09/19/new-emerson-app-puts-campus-in-students-hands/";

const aiArticles = {
  original: "https://keypointintelligence.com/keypoint-blogs/aive-seen-the-future-streamline-your-workflow-like-the-jetsons",
  consumer: "https://keypointintelligence.com/keypoint-blogs/consumer-perspective-of-artificial-intelligence",
  industry: "https://whattheythink.com/articles/121193-streamlining-your-workflow-ai-lessons-jetsons/",
};

function Icon({ name }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    {name === "mail" ? <><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></>
      : name === "linkedin" ? <g fill="currentColor" stroke="none"><rect x="1" y="1" width="22" height="22" rx="2"/><g fill="var(--paper)"><circle cx="6.5" cy="7" r="1.65"/><path d="M5 10h3v9H5zm5 0h3v1.25c.8-1.1 1.8-1.55 3.2-1.55 2.65 0 3.8 1.78 3.8 4.5V19h-3v-4.55c0-1.7-.5-2.3-1.75-2.3-1.4 0-2.15.85-2.15 2.48V19H10z"/></g></g>
      : <path d="M5 19 19 5M6 5h13v13"/>}
  </svg>;
}

const podcast = {
  type: "Podcast Guest",
  title: "AI Everywhere — Therapy and the Resource on the Other End",
  date: "June 25, 2025",
  credit: "Participants: Alexia Morgan, Lindsey Naples, and Shawn Preval",
  href: "https://podcasts.apple.com/us/podcast/ai-everywhere-therapy-and-the-resource-on-the-other-end/id1450312663?i=1000714508355",
};

function Project({ kind, topic, name, children }) {
  return <article className="project" id={kind}>
    <WorkArt kind={kind} />
    <div className="story">
      <p className="kicker">{topic}</p>
      <h3>{name}</h3>
      {children}
    </div>
  </article>;
}


export default function ShawnPortfolioHomepage() {
  const blogPosts = getPublishedPosts();
  const [activeBlogSlug, setActiveBlogSlug] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseBlogHash(window.location.hash);

      if (parsed?.view === "post") {
        const post = getPostBySlug(parsed.slug);
        if (post) {
          setActiveBlogSlug(post.slug);
          return;
        }

        setActiveBlogSlug(null);
        window.history.replaceState(null, "", "#blog");
        return;
      }

      setActiveBlogSlug(null);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [blogPosts.length]);

  useEffect(() => {
    const post = activeBlogSlug ? getPostBySlug(activeBlogSlug) : null;
    document.title = post ? `${post.title} | Shawn Preval` : SITE_TITLE;
  }, [activeBlogSlug]);

  // Hash navigation replaces the homepage without resetting its scroll position.
  useLayoutEffect(() => {
    if (activeBlogSlug) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [activeBlogSlug]);

  // A direct section link can arrive before React mounts the target.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || activeBlogSlug || hash.startsWith("#blog/")) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled && window.location.hash === hash) target.scrollIntoView();
    });
    return () => { cancelled = true; };
  }, [activeBlogSlug]);

  const openBlogPost = (slug) => {
    window.location.hash = `blog/${slug}`;
  };

  const returnToBlog = () => {
    window.location.hash = "blog";
    window.requestAnimationFrame(() => {
      document.getElementById("blog")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const activeBlogPost = activeBlogSlug
    ? getPostBySlug(activeBlogSlug)
    : null;

  if (activeBlogPost) {
    return <BlogPost post={activeBlogPost} onBack={returnToBlog} />;
  }

  const publications = [
    {
      type: "Article",
      title:
        "AI’ve Seen the Future: Streamline Your Workflow Like The Jetsons",
      date: "July 29, 2024",
      credit: "Author: Shawn Preval",
      href: aiArticles.original,
    },
    {
      type: "Co-authored Article",
      title: "Consumer Perspective of Artificial Intelligence",
      date: "February 25, 2024",
      credit: "Authors: Gabriel Alers and Shawn Preval",
      href: aiArticles.consumer,
    },
    {
      type: "Article",
      title:
        "How printing habits differ across generations at work",
      date: "January 30, 2023",
      credit: "Author: Shawn Preval",
      href: "https://keypointintelligence.com/keypoint-blogs/looking-at-another-statistic-from-keypoint-intelligence-s-ongoing-analysis-of-the-future-of-work",
    },
    {
      type: "Published Industry Article",
      title:
        "Streamlining Your Workflow with AI: Lessons from The Jetsons",
      date: "September 19, 2024",
      credit: "Author: Shawn Preval",
      href: aiArticles.industry,
    },
    podcast,
  ].slice().sort((a, b) => {
    const aTime = Date.parse(a.date);
    const bTime = Date.parse(b.date);
    return bTime - aTime;
  });

  return (
    <div className="portfolio" id="top">
      <a href="#main" className="skip">Skip to content</a>
      <header className="folio-width masthead">
        <a href="#top" className="mark" aria-label="Shawn Preval, home">SP<span>.</span></a>
        <nav aria-label="Main">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#writing">Writing</a>
          <a href="/resources/">Tools</a>
          {blogPosts.length > 0 && <a href="#blog" className="blog-nav">Blog</a>}
          <a href="#contact" className="contact-link"><Icon name="mail"/>Contact</a>
        </nav>
      </header>

      <main id="main" className="folio-width">
        <section className="intro" aria-labelledby="name">
          <div className="intro-text">
            <p className="kicker field">Marketing analytics &amp; consulting</p>
            <h1 id="name">Shawn <em>Preval</em><span>.</span></h1>
            <p className="lead">I help marketing teams decide where to spend their next dollar.</p>
            <p id="approach">I started in media planning. Today, I work with marketing and fundraising teams to understand what brings readers back and why some of them decide to give.</p>
            <div className="links">
              <a className="primary" href="#projects">View my work</a>
              <a className="social" href={linkedin}><Icon name="linkedin"/>LinkedIn</a>
            </div>
          </div>
          <figure>
            <img src={headshot} alt="Shawn Preval in a charcoal blazer" width="1254" height="1254" fetchPriority="high"/>
          </figure>
        </section>

        <nav className="pathways" aria-label="Working with Shawn">
          <a href="/experience/"><span><span className="kicker">For hiring teams</span><span className="path-title">Explore my experience</span></span><Icon /></a>
          <a href="/collaborate/"><span><span className="kicker">For collaborators</span><span className="path-title">Start a project together</span></span><Icon /></a>
        </nav>

        <section id="projects" aria-labelledby="work-heading">
          <h2 id="work-heading" className="section-heading">Selected work</h2>
          <Project kind="ai-workflows" topic="AI adoption · Published research" name="Which tasks would you hand over to AI?">
            <p>You call about a billing mistake. None of the options on the phone menu fit. What if you could just explain what happened?</p>
            <p>I used <em>The Jetsons</em> and a survey of 454 people to explore why companies were adopting AI and how it could change everyday work, from sorting support requests to pulling information from documents.</p>
            <div className="flex flex-wrap gap-x-6">
              <a className="text-link" href={aiArticles.industry} aria-label="Read Streamlining Your Workflow with AI in WhatTheyThink">Read on WhatTheyThink <Icon /></a>
              <a className="text-link" href={aiArticles.original} aria-label="Read the original article on AI and The Jetsons">Read the original <Icon /></a>
            </div>
          </Project>
          <Project kind="consumer-ai" topic="Generative AI · Consumer research" name="What were people using AI for?">
            <p>Gabriel Alers and I looked at how people used generative AI across generations. One finding caught my eye. In the 2023 survey, more Gen Z respondents reported using it for school (42%) than for work (35%).</p>
            <p>That distinction matters when you’re deciding how to introduce a product. A student preparing for an exam and a manager drafting a report might use the same tool for very different reasons.</p>
            <a className="text-link" href={aiArticles.consumer}>Read Consumer Perspective of Artificial Intelligence <Icon /></a>
            <a className="text-link" href="/ai-adoption-research/">Three follow-up questions for an AI survey <Icon /></a>
          </Project>
          <Project kind="ai-everywhere" topic="Keypoint Intelligence · Podcast guest" name="Can AI help when therapy is out of reach?">
            <p>I joined Alexia Morgan and Lindsey Naples on <em>The Key Point Podcast</em> to talk about why people hesitate to seek therapy and what role AI might play when someone needs support and can’t reach a therapist.</p>
            <p><em>{podcast.title}</em></p>
            <a className="text-link" href={podcast.href}>Listen on Apple Podcasts <Icon /></a>
          </Project>
          <Project kind="readers" topic="Audience analytics" name="What brings a reader back?">
            <p>We wanted to understand how someone goes from reading an article to making a donation. I traced first visits, newsletter signups, return visits and gifts across two websites.</p>
            <p>I presented the paths to senior leadership, along with a test we could run to see whether a newsletter invitation brings more readers back.</p>
            <details>
              <summary>How I handled missing data</summary>
              <p>Some gifts couldn’t be matched to a reader. I kept those gifts separate from the paths I could trace. Otherwise, we’d be guessing which visit or campaign deserved credit.</p>
            </details>
            <a className="text-link" href="/marketing-attribution/">See how two gifts can turn into six <Icon /></a>
          </Project>
          <Project kind="media-planning" topic="Paid media · Campaign planning" name="Where should the next ad dollar go?">
            <p>I managed and analyzed media budgets of up to <strong>$3M</strong>. I worked with creative teams to match ads to different audiences and used campaign results to recommend where clients should spend next.</p>
            <p>One question I bring to a Google Ads review is how much of the budget goes toward people who already know the company by name.</p>
            <details>
              <summary>How I read a search report</summary>
              <p>I separate searches for the company’s name from searches for the service. A drop in average cost per lead can come from more people searching for the brand, even if reaching a new audience got more expensive.</p>
            </details>
            <a className="text-link" href="/paid-media-planning/">Work through a $1,000 budget decision <Icon /></a>
            <a className="text-link" href="/media-budget-planner/">Try the media budget planner <Icon /></a>
          </Project>
          <Project kind="crm" topic="Fundraising · CRM automation" name="Following up with potential donors">
            <p>The fundraising team wanted a way to follow up with people who had shown interest. We worked through who should hear from us and when.</p>
            <p>I helped design the email sequence, then built and ran it in our CRM. It generated approximately <strong>$7,000 in new fundraising revenue.</strong></p>
            <details>
              <summary>What I built</summary>
              <p>I turned the team’s criteria into audience rules in the CRM. Those rules determined who entered the sequence and when the next message went out.</p>
            </details>
            <a className="text-link" href="/crm-nurture/">When should a follow-up email stop? <Icon /></a>
          </Project>
          <Project kind="market-research" topic="Market research · B2B" name="Would buyers pay more for a greener printer?">
            <p>I studied how mid-sized and large companies choose printers for their offices. I compared regional differences in how much buyers valued sustainability and whether they were willing to pay for it.</p>
            <p>I presented the research with a purchasing decision in mind. When two machines meet the same needs, would environmental features justify a higher price?</p>
            <details>
              <summary>Why I separated those questions</summary>
              <p>A buyer might care enough about energy use to rule out a machine, yet still choose the least expensive printer that meets the standard. That distinction matters when a client is deciding which features to emphasize.</p>
            </details>
            <a className="text-link" href="/pricing-research/">How I’d ask about willingness to pay <Icon /></a>
          </Project>
          <Project kind="reporting" topic="Marketing analytics · Reporting" name="Getting teams to agree on what counts">
            <p>Different teams wanted different answers from the same report. I met with the people using it to find out which decisions depended on each number.</p>
            <p>I turned their requests into a shared measurement plan, worked with the technical team on implementation and explained the changes to leadership.</p>
            <details>
              <summary>An example of a counting problem</summary>
              <p>Imagine one person visits three times and makes two gifts. If we pair every visit with every gift, the report shows six rows. I’d count visits and gifts separately before matching them by reader, so two gifts stay two gifts.</p>
            </details>
            <a className="text-link" href="/creative-testing/">See a test brief for copywriters and designers <Icon /></a>
          </Project>
          <Project kind="emerson" topic="Emerson College · Product research" name="Making the campus app useful between classes">
            <p>Could you find a study room or check whether a washing machine was free? In focus groups, we learned that students were missing features the app already had.</p>
            <p>Two other students and I worked with Emerson’s web services team to put everyday tasks where students could find them. Emerson Today interviewed me about the redesign.</p>
            <a className="text-link" href={emerson}>Read the archived Emerson Today article <Icon /></a>
          </Project>
        </section>

        <section id="about" className="split" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div className="about-copy">
            <p className="lead">The question I like to ask a client is, “What would you do differently if you knew the answer?”</p>
            <p>When someone asks me which campaign is working, I want to hear what happened after the form came in. Did the team reach the person? Did they book a call? That conversation usually tells me what to look for in the ad account and the CRM.</p>
            <p>I studied integrated marketing communication at Emerson College. My early work took me from planning ad campaigns to researching local markets for real estate and vacation rental clients.</p>
            <p>I later presented market research to clients and fielded their questions about the findings. In one month, I supported a team that delivered approximately $700,000 in client consulting engagements.</p>
            <p>I manage relationships with our marketing technology vendors. Part of my job is getting the people who use a report and the people who build it to agree on what counts. Then I work with the vendor to see what the software can actually track.</p>
            <p>I use Meta Ads, Google Analytics and Piano to follow what happens after a click. When a reader makes a donation, I use SQL in Snowflake to see which visits I can connect to that gift. I show the fundraising team where the trail ends, too.</p>
            <div className="links small-links">
              <a href={linkedin} className="text-link">LinkedIn <Icon /></a>
              <a href={github} className="text-link">GitHub <Icon /></a>
              <a href="/medical-tourism-marketing/" className="text-link">Preval Growth <Icon /></a>
            </div>
          </div>
        </section>

        <section id="writing" aria-labelledby="writing-heading">
          <h2 className="section-heading" id="writing-heading">Writing &amp; conversations</h2>
          <ul className="press">
            {publications.map(pub => (
              <li key={pub.href}>
                <a href={pub.href}>
                  <span className="stamp">{pub.date}</span>
                  <span><span className="press-title">{pub.title}</span>
                    <span className="byline">{pub.type === "Podcast Guest" ? "Podcast with Alexia Morgan and Lindsey Naples" : pub.type === "Co-authored Article" ? "Article with Gabriel Alers" : "Article"}</span>
                  </span>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </section>
        {blogPosts.length > 0 && <BlogSection posts={blogPosts} onOpenPost={openBlogPost} />}
      </main>
      <footer id="contact">
        <div className="folio-width">
          <h2>Get in touch</h2>
          <p>Hiring for your team or looking for someone to work with on a campaign or research project? Tell me what you’re working on.</p>
          <a className="address" href={"mailto:" + contact}>{contact}<Icon /></a>
          <div className="endline">
            <span>© {new Date().getFullYear()} Shawn Preval</span>
            <a href="/resources/">Tools &amp; guides</a><a href="/experience/">Experience</a><a href="/collaborate/">Collaborate</a><a href={linkedin}>LinkedIn</a><a href={github}>GitHub</a><a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
