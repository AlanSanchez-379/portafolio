from datetime import date, datetime, timedelta

import pytest

from flota import reglas, simulador
from flota.odoo import ClienteOdoo, ErrorOdoo
from flota.tablero import armar

HOY = date(2026, 12, 31)
AHORA = datetime(2026, 12, 31, 12)
BASE = (21.0, -101.5)


@pytest.mark.parametrize("recorrido,dias,esperado", [
    (5_000, 30, "al_dia"),
    (8_999, 30, "al_dia"), (9_000, 30, "proximo"),
    (9_999, 30, "proximo"), (10_000, 30, "vencido"),
    (100, 164, "al_dia"), (100, 165, "proximo"),
    (100, 179, "proximo"), (100, 180, "vencido"),
])
def test_mantenimiento_vence_por_km_o_por_tiempo(recorrido, dias, esperado):
    servicio = {"odometro": 50_000, "fecha": (HOY - timedelta(days=dias)).isoformat()}
    assert reglas.mantenimiento(50_000 + recorrido, servicio, HOY)["estado"] == esperado


def test_sin_servicios_no_se_da_por_al_dia():
    assert reglas.mantenimiento(50_000, None, HOY)["estado"] == "sin_historial"


def _gps(grados=0.0, horas=0.0):
    return {"lat": BASE[0] + grados, "lon": BASE[1], "ultima_senal": AHORA - timedelta(hours=horas)}


@pytest.mark.parametrize("gps,esperado", [
    (_gps(), "en_zona"), (_gps(grados=1), "fuera_de_zona"),
    (_gps(horas=5.9), "en_zona"), (_gps(horas=6), "sin_senal"),
    (_gps(grados=1, horas=8), "sin_senal"), (None, "sin_senal"),
])
def test_alcance(gps, esperado):
    assert reglas.alcance(gps, BASE, AHORA)["estado"] == esperado


def test_distancia_de_un_grado_de_latitud():
    assert reglas.distancia_km((21, -101), (22, -101)) == pytest.approx(111.2, abs=.1)


def test_velocidad_igual_al_limite_no_es_exceso():
    v = reglas.velocidad([95, 96, 80])
    assert (v["maxima"], v["dias_con_exceso"]) == (96, 1)
    assert reglas.velocidad([])["maxima"] is None


def test_no_duplica_ticket_si_ya_hay_uno_abierto():
    u = lambda p, e: {"placa": p, "odometro": 1.0, "mantenimiento": {"estado": e}}
    abiertos = [{"tipo": "Ticket de Mantenimiento", "placa": "B"}, {"tipo": "Reporte de falla", "placa": "A"}]
    sugeridos = reglas.tickets_por_generar([u("A", "vencido"), u("B", "vencido"), u("C", "proximo")], abiertos)
    assert [t["placa"] for t in sugeridos] == ["A"]


@pytest.fixture
def datos():
    return simulador.generar()


def test_lee_odoo_por_lotes_sin_perder_ni_repetir(datos):
    with simulador.odoo_simulado(datos) as url:
        odoo = ClienteOdoo(url, "demo", simulador.USUARIO, simulador.CLAVE, lote=7)
        assert [v["id"] for v in odoo.vehiculos()] == list(range(1, 25))


def test_toma_el_servicio_mas_reciente_y_tolera_vacios(datos):
    datos["vehiculos"][0].update(driver_id=False, license_plate=False)
    datos["servicios"].append({"id": 999, "vehicle_id": [1, "x"], "service_type_id": False,
                               "date": "2026-12-30", "odometer": 1.0, "state": "done"})
    datos["servicios"].append({**datos["servicios"][-1], "id": 1000, "date": "2026-12-31", "state": "cancelled"})
    with simulador.odoo_simulado(datos) as url:
        odoo = ClienteOdoo(url, "demo", simulador.USUARIO, simulador.CLAVE)
        assert odoo.ultimo_servicio()[1] == {"fecha": "2026-12-30", "odometro": 1.0, "tipo": None}
        assert (odoo.vehiculos()[0]["chofer"], odoo.vehiculos()[0]["placa"]) == (None, "SIN-PLACA-1")


def test_clave_incorrecta(datos):
    with simulador.odoo_simulado(datos) as url, pytest.raises(ErrorOdoo):
        ClienteOdoo(url, "demo", simulador.USUARIO, "otra")


def test_tablero_completo(datos):
    with simulador.odoo_simulado(datos) as url:
        odoo = ClienteOdoo(url, "demo", simulador.USUARIO, simulador.CLAVE)
        t = armar(odoo, datos["gps"], datos["velocidades"], datos["siniestros"], datos["tickets_abiertos"], BASE, AHORA)
    i = t["indicadores"]
    assert t["simulado"] and i["unidades"] == 24 and i["operativas"] == 22
    assert (i["sin_senal"], i["fuera_de_zona"]) == (2, 2)
    assert sum(u["siniestros"] for u in t["unidades"]) == i["siniestros"] == 17
