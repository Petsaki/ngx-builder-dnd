import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable()
export class ItemHoverService {
  readonly ITEM_HOVER_ATTR = 'data-ngx-item-hover';
  private _hoveredItem$ = new BehaviorSubject<HTMLElement | null>(null);
  private _hoveredElement: HTMLElement | null = null;

  setHoveredItem(itemElement: HTMLElement | null): void {
    this._hoveredItem$.next(itemElement);
  }

  get hovered$(): Observable<HTMLElement | null> {
    return this._hoveredItem$.asObservable();
  }

  set hoveredElement(element: HTMLElement | null) {
    this._hoveredElement = element;
  }

  get hoveredElement(): HTMLElement | null {
    return this._hoveredElement;
  }
}
