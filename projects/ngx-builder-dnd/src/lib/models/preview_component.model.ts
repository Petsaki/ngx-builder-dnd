import { BlockTreeItem } from './builder-blocks.model';
import { TDraggableData } from './draggable-item.model';

/**
 * Contract for components used as custom drag previews.
 *
 * The generic `T` is the data type that represents
 * the draggable item (e.g., TDraggableData or BlockTreeItem).
 */
export interface PreviewComponent<T extends TDraggableData<any> | BlockTreeItem<any>> {
  /**
   * The draggable data for this preview.
   * This must be provided by the library.
   */
  data: T;
}
