import { useEffect, useState } from "react";

type Client = {
    id: string;
    name: string;
    email: string;
};

type ApiResponse = {
    items: Client[];
};

const API_URL = "";

export default function App() {
    const [data, setData] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // состояние для скрапера
    const [scraping, setScraping] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);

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

    async function handleScrape() {
        try {
            setScraping(true);
            setImageUrl(null);

            const res = await fetch(`${API_URL}/api/scraper`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } catch (e: any) {
            alert(`Ошибка: ${e?.message ?? "unknown"}`);
        } finally {
            setScraping(false);
        }
    }

    return (
        <div style={{ padding: 16 }}>
            <h1 style={{ marginBottom: 12 }}>Клиенты</h1>

            {/* таблица клиентов */}
            {loading ? (
                <p>Загрузка…</p>
            ) : error ? (
                <p style={{ color: "crimson" }}>Ошибка: {error}</p>
            ) : !data.length ? (
                <p>Клиентов нет</p>
            ) : (
                <div style={{ overflowX: "auto", marginBottom: 24 }}>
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
            )}

            {/* блок скрапера */}
            <div>
                <h2 style={{ marginBottom: 8 }}>Скрапер Ozon</h2>
                <button
                    onClick={handleScrape}
                    disabled={scraping}
                    style={{
                        padding: "8px 14px",
                        borderRadius: 6,
                        border: "1px solid #888",
                        background: scraping ? "#ccc" : "#eee",
                        cursor: scraping ? "default" : "pointer"
                    }}
                >
                    {scraping ? "Работаю…" : "Сделать скрин"}
                </button>

                {imageUrl && (
                    <div style={{ marginTop: 16 }}>
                        <h3>Результат:</h3>
                        <img
                            src={imageUrl}
                            alt="Scraper result"
                            style={{ maxWidth: "100%", border: "1px solid #ddd" }}
                        />
                    </div>
                )}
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
