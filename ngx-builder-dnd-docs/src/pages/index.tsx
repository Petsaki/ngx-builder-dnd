import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

// SVGs
import AngularLogo from './../../static/img/landing_page/angular_icon.svg';
import PragmaticLogo from './../../static/img/landing_page/pragmatic_drag_and_drop_logo.svg';
import PlusSymbolAngular from './../../static/img/landing_page/plus_symbol_angular_colors.svg';
import PlusSymbolPragmatic from './../../static/img/landing_page/plus_symbol_pragmatic_colors.svg';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className={clsx('container', styles.heroWrapper)}>
        <div className={clsx(styles.heroLeft)}>
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro">
              Docusaurus Tutorial - 5min ⏱️
            </Link>
          </div>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro">
              Get Started 📖
            </Link>
          </div>
        </div>
        <div className={clsx(styles.heroRight, styles.logosContainer)}>
          <PragmaticLogo className={clsx(styles.test3)} />
          <div className={styles.plusSymbolWrapper}>
            <PlusSymbolAngular className={clsx(styles.test2, styles.plusSymbolImg, styles.plusSymbolImgAngular)} />
            <PlusSymbolPragmatic className={clsx(styles.test2, styles.plusSymbolImg, styles.plusSymbolImgPragmatic)} />
          </div>
          <AngularLogo className={clsx(styles.test)} />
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
