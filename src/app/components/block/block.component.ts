import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { EmailDropItem } from '../../app.component';
import { BuilderService } from '../../services/builder.service';

@Component({
  selector: 'app-block',
  templateUrl: './block.component.html',
  styleUrls: ['./block.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlockComponent {
  @Input() block!: any;
  allowedBlocks: EmailDropItem[] = [EmailDropItem.Content];

  constructor(private _builderService: BuilderService) {}

  removeBlock(): void {
    this._builderService.removeBlock(this.block.id);
  }

  cloneBlock(): void {
    this._builderService.cloneBlock(this.block.id);
  }
}
