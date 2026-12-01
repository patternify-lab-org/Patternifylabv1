import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About and Contribute",
  description: "Learn how Visual DSA is structured and how to propose learning content."
};

export default function AboutPage() {
  return (
    <div className="pageWrap">
      <section className="pageIntro">
        <Eyebrow>Open learning, built together</Eyebrow>
        <h1 className="pageTitle">About Visual DSA</h1>
        <p>
          Visual DSA is a free, open-source learning platform for algorithmic thinking. It connects
          clear concepts, visual explanations, pattern recognition, and independent practice.
        </p>
      </section>
      <section className="patternLayout">
        <article className="contentCard">
          <h2>Contribute learning content</h2>
          <p>
            Each roadmap question lives in its own file. Add a question through a pull request and a maintainer can review it before publication.
          </p>
          <ol className="stepsList">
            <li><span>1</span><span>Choose a topic under content/roadmap and copy a neighboring question.</span></li>
            <li><span>2</span><span>Write a short explanation and a visual example in your own words.</span></li>
            <li><span>3</span><span>Include the LeetCode link and an optional solution.</span></li>
            <li><span>4</span><span>Run the content checks and submit a pull request for review.</span></li>
          </ol>
          <div className="buttonRow">
            <Link className="button buttonPrimary" href="/practice">
              Browse practice questions <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
        <aside className="patternAside">
          <div className="noticePanel">
            <strong>One content change at a time</strong>
            <p>
              Problem folders are isolated. Contributors do not write arbitrary CSS or change global
              application styles when adding ordinary learning material.
            </p>
          </div>
          <div className="contentCard">
            <h2>Learning principles</h2>
            <ul className="markdownContent">
              <li>Teach the reasoning before showing a solution.</li>
              <li>Use a visual only when it clarifies algorithmic behavior.</li>
              <li>Keep the source platform as the destination for submissions.</li>
              <li>Prefer small, reviewed additions over unverified collections.</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
