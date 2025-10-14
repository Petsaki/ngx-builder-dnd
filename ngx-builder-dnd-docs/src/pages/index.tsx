import type {ReactNode} from 'react';
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';

// SVGs
import GithubLogo from './../../static/img/GitHub_Lockup_Dark.svg';

import styles from './index.module.css';
import FusionMark from '../components/FusionMark';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const heroTitle = siteConfig.customFields.heroTitle as string[];

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className={clsx('container', styles.heroWrapper)}>
        <div className={clsx(styles.heroLeft)}>
          <Heading as="h1" className="hero__title">
            {
              heroTitle.map((line, i) => (
                <React.Fragment key={i}>
                  <span>{line}</span>
                  <br />
                </React.Fragment>
              ))
            }
          </Heading>
          <p className="hero__subtitle">{siteConfig.tagline}</p>

          <div className={clsx(styles.heroButtons)}>
            <Link className="button button--primary button--lg" to="/docs/get-started">
              Get Started 📖
            </Link>
            <a
              className="button button--lg button--github"
              href="https://github.com/yourusername/ngx-builder-dnd"
              target="_blank"
            >
              <GithubLogo/>
            </a>
          </div>
        </div>
        <div className={clsx(styles.heroRight)}>
          <FusionMark />
          <div className={clsx(styles.codeContainer)}>
            <h2>Try it out:</h2>
            <CodeBlock language="bash">npm install @ngx-builder-dnd@latest</CodeBlock>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
