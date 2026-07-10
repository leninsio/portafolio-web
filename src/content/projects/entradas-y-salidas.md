---
title: "Entradas y Salidas"
description: "Internal ops platform for jewelry/scrap-metal stores: cash ledgers, gold & silver purchases, metal closures, inventory sales, and closer settlements."
descriptionEs: "Plataforma interna para joyería / compra de metales: cajas, compra de oro y plata, cierres de metales, inventario, ventas y liquidaciones a cerradores."
tag: "Internal Ops"
tagEs: "Operaciones internas"
image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDepMz4ogZVnCyMLHCqWQEQV73jzad7GFSRg5TNeSiUKOoqnRfXTjsWyLHslBTsu2IxTTrqMknAPfgojpKWD3-3GpO7GCKp_E2xqL2uZt7c4yLjpYiP_9GezmhOYFWxR98dIYU6eZQPYYyDeVRZcFN3ecgFAsjF3yCrelfJzgZ1-0vUGWgRd2pBYW-x8f64VPkZ7oop6kbN5OtpcTDaxGHKs-BGkTxet2HvuXDUlFB4nB0tmY4_OhZH8K8C1iQRMfwUXf1Z3zEbQ-Q"
tech: ["React", "Vite", "Django", "PostgreSQL", "Supabase", "Firebase"]
order: 3
url: "https://entradas-y-salidas-tienda.vercel.app"
bodyEs: |
  ### Operación de metales y caja, no stock de góndola

  Entradas y Salidas Tienda es una plataforma interna para joyería / compra de chatarra. Une **cajas** (ingresos/egresos), **Compra de Metales**, inventario de oro/plata, ventas y **Cierres de Metales** para que efectivo, gramos puros y deuda del cerrador cuadren día a día.

  **Compra de metales**
  - Lotes por factura de **oro** y/o **plata**: kilate, peso y precio
  - Estimación de gramos puros según mapa de leyes (24K, 18K, 925, etc.)
  - Comisión de empleado opcional y un **egreso** de caja por el lote completo

  **Cierre de metales**
  - Presupuesto por **cerrador** + metal: presupuesto, **precio del puro** → meta de gramos puros
  - Seguimiento de gastado, gramos estimados/reales, restante y **Por Entregar**
  - Al cerrar: integridad congelada, sobrantes físicos y snapshot histórico

  **Inventario, ventas y liquidación**
  - Stock activo desde compras; **fusión** de líneas; venta **al mayor** (ley) o **al detal**
  - Abonos / asignación a cierres abiertos en orden (estilo FIFO, con splits)
  - **Liquidación** de excedente al cerrador, más **deudas monetarias** y ganancias (admin)

  **Stack**
  - **Frontend:** React + Vite
  - **Backend:** Django REST + PostgreSQL (Supabase) + realtime
  - **Auth:** Firebase
---
### Metal ops and cash desks — not shelf SKUs

Entradas y Salidas Tienda is an internal platform for jewelry / scrap-metal operations. It connects **cajas** (cash in/out), **Compra de Metales**, gold/silver inventory, sales, and **Cierres de Metales** so cash, pure grams, and closer debt stay reconcilable every day.

**Metal purchases**
- Invoice batches of **gold** and/or **silver**: karat, weight, and unit price
- Pure-gram estimates from a purity map (24K, 18K, 925, etc.)
- Optional employee commission and a single cash **egreso** for the whole lote

**Metal closures**
- Per-*cerrador* budget + metal: cash budget, **pure price** → pure-gram target
- Tracks spent, estimated/real grams, remaining budget, and pending delivery
- On close: frozen integrity, physical surplus, and immutable history snapshots

**Inventory, sales, and liquidation**
- Active stock from purchases; **fusión** of lines; sell **al mayor** (scrap law) or **al detal**
- Allocations to open closures in created order (FIFO-style splits + deliveries)
- Surplus **liquidation** to the closer, plus monetary debts and admin profit ledgers

**Stack**
- **Frontend:** React + Vite
- **Backend:** Django REST + PostgreSQL (Supabase) + realtime
- **Auth:** Firebase
