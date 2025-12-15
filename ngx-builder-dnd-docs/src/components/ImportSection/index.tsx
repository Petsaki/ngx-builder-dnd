import React, { ReactNode } from 'react'
import CodeBlock from '@theme/CodeBlock';

interface ImportSnippetProps {
  name?: string;
  from?: string;
}

export default function ImportSection({ name = 'DndModule', from = 'ngx-builder-dnd' }: ImportSnippetProps): ReactNode {
  const names = Array.isArray(name) ? name.join(', ') : name;
  const code = `import { ${names} } from '${from}';`;

  return (
    <>
      <CodeBlock language="ts">{code}</CodeBlock>
    </>
  );
}
