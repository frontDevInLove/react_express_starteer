export interface Client {
    id: string;
    name: string;
    email: string;
}

export const clients: Client[] = [
    { id: "1", name: "Alice Tools", email: "alice@example.com" },
    { id: "2", name: "Bob Hammer",  email: "bob@example.com" },
    { id: "3", name: "Charlie Saw", email: "charlie@example.com" }
];
