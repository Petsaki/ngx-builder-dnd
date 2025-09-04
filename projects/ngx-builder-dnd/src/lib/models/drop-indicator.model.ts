import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';

export type Orientation = 'horizontal' | 'vertical';

export const edgeToOrientationMap: Record<Edge, Orientation> = {
  top: 'horizontal',
  bottom: 'horizontal',
  left: 'vertical',
  right: 'vertical',
};

export const orientationStyles: Record<Orientation, string> = {
  horizontal: 'orientation-horizontal',
  vertical: 'orientation-vertical',
};

export const edgeStyles: Record<Edge, string> = {
  top: 'edge-top',
  right: 'edge-right',
  bottom: 'edge-bottom',
  left: 'edge-left',
};
