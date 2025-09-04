import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable()
export class BuilderBlockHoverService {
  readonly BUILDER_BLOCK_ID = 'builder-block-hover-functionality';
  private _hoveredBlock$ = new BehaviorSubject<HTMLElement | null>(null);

  setHoveredBlock(blockEl: HTMLElement | null): void {
    this._hoveredBlock$.next(blockEl);
  }

  get hovered$(): Observable<HTMLElement | null> {
    return this._hoveredBlock$.asObservable();
  }
}
