import { Practical } from '../types';

export const allPracticals: Practical[] = [
  {
    title: 'Microscopy',
    subject: 'biology',
    paper: 1,
    variables: {
      iv: 'Magnification of the objective lens',
      dv: 'Clarity and size of the observed specimen',
      cv: ['Type of light source', 'Specimen thickness', 'Slide preparation method']
    },
    method: [
      'Place tissue sample on a slide.',
      'Add a drop of stain (e.g., iodine) to make organelles visible.',
      'Place a coverslip carefully to avoid air bubbles.',
      'Switch to the lowest power objective lens first.',
      'Adjust the coarse focus and then fine focus.'
    ],
    tips: [
      'Always start on the lowest power lens.',
      'Dont break the slide with the lens!'
    ]
  },
  {
    title: 'Electrolysis of Aqueous Solutions',
    subject: 'chemistry',
    paper: 1,
    variables: {
      iv: 'Type of electrolyte solution',
      dv: 'Product formed at the anode and cathode',
      cv: ['Current', 'Voltage', 'Electrode material']
    },
    method: [
      'Pour the electrolyte into a beaker.',
      'Place two inert carbon electrodes in the solution.',
      'Connect electrodes to a DC power supply.',
      'Observe and test any gases produced.'
    ],
    tips: [
      'Least reactive element (H or Metal) produced at the cathode.',
      'Halogen or Oxygen produced at the anode.'
    ]
  },
  {
    title: 'Investigating Rates of Reaction',
    subject: 'chemistry',
    paper: 2,
    variables: {
      iv: 'Concentration of acid / Temperature',
      dv: 'Volume of gas produced / time for precipitation',
      cv: ['Mass of solid reactant', 'Surface area', 'Catalyst usage']
    },
    method: [
      'Measure 50cm3 of sodium thiosulfate into a conical flask.',
      'Place the flask on a paper cross.',
      'Add 10cm3 of hydrochloric acid and start the stopwatch.',
      'Stop when the cross is no longer visible.',
      'Repeat with different concentrations.'
    ],
    tips: [
      'Ensure the person observing the cross is the same for consistency.',
      'Rinse the flask thoroughly between trials.'
    ]
  },
  {
    title: 'Investigating Refraction',
    subject: 'physics',
    paper: 1,
    variables: {
      iv: 'Angle of incidence',
      dv: 'Angle of refraction',
      cv: ['Light source', 'Glass block material', 'Ambient light level']
    },
    method: [
      'Place a glass block on paper and trace its outline.',
      'Shine a ray of light at an angle at the block.',
      'Mark the entry and exit points.',
      'Draw the normal at the entry point.',
      'Measure the angles of incidence and refraction with a protractor.'
    ],
    tips: [
      'Measure angles from the normal, not the block surface.',
      'Use a sharp pencil for tracing.'
    ]
  },
  {
    title: 'Photosynthesis & Light Intensity',
    subject: 'biology',
    paper: 2,
    variables: {
      iv: 'Distance from light source (m)',
      dv: 'Number of bubbles produced per minute (or change in pH)',
      cv: ['Temperature (water bath)', 'CO2 concentration (sodium hydrogen carbonate)', 'Species of plant']
    },
    method: [
      'Place a piece of pondweed in a beaker of water.',
      'Add sodium hydrogen carbonate to ensure CO2 is not limiting.',
      'Place a light source at a specific distance (e.g., 10cm).',
      'Wait for the plant to acclimate, then count bubbles for 1 minute.',
      'Repeat at different distances (20cm, 30cm, etc.).'
    ],
    tips: [
      'Use an LED light or a glass screen of water to prevent the light source from heating up the pondweed (temp is a control variable!).',
      'Rate of photosynthesis = 1 / time taken (or total bubbles / time).'
    ],
    diagram: 'photosynthesis'
  },
  {
    title: 'Testing for Sugars, Starch, Proteins and Lipids',
    subject: 'biology',
    paper: 1,
    variables: {
      iv: 'Type of food solution',
      dv: 'Color change indicative of the nutrient present',
      cv: ['Volume of food solution', 'Volume of reagent', 'Temperature (for Benedicts)']
    },
    method: [
      'Starch: Add iodine solution. Orange -> Blue-black if present.',
      'Sugar: Add Benedict’s reagent and heat in water bath. Blue -> Brick-red if present.',
      'Protein: Add Biuret reagent (NaOH + CuSO4). Blue -> Purple if present.',
      'Lipids: Add ethanol and shake, then add water. Clear -> Cloudy white emulsion.'
    ],
    tips: [
      'Always use a water bath for Benedict’s test - never heat directly!',
      'Make sure to wash test tubes between foods.'
    ]
  },
  {
    title: 'Specific Heat Capacity',
    subject: 'physics',
    paper: 1,
    variables: {
      iv: 'Energy supplied (J)',
      dv: 'Temperature change (°C)',
      cv: ['Mass of block', 'Type of material', 'Insulation']
    },
    method: [
      'Measure the mass of the block.',
      'Wrap the block in insulation to reduce heat loss.',
      'Insert a thermometer and immersion heater into the block.',
      'Measure the starting temperature.',
      'Turn on the power supply and joulemeter.',
      'Measure the final temperature after 10 minutes.'
    ],
    tips: [
      'Wait for the highest temperature to be reached before recording (heat takes time to spread).',
      'Use a drop of oil in the thermometer hole to improve thermal contact.'
    ]
  }
];
