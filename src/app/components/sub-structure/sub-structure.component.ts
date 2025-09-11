import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { EmailDropItem } from '../../app.component';
import { BuilderService } from '../../services/builder.service';

@Component({
  selector: 'app-sub-structure',
  templateUrl: './sub-structure.component.html',
  styleUrls: ['./sub-structure.component.sass'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubStructureComponent implements OnInit, AfterViewInit {
  @Input() subStructure!: any;
  allowedBlocksForSubStructure: EmailDropItem[] = [EmailDropItem.Content];
  allowedBlocks: EmailDropItem[] = [EmailDropItem.Content];

  @ViewChild('dropIndicatorContainer', { read: ViewContainerRef }) dropIndicatorContainerRef: ViewContainerRef;

  constructor(
    private _cdr: ChangeDetectorRef,
    private _builderService: BuilderService,
  ) {}

  ngOnInit() {}

  ngAfterViewInit(): void {
    this._cdr.detectChanges();
  }

  blockTrackBy(index: number, item: any): string {
    return item.id;
  }

  removeSubStructure(): void {
    this._builderService.removeBlock(this.subStructure.id);
  }

  cloneSubStructure(): void {
    if (this._builderService.subStructureMaxChildrenValidation(this.subStructure.id)) return;

    this._builderService.cloneBlock(this.subStructure.id);
  }
}
