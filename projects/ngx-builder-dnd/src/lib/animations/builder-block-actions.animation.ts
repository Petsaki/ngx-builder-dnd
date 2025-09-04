import { trigger, state, style, transition, animate } from '@angular/animations';

export const BlockActionsAnimation = [
  trigger('fadeInOut', [state('show', style({ opacity: 1, height: '*' })), state('hide', style({ opacity: 0 })), transition('show <=> hide', animate('.12s ease-in'))]),
];
