import clsx from 'clsx';
import React, { ReactNode } from 'react'
import NgxBuilderDndLogo from './../../../static/img/ngx_builder_dnd_logo.svg';

import styles from './index.module.css';

export default function Logo(): ReactNode {
  return (
    <div className={clsx(styles.logosContainer)}>
      <NgxBuilderDndLogo className={clsx(styles.ngxBuilderDndLogo)} />
    </div>
  );
}
