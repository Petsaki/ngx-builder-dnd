import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { type Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

/**
 * Parent wrapper responsible for rendering the correct drop indicator based on
 * the current drag-and-drop instruction.
 *
 * Automatically selects between:
 * - `ngx-drop-edge-indicator` when the operation is a reorder action
 * - `ngx-drop-combine-indicator` when the operation represents a combine action
 *
 *
 * Example:
 * ```html
 * <ngx-drop-indicator
 *   [instruction]="instruction"
 *   [edge]="'top'"
 *   [gap]="'4px'"
 * ></ngx-drop-indicator>
 * ```
 */
@Component({
  selector: 'ngx-drop-indicator',
  templateUrl: './drop-indicator.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropIndicatorComponent {
  /** The edge where the drop indicator is placed. */
  @Input() edge!: Edge;
  /** The drag-and-drop instruction determining the indicator type. */
  @Input() instruction!: Instruction;
  /** The gap between the drop indicator and the target element. */
  @Input() gap!: string;

  /** Returns true if the operation is a combine action. */
  get isCombine(): boolean {
    return this.instruction?.operation === 'combine';
  }

  /** Returns true if the operation is a reorder action. */
  get isReorder(): boolean {
    return this.instruction?.operation === 'reorder-before' || this.instruction?.operation === 'reorder-after';
  }
}
