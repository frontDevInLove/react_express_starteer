import { useEffect, useState } from "react";

type Client = {
    id: string;
    name: string;
    email: string;
};

type ApiResponse = {
    items: Client[];
};

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
    const [data, setData] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function load() {
            try {
                setLoading(true);
                const res = await fetch(`${API_URL}/api/clients`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json: ApiResponse = await res.json();
                if (!cancelled) setData(json.items ?? []);
            } catch (e: any) {
                if (!cancelled) setError(e?.message ?? "Unknown error");
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        load();
        return () => { cancelled = true; };
    }, []);

    if (loading) return <p style={{ padding: 16 }}>Загрузка…</p>;
    if (error)   return <p style={{ padding: 16, color: "crimson" }}>Ошибка: {error}</p>;
    if (!data.length) return <p style={{ padding: 16 }}>Клиентов нет</p>;

    return (
        <div style={{ padding: 16 }}>
            <h1 style={{ marginBottom: 12 }}>Клиенты</h1>
            <div style={{ overflowX: "auto" }}>
                <table style={{ borderCollapse: "collapse", width: "100%" }}>
                    <thead>
                    <tr>
                        <Th>ID</Th>
                        <Th>Имя</Th>
                        <Th>Email</Th>
                    </tr>
                    </thead>
                    <tbody>
                    {data.map((c) => (
                        <tr key={c.id}>
                            <Td>{c.id}</Td>
                            <Td>{c.name}</Td>
                            <Td>{c.email}</Td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Th({ children }: { children: React.ReactNode }) {
    return (
        <th
            style={{
                textAlign: "left",
                borderBottom: "1px solid #ddd",
                padding: "8px 10px",
                background: "#f8f8f8",
                fontWeight: 600
            }}
        >
            {children}
        </th>
    );
}

function Td({ children }: { children: React.ReactNode }) {
    return (
        <td style={{ borderBottom: "1px solid #eee", padding: "8px 10px" }}>
            {children}
        </td>
    );
}
