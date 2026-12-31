"""Lector de Odoo por su API externa (XML-RPC). Solo lee: nunca crea ni modifica registros."""
from xmlrpc.client import ServerProxy

CAMPOS_VEHICULO = ["license_plate", "model_id", "driver_id", "odometer", "state_id"]
CAMPOS_SERVICIO = ["vehicle_id", "service_type_id", "date", "odometer", "state"]


class ErrorOdoo(Exception):
    pass


def _nombre(relacion):
    """Odoo entrega las relaciones como [id, nombre], o False si están vacías."""
    return relacion[1] if relacion else None


class ClienteOdoo:
    def __init__(self, url, base, usuario, clave_api, lote=100):
        self._base, self._clave, self._lote = base, clave_api, lote
        self._modelos = ServerProxy(f"{url}/xmlrpc/2/object", allow_none=True)
        self._uid = ServerProxy(f"{url}/xmlrpc/2/common", allow_none=True).authenticate(base, usuario, clave_api, {})
        if not self._uid:
            raise ErrorOdoo("Odoo rechazó el usuario o la clave de API")

    def _leer(self, modelo, filtro, campos):
        """Lee por lotes para no pedir toda la tabla en una sola llamada."""
        filas, desde = [], 0
        while True:
            lote = self._modelos.execute_kw(
                self._base, self._uid, self._clave, modelo, "search_read", [filtro],
                {"fields": campos, "limit": self._lote, "offset": desde, "order": "id"},
            )
            filas += lote
            if len(lote) < self._lote:
                return filas
            desde += self._lote

    def vehiculos(self):
        return [
            {
                "id": v["id"],
                "placa": v["license_plate"] or f"SIN-PLACA-{v['id']}",
                "modelo": _nombre(v["model_id"]),
                "chofer": _nombre(v["driver_id"]),
                "odometro": v["odometer"],
                "estado": _nombre(v["state_id"]),
            }
            for v in self._leer("fleet.vehicle", [["active", "=", True]], CAMPOS_VEHICULO)
        ]

    def ultimo_servicio(self):
        """Último servicio terminado de cada vehículo: {id: {fecha, odometro, tipo}}."""
        ultimo = {}
        for s in self._leer("fleet.vehicle.log.services", [["state", "=", "done"]], CAMPOS_SERVICIO):
            if not s["vehicle_id"] or not s["date"]:
                continue
            vid = s["vehicle_id"][0]
            if vid not in ultimo or s["date"] > ultimo[vid]["fecha"]:
                ultimo[vid] = {"fecha": s["date"], "odometro": s["odometer"], "tipo": _nombre(s["service_type_id"])}
        return ultimo
