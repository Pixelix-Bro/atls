/// Lets TypeScript and editors understand .atls imports in .ts/.js files.
declare module '*.atls' {
  const component: { readonly name: string; setup(ctx: unknown): unknown }
  export default component
}
