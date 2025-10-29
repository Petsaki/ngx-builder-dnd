import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable()
export class ItemHoverService {
  readonly ITEM_HOVER_ATTR = 'data-builder-block-hover';
  private _hoveredItem$ = new BehaviorSubject<HTMLElement | null>(null);

  setHoveredItem(blockEl: HTMLElement | null): void {
    this._hoveredItem$.next(blockEl);
  }

  get hovered$(): Observable<HTMLElement | null> {
    return this._hoveredItem$.asObservable();
  }
}
