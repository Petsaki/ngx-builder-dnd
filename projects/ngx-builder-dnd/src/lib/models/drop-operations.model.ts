import type { Operation, Availability } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

/** Maps drag-and-drop operations to their availability status. */
export type DropOperations = Partial<Record<Operation, Availability>>;
