"""Reglas de la flota. Funciones puras: no leen red, reloj ni archivos."""
from datetime import date, timedelta
from math import asin, cos, radians, sin, sqrt

LIMITE_KMH = 95
INTERVALO_KM, INTERVALO_DIAS = 10_000, 180
AVISO_KM, AVISO_DIAS = 1_000, 15
RADIO_KM = 80
SIN_SENAL_HORAS = 6


def mantenimiento(odometro, servicio, hoy):
    """Vence por kilómetros o por tiempo, lo que ocurra primero."""
    if servicio is None:
        return {"estado": "sin_historial", "km_restantes": None, "dias_restantes": None}
    km = round(servicio["odometro"] + INTERVALO_KM - odometro)
    dias = (date.fromisoformat(servicio["fecha"]) + timedelta(days=INTERVALO_DIAS) - hoy).days
    if km <= 0 or dias <= 0:
        estado = "vencido"
    elif km <= AVISO_KM or dias <= AVISO_DIAS:
        estado = "proximo"
    else:
        estado = "al_dia"
    return {"estado": estado, "km_restantes": km, "dias_restantes": dias}


def distancia_km(a, b):
    (la1, lo1), (la2, lo2) = a, b
    dla, dlo = radians(la2 - la1), radians(lo2 - lo1)
    h = sin(dla / 2) ** 2 + cos(radians(la1)) * cos(radians(la2)) * sin(dlo / 2) ** 2
    return 2 * 6371 * asin(sqrt(h))


def alcance(gps, base, ahora):
    """Sin señal pesa más que fuera de zona: la última posición conocida ya no es confiable."""
    if gps is None:
        return {"estado": "sin_senal", "distancia_km": None, "horas_sin_senal": None}
    horas = (ahora - gps["ultima_senal"]).total_seconds() / 3600
    km = distancia_km(base, (gps["lat"], gps["lon"]))
    estado = "sin_senal" if horas >= SIN_SENAL_HORAS else "fuera_de_zona" if km > RADIO_KM else "en_zona"
    return {"estado": estado, "distancia_km": round(km, 1), "horas_sin_senal": round(horas, 1)}


def velocidad(maximas):
    """maximas: velocidad máxima de cada día."""
    return {
        "maxima": max(maximas, default=None),
        "dias_con_exceso": sum(v > LIMITE_KMH for v in maximas),
        "por_dia": list(maximas),
    }


def tickets_por_generar(unidades, tickets_abiertos):
    """Propone un ticket por unidad vencida, salvo que ya tenga uno de mantenimiento abierto."""
    con_ticket = {t["placa"] for t in tickets_abiertos if t["tipo"] == "Ticket de Mantenimiento"}
    return [
        {
            "tipo": "Ticket de Mantenimiento",
            "placa": u["placa"],
            "campos": {
                "pieza_refaccion": "Servicio preventivo",
                "departamento_solicitante": "Flota",
                "observaciones": f"Preventivo vencido. Odómetro: {u['odometro']:,.0f} km.",
            },
        }
        for u in unidades
        if u["mantenimiento"]["estado"] == "vencido" and u["placa"] not in con_ticket
    ]


def indicadores(unidades, siniestros):
    n = len(unidades)
    cuenta = lambda grupo, *estados: sum(u[grupo]["estado"] in estados for u in unidades)
    propios = sum(s["responsable"] == "Chofer propio" for s in siniestros)
    return {
        "unidades": n,
        "operativas": sum(u["estado"] == "Operativa" for u in unidades),
        "con_exceso": sum(u["velocidad"]["dias_con_exceso"] > 0 for u in unidades),
        "mantenimiento_vencido": cuenta("mantenimiento", "vencido"),
        "mantenimiento_proximo": cuenta("mantenimiento", "proximo"),
        "sin_senal": cuenta("alcance", "sin_senal"),
        "fuera_de_zona": cuenta("alcance", "fuera_de_zona"),
        "siniestros": len(siniestros),
        "siniestros_propios": propios,
    }
