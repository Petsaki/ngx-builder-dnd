import React from 'react';
import { relatedDocs } from '../../utils/related-docs.util';
import { RelatedDocKey } from '../../models/docs-keys.model';

interface SeeAlsoProps {
  keys: RelatedDocKey[];
}

const SeeAlso = ({ keys }: SeeAlsoProps) => {
  return (
      <ul>
        {keys.map((key) => {
          const doc = relatedDocs.get(key);
          return (
            <li key={key}>
              <a href={doc.link}>{key}</a> - {doc.description}
            </li>
          );
        })}
      </ul>
  );
};

export default SeeAlso;
