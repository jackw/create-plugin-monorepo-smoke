import React from 'react';

export function Badge({ text }: { text: string }) {
  return <span data-testid="shared-badge">{text}</span>;
}
