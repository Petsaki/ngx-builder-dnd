import React from 'react';

export default function ApiSelector({ value }: { value: string }) {
  return (
    <div style={{
      fontSize: "1.25rem",
      fontWeight: 600,
      marginBottom: "1rem",
      fontFamily: "monospace",
    }}>
      <code>
        {value}
      </code>
    </div>
  );
}
