import { useEffect, useState } from "react";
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

const SITE_TITLE = document.title;
const linkedin = "https://www.linkedin.com/in/shawnpreval/";
const github = "https://github.com/ShawnPreval97";
const contact = "ShawnPreval2020@outlook.com";
const emerson = "https://web.archive.org/web/20190824135615/https://today.emerson.edu/2018/09/19/new-emerson-app-puts-campus-in-students-hands/";

function Icon({ name }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    {name === "mail" ? <><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></>
      : name === "linkedin" ? <g fill="currentColor" stroke="none"><rect x="1" y="1" width="22" height="22" rx="2"/><g fill="var(--paper)"><circle cx="6.5" cy="7" r="1.65"/><path d="M5 10h3v9H5zm5 0h3v1.25c.8-1.1 1.8-1.55 3.2-1.55 2.65 0 3.8 1.78 3.8 4.5V19h-3v-4.55c0-1.7-.5-2.3-1.75-2.3-1.4 0-2.15.85-2.15 2.48V19H10z"/></g></g>
      : <path d="M5 19 19 5M6 5h13v13"/>}
  </svg>;
}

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
      publisher: "Keypoint Intelligence",
      date: "July 29, 2024",
      credit: "Author: Shawn Preval",
      href: "https://keypointintelligence.com/keypoint-blogs/aive-seen-the-future-streamline-your-workflow-like-the-jetsons",
    },
    {
      type: "Co-authored Article",
      title: "Consumer Perspective of Artificial Intelligence",
      publisher: "Keypoint Intelligence",
      date: "February 25, 2024",
      credit: "Authors: Gabriel Alers and Shawn Preval",
      href: "https://keypointintelligence.com/keypoint-blogs/consumer-perspective-of-artificial-intelligence",
    },
    {
      type: "Article",
      title:
        "Looking at Another Statistic from Keypoint Intelligence’s Ongoing Analysis of the Future of Work",
      publisher: "Keypoint Intelligence",
      date: "January 30, 2023",
      credit: "Author: Shawn Preval",
      href: "https://keypointintelligence.com/keypoint-blogs/looking-at-another-statistic-from-keypoint-intelligence-s-ongoing-analysis-of-the-future-of-work",
    },
    {
      type: "Published Industry Article",
      title:
        "Streamlining Your Workflow with AI: Lessons from The Jetsons",
      publisher: "WhatTheyThink",
      date: "September 19, 2024",
      credit: "Author: Shawn Preval",
      href: "https://whattheythink.com/articles/121193-streamlining-your-workflow-ai-lessons-jetsons/",
    },
    {
      type: "Podcast Guest",
      title: "AI Everywhere — Therapy and the Resource on the Other End",
      publisher: "The Key Point Podcast / Keypoint Intelligence",
      date: "June 25, 2025",
      credit: "Participants: Alexia Morgan, Lindsey Naples, and Shawn Preval",
      href: "https://podcasts.apple.com/us/podcast/ai-everywhere-therapy-and-the-resource-on-the-other-end/id1450312663?i=1000714508355",
    },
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
          <a href="#blog" className="blog-nav">Blog</a>
          <a href="#contact" className="contact-link"><Icon name="mail"/>Contact</a>
        </nav>
      </header>

      <main id="main" className="folio-width">
        <section className="intro" aria-labelledby="name">
          <div className="intro-text">
            <p className="kicker field">Marketing analytics &amp; consulting</p>
            <h1 id="name">Shawn <em>Preval</em><span>.</span></h1>
            <p className="lead">I help marketing teams decide where to spend their next dollar.</p>
            <p id="approach">I started out buying ads in Boston. Today, I work with the marketing and fundraising teams at the Manhattan Institute in New York, studying what brings readers back and what leads them to give.</p>
            <div className="links">
              <a className="primary" href="#projects">View my work</a>
              <a className="social" href={linkedin}><Icon name="linkedin"/>LinkedIn</a>
            </div>
          </div>
          <figure>
            <img src={headshot} alt="Shawn Preval in a charcoal blazer" width="1254" height="1254" fetchPriority="high"/>
          </figure>
        </section>

        <section id="projects" aria-labelledby="work-heading">
          <h2 id="work-heading" className="section-heading">Selected work</h2>
          <Project kind="readers" topic="Audience analytics" name="What brings a reader back?">
            <p>We wanted to understand how someone goes from reading an article to making a donation. I traced first visits, newsletter signups, return visits and gifts across two websites.</p>
            <p>I presented the paths to senior leadership, along with a test we could run to see whether a newsletter invitation brings more readers back.</p>
            <details>
              <summary>How I handled missing data</summary>
              <p>Some gifts couldn’t be matched to a reader. I kept those gifts separate from the paths I could trace. Otherwise, we’d be guessing which visit or campaign deserved credit.</p>
            </details>
          </Project>
          <Project kind="crm" topic="Fundraising · CRM" name="Following up with potential donors">
            <p>The fundraising team wanted a way to follow up with people who had shown interest. We worked through who should hear from us and when.</p>
            <p>I helped design the email sequence, then built and ran it in our CRM. It generated approximately <strong>$7,000 in new fundraising revenue.</strong></p>
            <details>
              <summary>What I built</summary>
              <p>I turned the team’s criteria into audience rules in the CRM. Those rules determined who entered the sequence and when the next message went out.</p>
            </details>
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
            <p>I studied integrated marketing communication at Emerson College. I got my start at Hill Holliday and Connelly Partners, where I worked on media planning and buying. At Connelly, I managed and analyzed media budgets of up to $3M.</p>
            <p>As a freelancer, I researched markets for real estate and vacation rental clients. At Keypoint Intelligence, I presented research on how sustainability influences buying decisions for office equipment. In one month, I supported a team that delivered approximately $700,000 in client consulting engagements.</p>
            <p>Now I manage marketing analytics and technology at the Manhattan Institute. I work with Meta Ads, Google Analytics, Piano and Snowflake, and I present the findings to the people deciding what to do next.</p>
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
                    <span className="byline">{pub.publisher} · {pub.type === "Podcast Guest" ? "Podcast guest" : pub.type === "Co-authored Article" ? "With Gabriel Alers" : "Article"}</span>
                  </span>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </section>
        {blogPosts.length ? <BlogSection posts={blogPosts} onOpenPost={openBlogPost} /> :
          <section id="blog" className="blog-note"><h2>Blog</h2><p>First post coming soon.</p></section>}
      </main>
      <footer id="contact">
        <div className="folio-width">
          <h2>Get in touch</h2>
          <p>Have a campaign you’re trying to measure or a research question you’re working through? Tell me what you’re trying to decide.</p>
          <a className="address" href={"mailto:" + contact}>{contact}<Icon /></a>
          <div className="endline">
            <span>© {new Date().getFullYear()} Shawn Preval</span>
            <a href={linkedin}>LinkedIn</a><a href={github}>GitHub</a><a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
