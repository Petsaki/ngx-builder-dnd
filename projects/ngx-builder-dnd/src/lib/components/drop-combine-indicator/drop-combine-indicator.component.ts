import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Displays a full-area overlay when a draggable item is eligible to combine with
 * the target item.
 *
 * Example:
 * ```html
 * <ngx-drop-combine-indicator></ngx-drop-combine-indicator>
 * ```
 */
@Component({
  selector: 'ngx-drop-combine-indicator',
  template: '',
  styleUrls: ['./drop-combine-indicator.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropCombineIndicatorComponent {
  constructor() {}
}
