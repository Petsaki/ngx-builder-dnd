import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { edgeStyles, edgeToOrientationMap, Orientation, orientationStyles } from '../../models/drop-indicator.model';

/**
 * Displays a visual indicator for valid drop positions during drag-and-drop operations.
 *
 * Adjusts its orientation and positioning dynamically based on the current edge.
 *
 * Example:
 * ```html
 * <ngx-drop-edge-indicator [edge]="'top'" [gap]="'4px'"></ngx-drop-edge-indicator>
 * ```
 */
@Component({
  selector: 'ngx-drop-edge-indicator',
  templateUrl: './drop-edge-indicator.component.html',
  styleUrls: ['./drop-edge-indicator.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropEdgeIndicatorComponent implements OnChanges {
  /** The edge where the drop indicator is placed. */
  @Input() edge!: Edge;
  /** The gap between the drop indicator and the target element. */
  @Input() gap!: string;

  strokeSize = 2;
  terminalSize = 8;
  offsetToAlignTerminalWithLine = (this.strokeSize - this.terminalSize) / 2;

  orientation: Orientation = 'horizontal';
  edgeClass = '';
  orientationClass = '';

  cssVars: Record<string, string> = {};

  ngOnChanges(_changes: SimpleChanges): void {
    this.updateStyles();
  }

  private updateStyles(): void {
    this.orientation = edgeToOrientationMap[this.edge];
    this.orientationClass = orientationStyles[this.orientation];
    this.edgeClass = edgeStyles[this.edge];

    this.cssVars = {
      '--line-thickness': `${this.strokeSize}px`,
      '--line-offset': `calc(-0.5 * (${this.gap} + ${this.strokeSize}px))`,
      '--offset-terminal': `${this.offsetToAlignTerminalWithLine}px`,
    };
  }
}
