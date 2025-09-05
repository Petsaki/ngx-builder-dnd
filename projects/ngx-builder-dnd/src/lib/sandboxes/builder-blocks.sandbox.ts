import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { find, getPathToItem, hasChildren, insertAfter, insertBefore, insertChild, remove } from '../utils/builder-blocks.util';
import { TreeAction, TreeItem, TreeState } from '../models/tree-state.model';
import type { Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

@Injectable()
export class BuilderBlocksSandbox {
  private _tree$ = new BehaviorSubject<TreeState>({
    data: [],
    lastAction: null,
  });

  get tree$(): Observable<TreeState> {
    return this._tree$.asObservable();
  }

  get tree(): TreeState {
    return this._tree$.getValue();
  }

  previousPathItemId: string = undefined;
  previousPath: string[] = undefined;

  setList(list: TreeItem[]): void {
    this._tree$.next({ data: list, lastAction: null });
  }

  getPathToItem = (targetId: string): string[] => {
    if (this.previousPathItemId === targetId) return this.previousPath;

    const newPath =
      getPathToItem({
        current: this.tree.data,
        targetId,
      }) ?? [];

    this.previousPathItemId = targetId;
    this.previousPath = newPath;

    return newPath;
  };

  constructor() {}

  updateTreeState(currentState: TreeState, treeAction: TreeAction): void {
    const newData = this.applyTreeAction(currentState.data, treeAction);

    if (newData !== currentState.data) {
      currentState.data.length = 0;
      currentState.data.push(...newData);
    }

    this._tree$.next({
      data: currentState.data,
      lastAction: treeAction,
    });
  }

  private applyTreeAction(treeItems: TreeItem[], treeAction: TreeAction): TreeItem[] {
    if (treeAction.type === 'add') {
      const newItem = treeAction.item;
      const { instruction } = treeAction;

      if (!newItem) {
        console.warn('Add action missing item');

        return treeItems;
      }

      if (!treeItems.length) {
        return [newItem];
      }

      return this.applyInstruction(treeItems, instruction, treeAction.targetId, newItem);
    }

    const targetItem = find(treeItems, treeAction.itemId);

    if (!targetItem) return treeItems;

    if (treeAction.type === 'instruction') {
      const { instruction } = treeAction;

      if (treeAction.itemId === treeAction.targetId || instruction.blocked) return treeItems;

      const updatedTree = remove(treeItems, treeAction.itemId);

      return this.applyInstruction(updatedTree, instruction, treeAction.targetId, targetItem);
    }

    const toggleItemState = (node: TreeItem): TreeItem => {
      if (!hasChildren(node)) return node;
      if (node.id === treeAction.itemId) return { ...node };

      return { ...node, children: node.children.map(toggleItemState) };
    };

    if (treeAction.type === 'toggle') return treeItems.map(toggleItemState);

    if (treeAction.type === 'modal-move') {
      let updatedTree = remove(treeItems, targetItem.id);
      const siblingItems = this.findSiblingItems(updatedTree, treeAction.targetId);

      if (siblingItems.length === 0) {
        updatedTree = treeAction.targetId === '' ? [targetItem] : insertChild(updatedTree, treeAction.targetId, targetItem);
      } else if (treeAction.index === siblingItems.length) {
        updatedTree = insertAfter(updatedTree, siblingItems[siblingItems.length - 1].id, targetItem);
      } else {
        updatedTree = insertBefore(updatedTree, siblingItems[treeAction.index].id, targetItem);
      }

      return updatedTree;
    }

    return treeItems;
  }

  private applyInstruction(tree: TreeItem[], instruction: Instruction, targetId: string, item: TreeItem): TreeItem[] {
    switch (instruction.operation) {
      case 'reorder-before':
        return insertBefore(tree, targetId, item);
      case 'reorder-after':
        return insertAfter(tree, targetId, item);
      case 'combine':
        return insertChild(tree, targetId, item);
      default:
        console.warn('Unhandled instruction operation:', instruction);

        return tree;
    }
  }

  private findSiblingItems(treeItems: TreeItem[], parentId: string): TreeItem[] {
    if (parentId === '') return treeItems;
    const parentItem = find(treeItems, parentId);

    if (!parentItem) throw new Error('Invalid parent ID for tree operation.');

    return parentItem.children;
  }

  dispatch(action: TreeAction): void {
    this.updateTreeState(this.tree, action);
  }

  getMoveTargets = ({ itemId }: { itemId: string }): TreeItem[] => {
    const stack = [...this.tree.data];
    const targets: TreeItem[] = [];

    while (stack.length) {
      const node = stack.pop();

      if (!node || node.id === itemId) continue;

      targets.push(node);
      stack.push(...node.children);
    }

    return targets;
  };

  getChildrenOfItem(itemId: string): TreeItem[] {
    if (itemId === '') {
      return this.tree.data;
    }

    const item = find(this.tree.data, itemId);

    if (!item) {
      throw Error("Builder's block item does not exists.");
    }

    return item.children;
  }
}
