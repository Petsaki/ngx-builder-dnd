export type NgxBooleanInput = string | boolean | null | undefined;

export function ngxCoerceBooleanProperty(value: any): boolean {
  return value != null && `${value}` !== 'false';
}
