import {
  aplicarPago,
  calcularEstadoCuenta,
  saldosParaPago,
  calcularCapacidadPago,
  calcularFechasVencimiento,
  clasificarCartera,
  cuotaFrancesa,
  dec,
  diasAtraso,
  generarNumeroCredito,
  generarPlanPagos,
  indiceMora,
  interesPenal,
  parseFecha,
  sumar,
  sumarMeses,
  superaCapacidad,
  tasaPorPeriodo,
  type Dec,
} from './index.js';

/** Compara montos con tolerancia (el Excel no redondea a centavos en cada cuota). */
const cerca = (real: Dec, esperado: string, tolerancia = '0.01') =>
  expect(
    real.minus(esperado).abs().lte(tolerancia),
    `${real.toFixed(4)} ≈ ${esperado}`,
  ).toBe(true);

describe('Tasas por periodo (plantilla Plan de Pagos v.3)', () => {
  it.each([
    ['SEMANAL', '0.03', '0.0075'],
    ['QUINCENAL', '0.03', '0.015'],
    ['MENSUAL', '0.03', '0.03'],
    ['BIMESTRAL', '0.03', '0.06'],
    ['TRIMESTRAL', '0.03', '0.09'],
    ['SEMESTRAL', '0.03', '0.18'],
    ['ANUAL', '0.03', '0.36'],
  ] as const)('%s con TEM %s → %s', (frecuencia, tem, esperado) => {
    expect(tasaPorPeriodo(tem, frecuencia).toString()).toBe(
      dec(esperado).toString(),
    );
  });
});

describe('Plan de pagos — caso Excel "Plan de Pagos v.3 (2)": Bs 4.000, 24 semanas, TEM 3 %', () => {
  const plan = generarPlanPagos({
    monto: 4000,
    tasaMensual: '0.03',
    frecuencia: 'SEMANAL',
    numeroCuotas: 24,
    sistema: 'FRANCES',
    fechaDesembolso: '2026-10-22',
    costoFijoTotal: '1518.24',
  });

  it('cuota de capital + interés = 182,74 y total semanal = 246,00', () => {
    const c1 = plan.cuotas[0];
    expect(c1.interes.toFixed(2)).toBe('30.00');
    expect(c1.capital.toFixed(2)).toBe('152.74');
    expect(c1.costoAdicional.toFixed(2)).toBe('63.26');
    expect(c1.total.toFixed(2)).toBe('246.00');
    for (const c of plan.cuotas.slice(0, -1))
      expect(c.total.toFixed(2)).toBe('246.00');
  });

  it('coincide con los totales del Excel', () => {
    cerca(plan.totalInteres, '385.7353', '0.05');
    expect(plan.totalCostos.toFixed(2)).toBe('1518.24');
    cerca(plan.totalPagar, '5903.9753', '0.05');
  });

  it('el capital suma exactamente el monto y el saldo termina en 0', () => {
    expect(sumar(plan.cuotas.map((c) => c.capital)).toFixed(2)).toBe('4000.00');
    expect(plan.cuotas.at(-1)!.saldoFinal.toFixed(2)).toBe('0.00');
  });

  it('las cuotas vencen después del desembolso (error detectado en el Excel)', () => {
    expect(plan.cuotas[0].fechaVencimiento > '2026-10-22').toBe(true);
  });
});

describe('Plan de pagos — caso Excel "Plan de Pagos v.3": Bs 35.000, 24 semanas, TEM 1 %, tasa adicional 3 %', () => {
  const plan = generarPlanPagos({
    monto: 35000,
    tasaMensual: '0.01',
    frecuencia: 'SEMANAL',
    numeroCuotas: 24,
    sistema: 'FRANCES',
    fechaDesembolso: '2022-03-25',
    tasaAdicional: '0.03',
  });

  it('cuota 1: interés 87,50, capital 1.416,84, costos 552,11', () => {
    const c1 = plan.cuotas[0];
    expect(c1.interes.toFixed(2)).toBe('87.50');
    cerca(c1.capital, '1416.8424');
    cerca(c1.costoAdicional, '552.109');
    cerca(c1.total, '2056.4515');
  });

  it('totales: interés 1.104,22, costos 13.250,62, total 49.354,83', () => {
    cerca(plan.totalInteres, '1104.2181', '0.05');
    cerca(plan.totalCostos, '13250.6168', '0.05');
    cerca(plan.totalPagar, '49354.8348', '0.1');
  });
});

describe('Sistemas alemán y creciente', () => {
  const base = {
    monto: 1200,
    tasaMensual: '0.02',
    frecuencia: 'MENSUAL',
    numeroCuotas: 12,
    fechaDesembolso: '2026-01-15',
  } as const;

  it('ALEMAN: capital constante y cuotas decrecientes', () => {
    const plan = generarPlanPagos({ ...base, sistema: 'ALEMAN' });
    for (const c of plan.cuotas) expect(c.capital.toFixed(2)).toBe('100.00');
    expect(plan.cuotas[0].interes.toFixed(2)).toBe('24.00');
    for (let k = 1; k < 12; k++)
      expect(plan.cuotas[k].total.lt(plan.cuotas[k - 1].total)).toBe(true);
  });

  it('CRECIENTE: capital_k = P·k/(n(n+1)/2)', () => {
    const plan = generarPlanPagos({ ...base, sistema: 'CRECIENTE' });
    expect(plan.cuotas[0].capital.toFixed(2)).toBe('15.38'); // 1200·1/78
    expect(plan.cuotas[11].capital.toFixed(2)).toBe('184.62'); // 1200·12/78
    expect(sumar(plan.cuotas.map((c) => c.capital)).toFixed(2)).toBe('1200.00');
  });

  it('cuota francesa con tasa 0 = monto / n', () => {
    expect(cuotaFrancesa(1200, 0, 12).toFixed(2)).toBe('100.00');
  });

  it('rechaza datos inválidos (valores límite)', () => {
    expect(() =>
      generarPlanPagos({ ...base, sistema: 'FRANCES', monto: 0 }),
    ).toThrow();
    expect(() =>
      generarPlanPagos({ ...base, sistema: 'FRANCES', monto: -10 }),
    ).toThrow();
    expect(() =>
      generarPlanPagos({ ...base, sistema: 'FRANCES', numeroCuotas: 0 }),
    ).toThrow();
    expect(() =>
      generarPlanPagos({ ...base, sistema: 'FRANCES', tasaMensual: -0.01 }),
    ).toThrow();
  });
});

describe('Fechas de vencimiento', () => {
  it('fin de mes: 31-ene + 1 mes = 28-feb', () => {
    expect(sumarMeses('2026-01-31', 1)).toBe('2026-02-28');
    expect(sumarMeses('2028-01-31', 1)).toBe('2028-02-29');
  });

  it('cuotas semanales caen siempre el mismo día de la semana', () => {
    const fechas = calcularFechasVencimiento({
      fechaDesembolso: '2026-10-22',
      frecuencia: 'SEMANAL',
      numeroCuotas: 24,
    });
    const dias = new Set(fechas.map((f) => parseFecha(f).getUTCDay()));
    expect(dias.size).toBe(1);
    expect(fechas[0]).toBe('2026-10-29');
  });

  it('si vence en feriado o fin de semana se corre al siguiente día hábil', () => {
    const fechas = calcularFechasVencimiento({
      fechaDesembolso: '2026-10-22',
      frecuencia: 'SEMANAL',
      numeroCuotas: 2,
      calendario: { feriados: ['2026-10-29'] },
    });
    expect(fechas[0]).toBe('2026-10-30');
    // 2026-03-28 es sábado → lunes 30
    const mensual = calcularFechasVencimiento({
      fechaDesembolso: '2026-02-28',
      frecuencia: 'MENSUAL',
      numeroCuotas: 1,
    });
    expect(mensual[0]).toBe('2026-03-30');
  });

  it('la primera cuota no puede ser anterior al desembolso', () => {
    expect(() =>
      calcularFechasVencimiento({
        fechaDesembolso: '2026-10-22',
        fechaPrimeraCuota: '2026-10-21',
        frecuencia: 'SEMANAL',
        numeroCuotas: 3,
      }),
    ).toThrow();
  });
});

describe('Mora y cartera (Planilla de Mora v.3)', () => {
  it('interés penal del Excel: 15.600 × 45 % × 2.276 / 360 = 44.382,00', () => {
    expect(interesPenal({ base: 15600, diasAtraso: 2276 }).toFixed(2)).toBe(
      '44382.00',
    );
  });

  it('aplica la tasa del tramo según los días de atraso', () => {
    expect(interesPenal({ base: 1000, diasAtraso: 10 }).toFixed(2)).toBe(
      '4.17',
    ); // 15 %
    expect(interesPenal({ base: 1000, diasAtraso: 45 }).toFixed(2)).toBe(
      '31.25',
    ); // 25 %
    expect(interesPenal({ base: 1000, diasAtraso: 90 }).toFixed(2)).toBe(
      '87.50',
    ); // 35 %
    expect(interesPenal({ base: 1000, diasAtraso: 0 }).toFixed(2)).toBe('0.00');
  });

  it('días de atraso nunca negativos y sin el error de "cuota sin fecha"', () => {
    expect(diasAtraso('2026-11-10', '2026-11-01')).toBe(0);
    expect(diasAtraso('2026-11-01', '2026-11-10')).toBe(9);
    expect(() => diasAtraso('', '2026-11-10')).toThrow();
  });

  it.each([
    [0, 'VIGENTE'],
    [30, 'VIGENTE'],
    [31, 'VENCIDA'],
    [90, 'VENCIDA'],
    [91, 'EJECUCION'],
    [360, 'EJECUCION'],
    [361, 'CASTIGO'],
  ] as const)('%i días → %s', (dias, categoria) => {
    expect(clasificarCartera(dias)).toBe(categoria);
  });

  it('índice de mora = cartera en mora / cartera total × 100', () => {
    expect(indiceMora(2970, 100000).toFixed(2)).toBe('2.97');
    expect(indiceMora(0, 0).toFixed(2)).toBe('0.00');
  });
});

describe('Capacidad de pago (formulario de evaluación)', () => {
  it('descuenta 20 % de margen al saldo disponible: 2.348,32 → 1.878,66', () => {
    const r = calcularCapacidadPago({
      ventasMensuales: '5000',
      costoVentas: '1500',
      gastosOperativos: '651.68',
      gastosFamiliares: '500',
    });
    expect(r.saldoDisponible.toFixed(2)).toBe('2348.32');
    expect(r.capacidadPago.toFixed(2)).toBe('1878.66');
    expect(superaCapacidad('1900', r.capacidadPago)).toBe(true);
    expect(superaCapacidad('246', r.capacidadPago)).toBe(false);
  });
});

describe('Aplicación de pagos (prelación)', () => {
  const pendientes = [
    {
      cuotaId: 2,
      numero: 2,
      mora: 0,
      interes: '28.85',
      costo: '63.26',
      capital: '153.89',
    },
    {
      cuotaId: 1,
      numero: 1,
      mora: '5.00',
      interes: '30.00',
      costo: '63.26',
      capital: '152.74',
    },
  ];

  it('paga primero la cuota más antigua: mora → interés → costos → capital', () => {
    const r = aplicarPago(pendientes, '100');
    expect(r.detalle).toHaveLength(1);
    const d = r.detalle[0];
    expect(d.numero).toBe(1);
    expect(d.mora.toFixed(2)).toBe('5.00');
    expect(d.interes.toFixed(2)).toBe('30.00');
    expect(d.costo.toFixed(2)).toBe('63.26');
    expect(d.capital.toFixed(2)).toBe('1.74');
    expect(d.cancelada).toBe(false);
  });

  it('un pago que cubre la cuota 1 pasa el excedente a la cuota 2', () => {
    const r = aplicarPago(pendientes, '300');
    expect(r.detalle.map((d) => d.numero)).toEqual([1, 2]);
    expect(r.detalle[0].cancelada).toBe(true);
    expect(
      r.totalCapital
        .plus(r.totalInteres)
        .plus(r.totalCosto)
        .plus(r.totalMora)
        .toFixed(2),
    ).toBe('300.00');
  });

  it('rechaza pagos en cero, negativos o mayores a la deuda', () => {
    expect(() => aplicarPago(pendientes, 0)).toThrow();
    expect(() => aplicarPago(pendientes, -5)).toThrow();
    expect(() => aplicarPago(pendientes, '497.01')).toThrow();
    expect(() => aplicarPago(pendientes, '497.00')).not.toThrow();
  });
});

describe('N° de crédito', () => {
  it('formato AAAAMMDD-NN-XX', () => {
    expect(generarNumeroCredito('2026-10-13', 4, 'pe')).toBe('20261013-04-PE');
    expect(() => generarNumeroCredito('2026-13-01', 1, 'PE')).toThrow();
  });
});

describe('Estado de cuenta', () => {
  const cuota = (
    numero: number,
    fecha: string,
    pagado: Partial<
      Record<
        'capitalPagado' | 'interesPagado' | 'costoPagado' | 'moraPagada',
        string
      >
    > = {},
    estado: 'PENDIENTE' | 'PARCIAL' | 'PAGADA' | 'REPROGRAMADA' = 'PENDIENTE',
  ) => ({
    id: numero,
    numero,
    fechaVencimiento: fecha,
    capital: '1000',
    interes: '30',
    costoAdicional: '10',
    capitalPagado: '0',
    interesPagado: '0',
    costoPagado: '0',
    moraPagada: '0',
    ...pagado,
    estado,
  });

  it('calcula mora solo en cuotas vencidas, sobre el capital pendiente', () => {
    const { cuotas, resumen } = calcularEstadoCuenta(
      [cuota(1, '2026-01-01'), cuota(2, '2026-02-01')],
      '2026-01-31',
    );
    expect(cuotas[0].diasAtraso).toBe(30);
    expect(cuotas[0].pendiente.mora.toFixed(2)).toBe('12.50'); // 1000 × 15 % × 30/360
    expect(cuotas[1].vencida).toBe(false);
    expect(resumen.cuotasVencidas).toBe(1);
    expect(resumen.totalVencido.toFixed(2)).toBe('1052.50');
    expect(resumen.categoria).toBe('VIGENTE');
    expect(resumen.proximaCuota?.numero).toBe(2);
  });

  it('descuenta lo pagado y no cobra cuotas pagadas ni reprogramadas', () => {
    const { resumen } = calcularEstadoCuenta(
      [
        cuota(
          1,
          '2026-01-01',
          { capitalPagado: '1000', interesPagado: '30', costoPagado: '10' },
          'PAGADA',
        ),
        cuota(
          2,
          '2026-02-01',
          { capitalPagado: '400', interesPagado: '30', costoPagado: '10' },
          'PARCIAL',
        ),
        cuota(3, '2026-03-01', {}, 'REPROGRAMADA'),
      ],
      '2026-01-15',
    );
    expect(resumen.cuotasPagadas).toBe(1);
    expect(resumen.capitalPendiente.toFixed(2)).toBe('600.00');
    expect(resumen.totalPendiente.toFixed(2)).toBe('600.00');
    expect(resumen.moraPendiente.toFixed(2)).toBe('0.00');
  });

  it('clasifica el préstamo por la cuota más atrasada y prepara los saldos para pagar', () => {
    const { cuotas, resumen } = calcularEstadoCuenta(
      [cuota(1, '2026-01-01', { moraPagada: '5' })],
      '2026-04-15',
    );
    expect(resumen.diasAtrasoMaximo).toBe(104);
    expect(resumen.categoria).toBe('EJECUCION');
    // 1000 × 45 % × 104/360 = 130,00 − 5 pagado
    expect(cuotas[0].pendiente.mora.toFixed(2)).toBe('125.00');
    const saldos = saldosParaPago(cuotas);
    expect(saldos).toHaveLength(1);
    expect(dec(saldos[0].mora).toFixed(2)).toBe('125.00');
  });
});
