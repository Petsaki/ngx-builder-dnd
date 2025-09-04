export interface BlockAction {
  icon: string;
  tooltip: string;
  ariaLabel: string;
  action: () => void;
}

export enum ActionType {
  Move = 1,
  Settings,
}
