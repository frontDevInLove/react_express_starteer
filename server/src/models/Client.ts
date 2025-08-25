import { Schema, model } from "mongoose";

export interface Client {
    id: string;
    name: string;
    email: string;
}

// Храним _id как string (совпадает с твоим id)
const ClientSchema = new Schema(
    {
        _id: { type: String, required: true },
        name: { type: String, required: true },
        email: { type: String, required: true },
    },
    { versionKey: false, timestamps: false }
);

export const ClientModel = model("Client", ClientSchema, "clients");
