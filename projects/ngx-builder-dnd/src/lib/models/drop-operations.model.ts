import type { Operation, Availability } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

export type DropOperations = Partial<Record<Operation, Availability>>;
