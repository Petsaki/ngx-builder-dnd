import React, { ReactNode } from 'react'
import Admonition from '@theme/Admonition';
import Link from '@docusaurus/Link';


interface DirectiveLink {
  label: string;
  href: string;
}

interface RequiredDirectivesProps {
  name: string;
  directives: (string | DirectiveLink)[];
}

export default function RequiredDirectives({ name, directives }: RequiredDirectivesProps): ReactNode {
  return (
    <Admonition type="danger" title="Required Directives">
      <p>
        <code>{name}</code> <b>must</b> be used on an element that has{' '}
        <b>
          {directives?.length > 1
          ? 'one of the following directives'
          : 'the following directive'}
        </b>
        , otherwise it will throw an error:
      </p>

      <ul>
        {directives?.map((d) => (
          <li key={typeof d === 'string' ? d : d.href}>
            {typeof d === 'string' ? (
              <code>{d}</code>
            ) : (
              <Link to={d.href}>
                <code>{d.label}</code>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </Admonition>
  );
}
