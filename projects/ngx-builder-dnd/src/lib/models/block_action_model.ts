export interface BlockAction<TActionId> {
  id: TActionId;
  icon: string;
  tooltip: string;
  ariaLabel: string;
}

export type DefaultActionType = 'edit' | 'clone' | 'delete';

export const defaultActions: BlockAction<DefaultActionType>[] = [
  {
    id: 'edit',
    icon: 'edit',
    tooltip: 'Edit',
    ariaLabel: 'Edit Block',
  },
  {
    id: 'clone',
    icon: 'content_copy',
    tooltip: 'Clone',
    ariaLabel: 'Clone Block',
  },
  {
    id: 'delete',
    icon: 'delete',
    tooltip: 'Delete',
    ariaLabel: 'Delete Block',
  },
];
