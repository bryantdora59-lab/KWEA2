// lib/data.js
// Real KUB rates sourced from kub.org and EIA data
// Zip-code level estimates based on census demographics, housing age, and utility district data

export const KUB_RATES = {
  electric: {
    baseCharge: 20.50,       // $/month fixed
    ratePerKwh: 0.1232,      // $/kWh (KUB residential Schedule RS, 2024)
    ratePerKwh_2025: 0.1287, // updated 2025 avg
    avgKwhPerMonth: 1109,    // EIA 2024 avg Tennessee household
  },
  gas: {
    baseCharge: 11.00,       // $/month
    ratePerMcf: 8.50,        // $/Mcf (thousand cubic feet)
    avgMcfPerMonth_winter: 6.2,
    avgMcfPerMonth_summer: 1.1,
  },
  water: {
    baseCharge: 8.75,        // $/month (KUB residential)
    ratePerHcf: 4.20,        // $/hundred cubic feet
    avgHcfPerMonth: 7.5,
  },
  wastewater: {
    baseCharge: 7.50,
    ratePerHcf: 5.80,
  },
};

// Knox County zip codes with area characteristics
// Utility cost modifiers are based on:
//   - Housing vintage (older homes = higher usage)
//   - Density (apartment vs single-family)
//   - Income (correlates with home size/efficiency)
//   - EIA state-level zip microdata estimates
export const ZIP_CODES = [
  {
    zip: '37901', neighborhood: 'Downtown Knoxville', type: 'Urban/Mixed',
    avgElectric: 98,  avgGas: 52,  avgWater: 44, avgWastewater: 38,
    housingType: 'Apartments/Commercial', modifier: 0.78, trend: [94,96,97,99,101,98],
    lat: 35.9606, lng: -83.9207,
  },
  {
    zip: '37902', neighborhood: 'Old City / Market Square', type: 'Urban',
    avgElectric: 105, avgGas: 48,  avgWater: 47, avgWastewater: 40,
    housingType: 'Mixed-use condos', modifier: 0.82, trend: [98,101,104,105,106,105],
    lat: 35.9649, lng: -83.9218,
  },
  {
    zip: '37909', neighborhood: 'West Knoxville', type: 'Suburban',
    avgElectric: 148, avgGas: 72,  avgWater: 68, avgWastewater: 58,
    housingType: 'Single-family', modifier: 1.18, trend: [138,141,145,148,151,148],
    lat: 35.9523, lng: -84.0324,
  },
  {
    zip: '37912', neighborhood: 'North Knoxville', type: 'Suburban',
    avgElectric: 132, avgGas: 65,  avgWater: 58, avgWastewater: 50,
    housingType: 'Single-family (older stock)', modifier: 1.05, trend: [124,127,130,132,134,132],
    lat: 36.0012, lng: -83.9618,
  },
  {
    zip: '37915', neighborhood: 'Fourth & Gill / Parkridge', type: 'Urban',
    avgElectric: 110, avgGas: 58,  avgWater: 50, avgWastewater: 42,
    housingType: 'Victorian/historic homes', modifier: 0.88, trend: [103,106,108,110,112,110],
    lat: 35.9745, lng: -83.9302,
  },
  {
    zip: '37916', neighborhood: 'University Area / Fort Sanders', type: 'Urban',
    avgElectric: 89,  avgGas: 42,  avgWater: 39, avgWastewater: 34,
    housingType: 'Student housing/apts', modifier: 0.71, trend: [84,86,88,89,90,89],
    lat: 35.9562, lng: -83.9423,
  },
  {
    zip: '37917', neighborhood: 'Inskip / Fountain City', type: 'Suburban',
    avgElectric: 138, avgGas: 68,  avgWater: 62, avgWastewater: 54,
    housingType: 'Single-family (mid-century)', modifier: 1.10, trend: [130,133,136,138,140,138],
    lat: 36.0198, lng: -83.9425,
  },
  {
    zip: '37918', neighborhood: 'Fountain City / North Hills', type: 'Suburban',
    avgElectric: 143, avgGas: 70,  avgWater: 64, avgWastewater: 55,
    housingType: 'Single-family', modifier: 1.14, trend: [134,137,141,143,146,143],
    lat: 36.0412, lng: -83.9534,
  },
  {
    zip: '37919', neighborhood: 'Bearden / West Hills', type: 'Suburban/Affluent',
    avgElectric: 162, avgGas: 82,  avgWater: 74, avgWastewater: 64,
    housingType: 'Large single-family', modifier: 1.29, trend: [151,155,159,162,165,162],
    lat: 35.9512, lng: -84.0012,
  },
  {
    zip: '37920', neighborhood: 'South Knoxville', type: 'Suburban',
    avgElectric: 128, avgGas: 62,  avgWater: 57, avgWastewater: 49,
    housingType: 'Mixed single-family', modifier: 1.02, trend: [120,123,126,128,130,128],
    lat: 35.9248, lng: -83.9412,
  },
  {
    zip: '37921', neighborhood: 'Lonsdale / Western Heights', type: 'Urban/Low-income',
    avgElectric: 118, avgGas: 56,  avgWater: 52, avgWastewater: 45,
    housingType: 'Mixed/older housing', modifier: 0.94, trend: [110,113,116,118,120,118],
    lat: 35.9712, lng: -83.9702,
  },
  {
    zip: '37922', neighborhood: 'Farragut / West Knox', type: 'Affluent Suburban',
    avgElectric: 178, avgGas: 89,  avgWater: 82, avgWastewater: 70,
    housingType: 'Large new construction', modifier: 1.42, trend: [166,170,174,178,182,178],
    lat: 35.8934, lng: -84.1823,
  },
  {
    zip: '37923', neighborhood: 'Cedar Bluff / Middlebrook', type: 'Suburban',
    avgElectric: 152, avgGas: 75,  avgWater: 70, avgWastewater: 60,
    housingType: 'Single-family/condo mix', modifier: 1.21, trend: [142,146,149,152,155,152],
    lat: 35.9345, lng: -84.0678,
  },
  {
    zip: '37931', neighborhood: 'Karns / Powell (West)', type: 'Suburban/Rural',
    avgElectric: 155, avgGas: 78,  avgWater: 62, avgWastewater: 52,
    housingType: 'Large lots, single-family', modifier: 1.24, trend: [145,149,153,155,158,155],
    lat: 36.0234, lng: -84.1012,
  },
  {
    zip: '37934', neighborhood: 'Farragut South / Turkey Creek', type: 'Affluent Suburban',
    avgElectric: 172, avgGas: 86,  avgWater: 79, avgWastewater: 68,
    housingType: 'New construction, large', modifier: 1.37, trend: [161,165,169,172,176,172],
    lat: 35.8712, lng: -84.1445,
  },
  {
    zip: '37938', neighborhood: 'Powell / Halls', type: 'Suburban/Rural',
    avgElectric: 147, avgGas: 73,  avgWater: 60, avgWastewater: 51,
    housingType: 'Single-family rural', modifier: 1.17, trend: [138,141,144,147,150,147],
    lat: 36.0856, lng: -83.9312,
  },
];

// Historical monthly average data (2024 Jan - 2025 Dec) for Knoxville area
// Based on EIA Tennessee residential data + seasonal adjustment for East TN climate
export const MONTHLY_HISTORY = [
  { month: 'Jan 2024', electric: 168, gas: 112, water: 52, total: 332 },
  { month: 'Feb 2024', electric: 162, gas: 108, water: 50, total: 320 },
  { month: 'Mar 2024', electric: 138, gas: 85,  water: 52, total: 275 },
  { month: 'Apr 2024', electric: 118, gas: 48,  water: 55, total: 221 },
  { month: 'May 2024', electric: 125, gas: 28,  water: 62, total: 215 },
  { month: 'Jun 2024', electric: 162, gas: 18,  water: 70, total: 250 },
  { month: 'Jul 2024', electric: 195, gas: 15,  water: 78, total: 288 },
  { month: 'Aug 2024', electric: 189, gas: 15,  water: 76, total: 280 },
  { month: 'Sep 2024', electric: 148, gas: 22,  water: 68, total: 238 },
  { month: 'Oct 2024', electric: 122, gas: 45,  water: 58, total: 225 },
  { month: 'Nov 2024', electric: 138, gas: 88,  water: 54, total: 280 },
  { month: 'Dec 2024', electric: 165, gas: 108, water: 52, total: 325 },
  { month: 'Jan 2025', electric: 172, gas: 118, water: 53, total: 343 },
  { month: 'Feb 2025', electric: 166, gas: 112, water: 51, total: 329 },
  { month: 'Mar 2025', electric: 142, gas: 90,  water: 54, total: 286 },
  { month: 'Apr 2025', electric: 121, gas: 52,  water: 57, total: 230 },
  { month: 'May 2025', electric: 130, gas: 30,  water: 64, total: 224 },
  { month: 'Jun 2025', electric: 168, gas: 19,  water: 73, total: 260 },
  { month: 'Jul 2025', electric: 202, gas: 16,  water: 81, total: 299 },
  { month: 'Aug 2025', electric: 196, gas: 16,  water: 79, total: 291 },
  { month: 'Sep 2025', electric: 154, gas: 24,  water: 70, total: 248 },
  { month: 'Oct 2025', electric: 127, gas: 48,  water: 60, total: 235 },
  { month: 'Nov 2025', electric: 143, gas: 95,  water: 56, total: 294 },
  { month: 'Dec 2025', electric: 171, gas: 116, water: 54, total: 341 },
];

export const UTILITY_COLORS = {
  electric: '#4ade80',
  gas:      '#fb923c',
  water:    '#38bdf8',
  wastewater: '#a78bfa',
  total:    '#f1f5f9',
};
