import ImportSection from '@site/src/components/ImportSection';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';

interface UsageProps {
  name?: string;
  selector: string;
}

export default function Usage({ name, selector }: UsageProps) {
  return (
    <blockquote>
      <Heading as="h3" id={`import-${selector}`}>Import</Heading>
      <ImportSection name={ name } />

      <Heading as="h3" id={`selector-${selector}`}>Selector</Heading>
      <CodeBlock language="html">{ selector }</CodeBlock>
    </blockquote>
  );
}
