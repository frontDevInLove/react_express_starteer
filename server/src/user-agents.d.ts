declare module "user-agents" {
    export default class UserAgent {
        constructor(options?: Record<string, any>);
        toString(): string;
        data?: Record<string, any>;
    }
}
