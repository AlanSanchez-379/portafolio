"""Datos inventados y un Odoo de mentira que habla el mismo protocolo que el real."""
import random
import threading
from contextlib import contextmanager
from datetime import datetime, timedelta
from xmlrpc.server import SimpleXMLRPCRequestHandler, SimpleXMLRPCServer

CORTE = datetime(2026, 12, 31, 12, 0)
BASE = (21.0, -101.5)
DIAS = 14
USUARIO, CLAVE = "demo", "clave-de-mentira"
_NOMBRES = ("Raúl Sofía Iván Elena Mario Clara Óscar Nadia Hugo Irene Pablo Lidia "
            "Bruno Alma Saúl Vera Joel Mina Abel Rita Noé Dora Gael Inés").split()
_MODELOS = ["Camioneta 1 t", "Camión 3.5 t", "Van de reparto", "Motocicleta"]


def generar(semilla=11):
    r = random.Random(semilla)
    vehiculos, servicios, gps, velocidades, siniestros = [], [], {}, {}, []
    for i, nombre in enumerate(_NOMBRES, 1):
        placa, odo = f"DEMO-{i:02d}", r.randint(18_000, 140_000)
        en_taller = i in (7, 19)
        vehiculos.append({
            "id": i, "license_plate": placa, "model_id": [i % 4 + 1, _MODELOS[i % 4]],
            "driver_id": [i, f"{nombre} (ficticio)"], "odometer": float(odo),
            "state_id": [2, "En taller"] if en_taller else [1, "Operativa"], "active": True,
        })
        recorrido = r.choice([1500, 3200, 4800, 6100, 7400, 9300, 9600, 10400, 11800])
        for atras, dias in ((recorrido + 9800, 260), (recorrido, r.randint(20, 150))):
            servicios.append({
                "id": len(servicios) + 1, "vehicle_id": [i, placa], "service_type_id": [1, "Servicio preventivo"],
                "date": (CORTE - timedelta(days=dias)).date().isoformat(),
                "odometer": float(max(0, odo - atras)), "state": "done",
            })
        lejos, mudo = i in (4, 16), i in (11, 22)
        gps[placa] = {
            "lat": BASE[0] + (r.choice([-1, 1]) * r.uniform(.8, 1.05) if lejos else r.uniform(-.45, .45)),
            "lon": BASE[1] + r.uniform(-.45, .45),
            "ultima_senal": CORTE - (timedelta(hours=r.randint(8, 40)) if mudo else timedelta(minutes=r.randint(1, 50))),
        }
        tope = 104 if i % 5 == 0 else 88
        velocidades[placa] = [0 if en_taller else round(r.gauss(tope - 8, 6)) for _ in range(DIAS)]
    for n in range(17):
        siniestros.append({
            "folio": f"TKT-DEMO{n + 1:03d}", "placa": f"DEMO-{r.choice([3, 5, 5, 8, 10, 10, 14, 20, 21, 23]):02d}",
            "fecha": (CORTE - timedelta(days=r.randint(1, 180))).date().isoformat(),
            "responsable": r.choices(["Chofer propio", "Tercero", "Por determinar"], [5, 6, 2])[0],
            "descripcion": r.choice(["Golpe en defensa", "Rayón lateral", "Espejo roto", "Alcance en semáforo"]),
        })
    abiertos = [{"tipo": "Ticket de Mantenimiento", "placa": "DEMO-07"}]
    return {"vehiculos": vehiculos, "servicios": servicios, "gps": gps, "velocidades": velocidades,
            "siniestros": sorted(siniestros, key=lambda s: s["fecha"]), "tickets_abiertos": abiertos}


class _Rutas(SimpleXMLRPCRequestHandler):
    rpc_paths = ("/xmlrpc/2/common", "/xmlrpc/2/object")


@contextmanager
def odoo_simulado(datos):
    """Levanta el Odoo de mentira en un puerto libre y entrega su dirección."""
    tablas = {"fleet.vehicle": datos["vehiculos"], "fleet.vehicle.log.services": datos["servicios"]}

    def authenticate(base, usuario, clave, _):
        return 1 if (usuario, clave) == (USUARIO, CLAVE) else False

    def execute_kw(base, uid, clave, modelo, metodo, args, kw):
        if metodo != "search_read" or clave != CLAVE:
            raise PermissionError("Operación no permitida")
        filas = [f for f in tablas[modelo] if all(f[c] == v for c, _, v in args[0])]
        pagina = filas[kw["offset"]:kw["offset"] + kw["limit"]]
        return [{"id": f["id"], **{c: f[c] for c in kw["fields"]}} for f in pagina]

    with SimpleXMLRPCServer(("127.0.0.1", 0), _Rutas, logRequests=False, allow_none=True) as s:
        s.register_function(authenticate)
        s.register_function(execute_kw)
        threading.Thread(target=s.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{s.server_address[1]}"
        finally:
            s.shutdown()
