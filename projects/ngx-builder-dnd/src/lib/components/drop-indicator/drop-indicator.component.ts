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
 * <ngx-drop-indicator [edge]="'top'" [gap]="'4px'"></ngx-drop-indicator>
 * ```
 */
@Component({
  selector: 'ngx-drop-indicator',
  templateUrl: './drop-indicator.component.html',
  styleUrls: ['./drop-indicator.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropIndicatorComponent implements OnChanges {
  @Input() edge!: Edge;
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
