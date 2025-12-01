import { BehaviorSubject, distinctUntilChanged } from 'rxjs';
import { DragState } from '../models';
import { Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/dist/types/list-item';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';

export class DndStateManager {
  private _dropTarget$ = new BehaviorSubject<DragState>('idle');
  private _instruction$ = new BehaviorSubject<Instruction | null>(null);
  private _closestEdge$ = new BehaviorSubject<Edge | null>(null);

  readonly dropTarget$ = this._dropTarget$.pipe(distinctUntilChanged());

  readonly instruction$ = this._instruction$.pipe(
    distinctUntilChanged((prev, curr) => {
      if (prev === curr) return true;
      if (!prev || !curr) return false;

      return prev.operation === curr.operation && prev.blocked === curr.blocked && prev.axis === curr.axis;
    }),
  );

  readonly closestEdge$ = this._closestEdge$.pipe(distinctUntilChanged());

  get dropTarget(): DragState {
    return this._dropTarget$.value;
  }

  get instruction(): Instruction | null {
    return this._instruction$.value;
  }

  get closestEdge(): Edge | null {
    return this._closestEdge$.value;
  }

  updateInstruction(instruction: Instruction | null): void {
    this._instruction$.next(instruction);
  }

  updateDropTarget(state: DragState): void {
    this._dropTarget$.next(state);
  }

  updateClosestEdge(edge: Edge | null): void {
    this._closestEdge$.next(edge);
  }

  destroy(): void {
    this._dropTarget$.complete();
    this._instruction$.complete();
    this._closestEdge$.complete();
  }
}
