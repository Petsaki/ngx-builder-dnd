import { ChangeDetectionStrategy, Component, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { EmailDropItem } from '../../app.component';
import { BuilderService } from '../../services/builder.service';
import { DefaultActionType } from '../../../../projects/ngx-builder-dnd/src/lib/models/block_action_model';

@Component({
  selector: 'app-structure',
  templateUrl: './structure.component.html',
  styleUrls: ['./structure.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StructureComponent implements OnInit {
  @Input() structure!: any;

  @ViewChild('dropIndicatorContainer', { read: ViewContainerRef, static: true }) dropIndicatorContainerRef: ViewContainerRef;

  allowedBlocksForStructure: EmailDropItem[] = [EmailDropItem.Structure];

  constructor(private _builderService: BuilderService) {}

  ngOnInit() {}

  blockTrackBy(index: number, item: any): string {
    return item.id;
  }

  onAction(actionType: DefaultActionType): void {
    switch (actionType) {
      case 'edit':
        break;
      case 'clone':
        this.cloneStructure();
        break;
      case 'delete':
        this.removeStructure();
        break;
    }
  }

  removeStructure(): void {
    this._builderService.removeBlock(this.structure.id);
  }

  cloneStructure(): void {
    this._builderService.cloneBlock(this.structure.id);
  }
}
