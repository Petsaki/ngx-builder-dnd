import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { EmailDropItem } from '../../app.component';
import { BuilderService } from '../../services/builder.service';
import { DefaultActionType } from '../../../../projects/ngx-builder-dnd/src/lib/models/block_action_model';
import { ContentBlockItem } from '../../models/block.model';

@Component({
  selector: 'app-block',
  templateUrl: './block.component.html',
  styleUrls: ['./block.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlockComponent {
  @Input() block!: ContentBlockItem;
  allowedBlocks: EmailDropItem[] = [EmailDropItem.Content];

  constructor(private _builderService: BuilderService) {}

  onAction(actionType: DefaultActionType): void {
    switch (actionType) {
      case 'edit':
        break;
      case 'clone':
        this.cloneBlock();
        break;
      case 'delete':
        this.removeBlock();
        break;
    }
  }

  removeBlock(): void {
    this._builderService.removeBlock(this.block.id);
  }

  cloneBlock(): void {
    this._builderService.cloneBlock(this.block.id);
  }
}
