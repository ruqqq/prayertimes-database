// Builds data/zones-v3.json: data/zones-v2.json with Selangor's cities on the
// nine district zones that apply from 1 Jan 2027.
//
// zones.json and zones-v2.json keep the three old codes on purpose. Installed
// apps find the saved zone by city and code together, so changing a city's code
// there sends its users to Singapore. Only apps that match by city when the
// saved pair is gone may read v3, and only from 1 Jan 2027: SGR02 and SGR03
// mean other districts before that, and SGR04 to SGR09 have no earlier times.
//
// How each code was matched to a district: see SELANGOR_DISTRICTS in
// extract_jakim_esolat.js. Rawang is in Gombak district; Petaling Jaya and
// Shah Alam are in Petaling.
//
// Run from tools/, after generate_zones_v2.js: node generate_zones_v3.js
var fs = require('fs');

var SELANGOR = {
  'Hulu Selangor': 'SGR01',
  'Gombak': 'SGR02',
  'Rawang': 'SGR02',
  'Petaling Jaya': 'SGR03',
  'Shah Alam': 'SGR03',
  'Hulu Langat': 'SGR04',
  'Sepang': 'SGR05',
  'Sabak Bernam': 'SGR06',
  'Kuala Selangor': 'SGR07',
  'Klang': 'SGR08',
  'Kuala Langat': 'SGR09',
};

var zones = JSON.parse(fs.readFileSync('../data/zones-v2.json', 'utf8'));

zones.Selangor = zones.Selangor.map(function (zone) {
  if (!SELANGOR[zone.city]) throw new Error('No 2027 zone for ' + zone.city);
  return Object.assign({}, zone, { code: SELANGOR[zone.city] });
}).sort(function (a, b) { return a.code < b.code ? -1 : a.code > b.code ? 1 : 0; });

fs.writeFileSync('../data/zones-v3.json', JSON.stringify(zones, null, 4));
console.log('Wrote data/zones-v3.json with ' + Object.keys(zones).length + ' states');
