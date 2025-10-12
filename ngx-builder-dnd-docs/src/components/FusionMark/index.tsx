import clsx from 'clsx';
import React, { ReactNode } from 'react'
// SVGs
import AngularLogo from './../../../static/img/landing_page/angular_icon.svg';
import PragmaticLogo from './../../../static/img/landing_page/pragmatic_drag_and_drop_logo.svg';
import PlusSymbolAngular from './../../../static/img/landing_page/plus_symbol_angular_colors.svg';
import PlusSymbolPragmatic from './../../../static/img/landing_page/plus_symbol_pragmatic_colors.svg';

import styles from './index.module.css';

export default function FusionMark(): ReactNode {
  return (
    <div className={clsx(styles.logosContainer)}>
      <PragmaticLogo className={clsx(styles.pragmaticLogo)} />
      <div className={styles.plusSymbolWrapper}>
        <PlusSymbolAngular className={clsx(styles.plusSymbolLogo, styles.plusSymbolAngular)} />
        <PlusSymbolPragmatic className={clsx(styles.plusSymbolLogo, styles.plusSymbolPragmatic)} />
      </div>
      <AngularLogo className={clsx(styles.angularLogo)} />
    </div>
  );
}
