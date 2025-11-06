export interface ItemAction<TActionId> {
  id: TActionId;
  icon: string;
  tooltip: string;
  ariaLabel: string;
}

export type DefaultItemActionType = 'edit' | 'clone' | 'delete';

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
