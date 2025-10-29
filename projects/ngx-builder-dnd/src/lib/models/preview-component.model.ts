import { DndTreeItem } from './dnd-item.model';
import { DragSourceData } from './drag-source.model';

/**
 * Contract for components used as custom drag previews.
 *
 * The generic `T` is the data type that represents
 * the draggable item (e.g., DragSourceData or DndTreeItem).
 */
export interface PreviewComponent<T extends DragSourceData<any> | DndTreeItem> {
  /**
   * The draggable data for this preview.
   * This must be provided by the library.
   */
  data: T;
}
