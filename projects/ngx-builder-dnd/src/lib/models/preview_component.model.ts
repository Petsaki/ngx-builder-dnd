/**
 * Contract for components used as custom drag previews.
 *
 * The generic `T` is the data type that represents
 * the draggable item (e.g., TDraggableData or BlockTreeItem).
 */
export interface PreviewComponent<T> {
  /**
   * The draggable data for this preview.
   * This must be provided by the library.
   */
  data: T;
}
