declare module '@testing-library/user-event' {
  // Minimal typings to satisfy TypeScript for `userEvent.setup()` in tests.
  export type UserEvent = any;
  export function setup(options?: any): UserEvent;
  const userEvent: UserEvent & { setup?: (options?: any) => UserEvent };
  export default userEvent;
}
