import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';

/** The layout orientation of a draggable element. */
export type Orientation = 'horizontal' | 'vertical';

/** Maps edges to their corresponding orientation. */
export const edgeToOrientationMap: Record<Edge, Orientation> = {
  top: 'horizontal',
  bottom: 'horizontal',
  left: 'vertical',
  right: 'vertical',
};

/** CSS classes applied based on orientation. */
export const orientationStyles: Record<Orientation, string> = {
  horizontal: 'orientation-horizontal',
  vertical: 'orientation-vertical',
};

/** CSS classes applied based on edge position. */
export const edgeStyles: Record<Edge, string> = {
  top: 'edge-top',
  right: 'edge-right',
  bottom: 'edge-bottom',
  left: 'edge-left',
};
