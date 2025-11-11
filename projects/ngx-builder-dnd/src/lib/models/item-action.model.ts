/** An action that can be performed on an item. */
export interface ItemAction<TActionId> {
  /** Unique identifier of the action. */
  id: TActionId;
  /** Icon name representing the action. */
  icon: string;
  /** Tooltip text displayed on hover. */
  tooltip: string;
  /** Accessible label for screen readers. */
  ariaLabel: string;
}

/** The built-in item action types. */
export type DefaultItemActionType = 'edit' | 'clone' | 'delete';

/** Default item actions */
export const defaultItemActions: ItemAction<DefaultItemActionType>[] = [
  {
    id: 'edit',
    icon: 'edit',
    tooltip: 'Edit',
    ariaLabel: 'Edit Item',
  },
  {
    id: 'clone',
    icon: 'content_copy',
    tooltip: 'Clone',
    ariaLabel: 'Clone Item',
  },
  {
    id: 'delete',
    icon: 'delete',
    tooltip: 'Delete',
    ariaLabel: 'Delete Item',
  },
];
