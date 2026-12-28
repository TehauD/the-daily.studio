"""Small client for FORGE's local API, shared by the command-line tools (validate.py, make_packs.py)."""
from __future__ import annotations

import json
import time
import urllib.error
import urllib.request

ACTOR = "validation kit"


class Api:
    def __init__(self, base: str):
        self.base = base.rstrip("/")
        self.token = self.get("/api/system/session")["token"]

    def _req(self, method: str, path: str, body: dict | None = None):
        data = json.dumps(body).encode() if body is not None else None
        req = urllib.request.Request(self.base + path, data=data, method=method,
                                     headers={"Content-Type": "application/json", "X-Forge-Actor": ACTOR,
                                              **({"X-Forge-Token": self.token} if getattr(self, "token", None) else {})})
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.loads(r.read() or b"null")
        except urllib.error.HTTPError as e:
            detail = e.read().decode(errors="replace")
            try:
                detail = json.loads(detail).get("detail", detail)
            except ValueError:
                pass
            raise SystemExit(f"\nFORGE refused {method} {path}: {e.code} {detail}")
        except urllib.error.URLError as e:
            raise SystemExit(f"\nCannot reach FORGE at {self.base} ({e.reason}). Start it first (scripts\\launch.ps1).")

    def get(self, path: str):
        return self._req("GET", path)

    def post(self, path: str, body: dict | None = None):
        return self._req("POST", path, body or {})

    def wait(self, job: dict, what: str) -> None:
        jid, t0, last = job["id"], time.time(), ""
        while True:
            j = self.get(f"/api/jobs/{jid}")
            st = j.get("status")
            line = f"   {what}: {st} · {int(time.time() - t0)} s"
            if line != last:
                print("\r" + line.ljust(70), end="", flush=True)
                last = line
            if st in ("completed", "failed", "cancelled"):
                print()
                if st != "completed":
                    evs = (self.get(f"/api/jobs/{jid}/log") or {}).get("events", [])[-15:]
                    tail = "\n".join(e.get("text") or json.dumps(e) for e in evs)
                    raise SystemExit(f"\n{what} {st}. Last log lines:\n{tail}\nSee the job in FORGE's job dock for the full log.")
                return
            time.sleep(5)


def pick(models: list[dict], q: str, role: str) -> dict:
    hits = [m for m in models if q == m["id"]] or [m for m in models if q.lower() in m["name"].lower()]
    if not hits:
        raise SystemExit(f"No {role} model matches '{q}'. Use --list-models (run discovery in the Model Observatory first).")
    if len(hits) > 1:
        names = "\n  ".join(f"{m['id']}  {m['name']}  ({m['provider']})" for m in hits)
        raise SystemExit(f"'{q}' matches several models; pass the id:\n  {names}")
    return hits[0]
