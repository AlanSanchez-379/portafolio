"""Genera los datos del tablero: python exportar.py"""
import json
from pathlib import Path

from flota import simulador
from flota.odoo import ClienteOdoo
from flota.tablero import armar

DESTINO = Path(__file__).resolve().parents[2] / "public/demos/flota/datos.json"


def main():
    d = simulador.generar()
    with simulador.odoo_simulado(d) as url:
        odoo = ClienteOdoo(url, "demo", simulador.USUARIO, simulador.CLAVE)
        t = armar(odoo, d["gps"], d["velocidades"], d["siniestros"], d["tickets_abiertos"], simulador.BASE, simulador.CORTE)
    DESTINO.parent.mkdir(parents=True, exist_ok=True)
    DESTINO.write_text(json.dumps(t, ensure_ascii=False, indent=1), encoding="utf-8", newline="\n")
    print(t["indicadores"], "tickets sugeridos:", len(t["tickets_sugeridos"]))


if __name__ == "__main__":
    main()
