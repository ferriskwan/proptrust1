export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { limit = 5, offset = 0 } = req.query;
    const url = `https://data.gov.sg/api/action/datastore_search?resource_id=d_8b84c4ee58e3cfc0ece0d773c8ca6abc&limit=${limit}&offset=${offset}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("HDB API Error:", error);
    res.status(500).json({ error: "Failed to fetch HDB data." });
  }
}
