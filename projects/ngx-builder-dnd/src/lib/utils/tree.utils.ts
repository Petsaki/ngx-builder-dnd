import { TreeItem } from '../models/tree-state.model';

/** Identifier used for the root drop zone. */
export const parentDropZone = '__root__';

/** Removes a tree item by ID and returns a new tree structure. */
export const remove = <T extends TreeItem>(data: T[], id: string): T[] => {
  return data
    .filter((item) => item.id !== id)
    .map((item) => {
      if (hasChildren(item)) {
        return {
          ...item,
          children: remove(item.children, id),
        };
      }

      return item;
    });
};

/** Inserts a new item before the target ID within the tree. */
export const insertBefore = <T extends TreeItem>(data: T[], targetId: string, newItem: T): T[] => {
  // If item dropped inside parent
  if (targetId === parentDropZone) return [newItem, ...data];

  return data.flatMap((item) => {
    if (item.id === targetId) {
      return [newItem, item];
    }

    if (hasChildren(item)) {
      return {
        ...item,
        children: insertBefore(item.children, targetId, newItem),
      };
    }

    return item;
  });
};

/** Inserts a new item after the target ID within the tree. */
export const insertAfter = <T extends TreeItem>(data: T[], targetId: string, newItem: T): T[] => {
  // If item dropped inside parent
  if (targetId === parentDropZone) return [...data, newItem];

  return data.flatMap((item) => {
    if (item.id === targetId) {
      return [item, newItem];
    }

    if (hasChildren(item)) {
      return {
        ...item,
        children: insertAfter(item.children, targetId, newItem),
      };
    }

    return item;
  });
};

/** Adds a new item as a child of the target node. */
export const insertChild = <T extends TreeItem>(data: T[], targetId: string, newItem: T): T[] => {
  return data.flatMap((item) => {
    if (item.id === targetId) {
      return {
        ...item,
        isOpen: true,
        children: [newItem, ...(item.children ?? [])],
      };
    }

    if (!hasChildren(item)) {
      return item;
    }

    return {
      ...item,
      children: insertChild(item.children, targetId, newItem),
    };
  });
};

/** Finds a tree item by ID. */
export const find = <T extends TreeItem<any>>(data: T[], itemId: string): T | undefined => {
  for (const item of data) {
    if (item.id === itemId) {
      return item;
    }

    if (hasChildren(item)) {
      const found = find(item.children, itemId);

      if (found) return found;
    }
  }

  return undefined;
};

/** Returns the path of parent IDs leading to a specific tree item. */
export const getPathToItem = <T extends TreeItem>({ current, targetId, parentIds = [] }: { current: T[]; targetId: string; parentIds?: string[] }): string[] | undefined => {
  for (const item of current) {
    if (item.id === targetId) {
      return parentIds;
    }

    if (hasChildren(item)) {
      const nested = getPathToItem({
        current: item.children,
        targetId,
        parentIds: [...parentIds, item.id],
      });

      if (nested) return nested;
    }
  }

  return undefined;
};

/** Checks whether a tree item has children. */
export const hasChildren = <T extends TreeItem>(item: T): boolean => {
  return Array.isArray(item.children) && item.children.length > 0;
};
