db = db.getSiblingDB('app_prod');

db.clients.insertMany([
    { _id: "1", name: "Alice Tools",   email: "alice@example.com" },
    { _id: "2", name: "Bob Hammer",    email: "bob@example.com" },
    { _id: "3", name: "Charlie Saw",   email: "charlie@example.com" }
]);
