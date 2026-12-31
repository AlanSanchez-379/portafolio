"""Cruza Odoo (unidades y servicios), GPS (velocidad y posición) y Tickets (siniestros)."""
from . import reglas


def armar(odoo, gps, velocidades, siniestros, tickets_abiertos, base, ahora):
    servicios = odoo.ultimo_servicio()
    unidades = []
    for v in odoo.vehiculos():
        placa, pos = v["placa"], gps.get(v["placa"])
        unidades.append({
            **v,
            "velocidad": reglas.velocidad(velocidades.get(placa, [])),
            "mantenimiento": {**reglas.mantenimiento(v["odometro"], servicios.get(v["id"]), ahora.date()),
                              "ultimo": servicios.get(v["id"])},
            "alcance": {**reglas.alcance(pos, base, ahora),
                        "lat": pos and round(pos["lat"], 4), "lon": pos and round(pos["lon"], 4)},
            "siniestros": sum(s["placa"] == placa for s in siniestros),
        })
    return {
        "simulado": True,
        "corte": ahora.isoformat(timespec="minutes"),
        "base": base,
        "limites": {"kmh": reglas.LIMITE_KMH, "radio_km": reglas.RADIO_KM, "horas_sin_senal": reglas.SIN_SENAL_HORAS},
        "indicadores": reglas.indicadores(unidades, siniestros),
        "unidades": unidades,
        "siniestros": siniestros,
        "tickets_sugeridos": reglas.tickets_por_generar(unidades, tickets_abiertos),
    }
