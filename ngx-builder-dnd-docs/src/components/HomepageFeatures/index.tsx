import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Easy to Use',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Docusaurus was designed from the ground up to be easily installed and
        used to get your website up and running quickly.
      </>
    ),
  },
  {
    title: 'Focus on What Matters',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Docusaurus lets you focus on your docs, and we&apos;ll do the chores. Go
        ahead and move your docs into the <code>docs</code> directory.
      </>
    ),
  },
  {
    title: 'Powered by React',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Extend or customize your website layout by reusing React. Docusaurus can
        be extended while reusing the same header and footer.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <div className={styles.main}>
      <section className={styles.coreSection}>
        <h2 className={styles.sectionTitle}>Built for real Angular builders</h2>
        <div className={styles.cards}>
          <div className={clsx('card padding--lg', styles.cardCustom)}>
            <h3>⚡ Directive-first</h3>
            <p>Use lightweight directives to compose drag-and-drop behaviors directly in templates — no custom wrappers or heavy abstractions.</p>
          </div>
          <div className={clsx('card padding--lg', styles.cardCustom)}>
            <h3>🔁 Reactive by design</h3>
            <p>Listen to drag events as observable streams. Integrate smoothly with Angular’s change detection and RxJS pipelines.</p>
          </div>
          <div className={clsx('card padding--lg', styles.cardCustom)}>
            <h3>🧩 Extensible & composable</h3>
            <p>Plug in your own logic, templates, and styles. From form builders to nested editors — ngx-builder-dnd adapts to your use case.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
