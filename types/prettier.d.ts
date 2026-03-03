// Type declarations for prettier plugins that don't have @types packages
declare module "prettier/plugins/babel" {
  const plugin: any;
  export default plugin;
  export const parsers: any;
}

declare module "prettier/plugins/estree" {
  const plugin: any;
  export default plugin;
}

declare module "prettier/plugins/typescript" {
  const plugin: any;
  export default plugin;
  export const parsers: any;
}

declare module "prettier/plugins/css" {
  const plugin: any;
  export default plugin;
  export const parsers: any;
}

declare module "prettier/plugins/html" {
  const plugin: any;
  export default plugin;
  export const parsers: any;
}
