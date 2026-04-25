export function estimateEnergyWh(params: { runtimeMs: number; approximateWatts: number }): number {
  const hours = params.runtimeMs / 1000 / 3600;
  return params.approximateWatts * hours;
}

export function estimateCarbonGCO2e(params: {
  energyWh: number;
  gridIntensityGCO2ePerKWh: number;
}): number {
  const kWh = params.energyWh / 1000;
  return kWh * params.gridIntensityGCO2ePerKWh;
}
