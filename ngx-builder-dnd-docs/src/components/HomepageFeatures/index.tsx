import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: '🧩 Directive-Driven',
    description: (
      <>
        Keep your templates declarative and clean, everything is powered by Angular directives. No extra components or custom lifecycle needed.
        No setup, no boilerplate. Just plug and build.
      </>
    ),
  },
  {
    title: '🎨 Bring Your Own UI',
    description: (
      <>
        ngx-builder-dnd doesn't force any layout or style. You control the structure, templates and interactions, the library simply powers the drag-and-drop logic beneath it.
      </>
    ),
  },
  {
    title: '⚙️ Fully Extensible',
    description: (
      <>
        Extend, hook into, or override behavior with ease.
        Built atop Pragmatic DnD, every event, action, and handler is accessible, letting you fine-tune behavior for any use case.
      </>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('card padding--lg', styles.cardCustom)}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <div className={clsx('container', styles.main)}>
      <section className={styles.coreSection}>
        <h2 className={styles.sectionTitle}>A Directive-Driven Foundation for Drag & Drop</h2>
        <div className={styles.cards}>
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </section>
    </div>
  );
}
