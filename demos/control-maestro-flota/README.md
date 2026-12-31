# Control Maestro de Flota (prototipo)

Cruza por placa las unidades y servicios de Odoo, la velocidad y posición del GPS y los siniestros de la
plataforma de tickets. **Todos los datos son simulados y no está instalado en ninguna empresa.**

| Archivo | Qué hace |
|---|---|
| `flota/odoo.py` | Lee `fleet.vehicle` y `fleet.vehicle.log.services` por XML-RPC. Solo lectura. |
| `flota/reglas.py` | Velocidad, mantenimiento, alcance, indicadores y tickets sugeridos. |
| `flota/simulador.py` | Datos inventados y un servidor que imita la API de Odoo. |
| `flota/tablero.py` | Cruza las tres fuentes. |
| `exportar.py` | Genera `public/demos/flota/datos.json`, que lee el tablero. |

```
python exportar.py
python -m pytest
```

Reglas de ejemplo: límite de 95 km/h, servicio cada 10,000 km o 180 días, zona de 80 km y 6 horas sin señal.

## Qué falta para usarlo con una flota real
- Probar el conector con una instancia real de Odoo; los campos pueden cambiar según la versión y sus módulos.
- Conectar el proveedor de GPS y los siniestros de Tickets, que hoy son simulados.
- Acordar los límites con la operación, programar la actualización y proteger el tablero con acceso.
