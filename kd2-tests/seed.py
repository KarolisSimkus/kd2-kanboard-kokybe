#!/usr/bin/env python3
"""KD2 Kanboard duomenų paruošimas (tik Python standartinė biblioteka).

  python seed.py setup     - sukuria naudotojus, projektus A ir B, 3 stulpelius,
                             žymeklio užduotį; įrašo ids.json
  python seed.py tasks N   - papildo projektą A atviromis užduotimis, kol jų bus lygiai N

Aplinkos kintamieji: TOKEN (privaloma, Settings -> API), BASE (numatyta http://localhost:8080)
"""
import base64
import json
import os
import sys
import urllib.request

BASE = os.environ.get("BASE", "http://localhost:8080")
TOKEN = os.environ.get("TOKEN")
PASSWORD = "Test12345!"
MARKER = "SLAPTA-A-UZDUOTIS"
COLUMNS = ["Planuojama", "Vykdoma", "Atlikta"]
IDS_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ids.json")


def rpc(method, **params):
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    auth = base64.b64encode(f"jsonrpc:{TOKEN}".encode()).decode()
    req = urllib.request.Request(
        BASE + "/jsonrpc.php",
        data=body,
        headers={"Content-Type": "application/json", "Authorization": "Basic " + auth},
    )
    with urllib.request.urlopen(req) as r:
        data = json.load(r)
    if "error" in data:
        raise RuntimeError(f"{method}: {data['error']}")
    return data["result"]


def ensure_user(username, name):
    user = rpc("getUserByName", username=username)
    if user:
        return int(user["id"])
    uid = rpc("createUser", username=username, password=PASSWORD, name=name, role="app-user")
    if not uid:
        raise RuntimeError(f"Nepavyko sukurti naudotojo {username}")
    return int(uid)


def sorted_columns(pid):
    return sorted(rpc("getColumns", project_id=pid), key=lambda c: int(c["position"]))


def setup_project(name, members):
    if rpc("getProjectByName", name=name):
        sys.exit(f"Projektas '{name}' jau yra. Pradėkite nuo švarios DB (žr. instrukcijas).")
    pid = int(rpc("createProject", name=name))
    for uid, role in members:
        if not rpc("addProjectUser", project_id=pid, user_id=uid, role=role):
            raise RuntimeError(f"addProjectUser {uid} {role} nepavyko")
    cols = sorted_columns(pid)
    for col, title in zip(cols, COLUMNS):
        rpc("updateColumn", column_id=int(col["id"]), title=title)
    for col in cols[len(COLUMNS):]:
        rpc("removeColumn", column_id=int(col["id"]))
    for title in COLUMNS[len(cols):]:
        rpc("addColumn", project_id=pid, title=title)
    col_ids = [int(c["id"]) for c in sorted_columns(pid)]
    swimlane = int(rpc("getActiveSwimlanes", project_id=pid)[0]["id"])
    return pid, col_ids, swimlane


def cmd_setup():
    users = {
        "vadovas": ensure_user("vadovas", "Projekto vadovas"),
        "narys": ensure_user("narys", "Projekto narys"),
        "stebetojas": ensure_user("stebetojas", "Projekto stebetojas"),
        "narysB": ensure_user("narysB", "B projekto narys"),
    }
    pa, cols_a, swim_a = setup_project("Projektas A", [
        (users["vadovas"], "project-manager"),
        (users["narys"], "project-member"),
        (users["stebetojas"], "project-viewer"),
    ])
    pb, cols_b, _ = setup_project("Projektas B", [(users["narysB"], "project-member")])
    marker = int(rpc("createTask", title=MARKER, project_id=pa, column_id=cols_a[0],
                     owner_id=users["narys"], description="Privati A projekto užduotis (M3/M4 žymeklis)"))
    rpc("createTask", title="B projekto užduotis", project_id=pb, column_id=cols_b[0])
    ids = {
        "projectA": pa, "projectB": pb, "columnsA": cols_a, "columnsB": cols_b,
        "swimlaneA": swim_a, "markerTaskId": marker, "markerTitle": MARKER,
        "users": users, "password": PASSWORD,
    }
    with open(IDS_FILE, "w", encoding="utf-8") as f:
        json.dump(ids, f, indent=2, ensure_ascii=False)
    print(json.dumps(ids, indent=2, ensure_ascii=False))


def cmd_tasks(n):
    with open(IDS_FILE, encoding="utf-8") as f:
        ids = json.load(f)
    existing = len(rpc("getAllTasks", project_id=ids["projectA"], status_id=1))
    missing = n - existing
    if missing < 0:
        sys.exit(f"Projekte A jau {existing} atvirų užduočių (> {n}). Atkurkite mažesnę kopiją.")
    for i in range(missing):
        rpc("createTask", title=f"Užduotis {existing + i + 1:04d}", project_id=ids["projectA"],
            column_id=ids["columnsA"][i % 3], owner_id=ids["users"]["narys"],
            color_id="blue", description="Sintetiniai KD2 duomenys")
    total = len(rpc("getAllTasks", project_id=ids["projectA"], status_id=1))
    print(f"Projekte A atvirų užduočių: {total}")


if __name__ == "__main__":
    if not TOKEN:
        sys.exit("Nustatykite TOKEN: $env:TOKEN='...' (Kanboard Settings -> API)")
    if len(sys.argv) >= 2 and sys.argv[1] == "setup":
        cmd_setup()
    elif len(sys.argv) == 3 and sys.argv[1] == "tasks":
        cmd_tasks(int(sys.argv[2]))
    else:
        sys.exit(__doc__)
