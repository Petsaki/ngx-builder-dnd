import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { Orientation } from '../models';

/** Infers whether drag interactions should behave vertically or horizontally */
export const inferAxis = (edges: Edge[]): Orientation => {
  if (edges.some((edge) => edge === 'top' || edge === 'bottom')) {
    return 'vertical';
  }

  return 'horizontal';
};
