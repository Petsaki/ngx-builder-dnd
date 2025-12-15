export type DirectiveDocKey =
  | 'Drop List Directive'
  | 'Drop Zone Directive'
  | 'Drag Drop Zone Directive'
  | 'Drop Indicator Directive'
  | 'Hover Indicator Directive'
  | 'Abstract Item Actions Directive'
  | 'Action Menu Directive';

export type ComponentDocKey =
  | 'Drag List Component'
  | 'Drag Source Component'
  | 'Drag Source List Component'
  | 'Drag Preview Component'
  | 'Drop Indicator Component'
  | 'Item Actions Component';

export type ServiceDocKey = 'Tree State Service' | 'Item Hover Service' | 'Item Selection Service';

export type CoreDocKey = 'Base Drop Zone' | 'Drop Zone' | 'Drag Drop Zone';

export type ModelDocKey =
  | 'Tree State Model'
  | 'Drag Source Model'
  | 'DnD Item Model'
  | 'Drop Indicator Model'
  | 'Drop Operations Model'
  | 'Item Action Model'
  | 'Preview Component Model';

export type UtilDocKey = 'Tree Utils';

export type TempalteGuardsDocKey = 'Drag Source Template Directive' | 'Drop List Template Directive' | 'Item Action Template Directive';

export type RelatedDocKey = DirectiveDocKey | ComponentDocKey | ServiceDocKey | CoreDocKey | ModelDocKey | UtilDocKey | TempalteGuardsDocKey;
