import { withAuth } from "utils/auth";
import { NOTES_FILE, readJsonFile, validateNotes, writeJsonFileAtomic } from "launchly/store";

// Launchly notes persistence. Wrapped in upstream withAuth (allowed-host +
// optional NextAuth); still no auth of its own when upstream auth is off: run behind a trusted
// network, VPN, or reverse-proxy auth (see README security note).
function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "GET, POST, PUT, OPTIONS");
    return res.status(204).end();
  }

  if (req.method === "GET") {
    try {
      return res.status(200).json(readJsonFile(NOTES_FILE));
    } catch (error) {
      if (error.code === "ENOENT") return res.status(200).json({ version: 1, notes: "", updatedAt: null });
      return res.status(500).json({ error: "read_failed" });
    }
  }

  if (req.method !== "POST" && req.method !== "PUT") {
    res.setHeader("Allow", "GET, POST, PUT, OPTIONS");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  try {
    const payload = validateNotes(req.body || {});
    writeJsonFileAtomic(NOTES_FILE, payload);
    return res.status(200).json(payload);
  } catch (error) {
    return res.status(400).json({ error: "invalid_payload", message: error.message });
  }
}

export default withAuth(handler);
