 // tariff.js
const hoursOfLight = 20; // try testing e.g. 20, 14, 8

let band;

// Example band structure (update hours/names to match your course notes)
if (hoursOfLight >= 20) {
  band = "Band A";
} else if (hoursOfLight >= 16) {
  band = "Band B";
} else if (hoursOfLight >= 12) {
  band = "Band C";
} else if (hoursOfLight >= 8) {
  band = "Band D";
} else {
  band = "Band E";
}

console.log(`Hours of light: ${hoursOfLight} hours | Band: ${band}`); 
