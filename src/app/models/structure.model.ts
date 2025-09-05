import { StructureType } from '../app.component';

type StructureInfo = {
  columns: number;
  weights?: number[];
};

export const structureConfigMap: Record<StructureType, StructureInfo> = {
  'Col-1': { columns: 1 },
  'Col-2': { columns: 2 },
};
