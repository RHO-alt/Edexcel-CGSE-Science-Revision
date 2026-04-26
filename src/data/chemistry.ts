import { Paper } from '../types';

export const chemistryPapers: Paper[] = [
  {
    id: 'chem1',
    title: 'Chemistry Paper 1',
    subject: 'chemistry',
    topics: [
      {
        id: 'c1.1',
        title: 'Atomic Structure and the Periodic Table',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'History: Dalton (solid spheres) -> Thomson (Plum Pudding) -> Rutherford (Nuclear model/Gold foil) -> Bohr (Shells) -> Chadwick (Neutrons).',
          'Atoms have a tiny nucleus (protons and neutrons) surrounded by electrons in shells.',
          'Atomic number = number of protons. Mass number = protons + neutrons.',
          'Isotopes: same protons, different neutrons.',
          'Mendeleev arranged the periodic table by atomic weight but swapped elements and left gaps for undiscovered elements.'
        ],
        examQuestions: [
          {
            question: 'Explain why Mendeleev swapped the position of some elements.',
            answer: 'He swapped their positions so that their properties matched the rest of the group they were placed in.',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is an isotope?', answer: 'Atoms of the same element with the same number of protons but different number of neutrons.' },
          { question: 'What is the charge of a proton?', answer: '+1' },
          { question: 'Where are neutrons located?', answer: 'In the nucleus.' }
        ]
      },
      {
        id: 'c1.2',
        title: 'States of Matter and Separation',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Solids, liquids, and gases. Changes of state are physical changes.',
          'Filtration: separate insoluble solid from liquid.',
          'Crystallisation: separate soluble solid from solution.',
          'Distillation: separate solvent from solution.'
        ],
        examQuestions: [
          {
            question: 'Describe how to separate sand from water.',
            answer: 'Use filtration. Place a filter paper in a funnel over a flask. Pour the mixture in; sand stays on the paper, water passes through.',
            marks: 3,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'Define fractional distillation.', answer: 'A process used to separate a mixture of liquids with different boiling points.' },
          { question: 'When is chromatography used?', answer: 'To separate mixtures of soluble substances (like inks or food colourings).' },
          { question: 'State the three states of matter.', answer: 'Solid, liquid, gas.' }
        ]
      },
      {
        id: 'c1.3',
        title: 'Acids and Electrolysis',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Acids produce H+ ions in water. Alkalis produce OH- ions.',
          'Neutralisation: H+ + OH- -> H2O.',
          'Electrolysis: breaking down ionic compounds using electricity.',
          'Oxidation is loss, Reduction is gain (OIL RIG).'
        ],
        examQuestions: [
          {
            question: 'Predict the products of the electrolysis of molten sodium chloride.',
            answer: 'Sodium at the cathode (reduction), chlorine at the anode (oxidation).',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is the pH of a strong acid?', answer: '0-2 (red indicator colour).' },
          { question: 'Define "base".', answer: 'A substance that reacts with an acid to form a salt and water only.' },
          { question: 'What are the products of an acid + metal carbonate reaction?', answer: 'Salt + water + carbon dioxide.' }
        ]
      },
      {
        id: 'c1.3.1',
        title: 'Titrations and Calculations',
        tier: 'higher',
        stream: 'triple',
        notes: [
          'Titration is used to find exactly how much acid neutralises an alkali.',
          'Burette: measures volume of acid added. Pipette: measures exact volume of alkali.',
          'Indicator: phenolphthalein (pink in alkali, colourless in acid) or methyl orange.',
          'Calculations: use concentration = moles / volume (dm³).'
        ],
        examQuestions: [
          {
            question: 'Describe how to carry out a titration.',
            answer: 'Use a pipette to add 25cm³ of alkali into a conical flask. Add a few drops of indicator. Fill a burette with acid and record the start volume. Slowly add acid to the flask, swirling, until the indicator changes colour. Record the final volume and calculate the titre. Repeat for concordant results.',
            marks: 6,
            tier: 'higher',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What is a concordant result?', answer: 'Results within 0.1cm³ of each other.' }
        ]
      },
      {
        id: 'c1.4.1',
        title: 'Corrosion, Alloys, and Materials',
        tier: 'foundation',
        stream: 'triple',
        notes: [
          'Corrosion: destruction of materials by chemical reactions (e.g., rusting).',
          'Rusting: requires BOTH oxygen and water. Iron + Water + Oxygen -> Hydrated Iron(III) Oxide.',
          'Prevention: barrier methods (painting, greasing) or sacrificial protection (using more reactive metal).',
          'Alloys: mixtures of metals. Harder than pure metals because layers are distorted and cannot slide easily.',
          'Composites: made of two materials, a reinforcement and a matrix (e.g., carbon fibre, glass).'
        ],
        examQuestions: [
          {
            question: 'Explain why alloys are harder than pure metals.',
            answer: 'Pure metals have regular layers that can slide over each other. In alloys, different sized atoms distort the layers, making it harder for them to slide, which makes the material harder.',
            marks: 3,
            tier: 'foundation',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What conditions are needed for iron to rust?', answer: 'Water and Oxygen.' }
        ]
      },
      {
        id: 'c1.4',
        title: 'Methods of Extracting Metals',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Unreactive metals (gold/platinum) found as native elements.',
          'Metals less reactive than carbon extracted by reduction using carbon.',
          'Metals more reactive than carbon extracted by electrolysis.',
          'Bioleaching and Phytoextraction: newer biological ways to extract low-grade ores.'
        ],
        examQuestions: [
          {
            question: 'Explain why aluminium must be extracted using electrolysis.',
            answer: 'Aluminium is more reactive than carbon, so carbon cannot reduce its oxide.',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is an ore?', answer: 'A rock that contains enough metal/mineral to be worth extracting.' }
        ]
      }
    ]
  },
  {
    id: 'chem2',
    title: 'Chemistry Paper 2',
    subject: 'chemistry',
    topics: [
      {
        id: 'c2.1',
        title: 'Rates of Reaction',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Rate depends on collision frequency and collision energy.',
          'Factors: temperature, concentration, surface area, catalysts.',
          'Catalysts lower the activation energy by providing an alternative pathway.'
        ],
        examQuestions: [
          {
            question: 'Explain how increasing temperature increases the rate of reaction.',
            answer: 'Particles have more kinetic energy, so they move faster and collide more frequently. Also, more collisions have energy greater than the activation energy.',
            marks: 4,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is activation energy?', answer: 'The minimum energy particles must have to react during a collision.' },
          { question: 'How does surface area affect rate?', answer: 'Increased surface area means more particles are exposed, leading to more frequent collisions.' },
          { question: 'What is a catalyst?', answer: 'A substance that speeds up a reaction without being used up itself.' }
        ]
      },
      {
        id: 'c2.1.1',
        title: 'Dynamic Equilibrium and Le Chatelier',
        tier: 'higher',
        stream: 'combined',
        notes: [
          'Equilibrium only happens in a closed system.',
          'Rate of forward reaction = rate of backward reaction.',
          'Le Chatelier’s Principle: if you change the conditions, the system will try to counteract the change.',
          'Haber Process: N2 + 3H2 ⇌ 2NH3.'
        ],
        examQuestions: [
          {
            question: 'In the reaction A + B ⇌ C (exothermic), explain the effect of increasing temperature on the yield of C.',
            answer: 'Increasing temperature causes the equilibrium to shift in the endothermic direction (to the left) to absorb the heat. Therefore, the yield of C will decrease.',
            marks: 3,
            tier: 'higher',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'Define "dynamic equilibrium".', answer: 'When forward and backward reactions happen at the same rate in a closed system.' }
        ]
      },
      {
        id: 'c2.2.1',
        title: 'Organic extension: Alcohols & Carboxylic Acids',
        tier: 'foundation',
        stream: 'triple',
        notes: [
          'Alcohols: functional group -OH. Methane -> Methanol, Ethane -> Ethanol.',
          'Carboxylic acids: functional group -COOH. Ethanoic acid is in vinegar.',
          'Polymers: Addition (polythene) vs Condensation (polyester/nylon/DNA).',
          'Esters: formed from alcohol + carboxylic acid.'
        ],
        examQuestions: [
          {
            question: 'State the functional group for alcohols and carboxylic acids.',
            answer: 'Alcohol: -OH. Carboxylic acid: -COOH.',
            marks: 2,
            tier: 'foundation',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What is the product of Ethanol + Ethanoic acid?', answer: 'Ethyl ethanoate (an ester).' }
        ]
      },
      {
        id: 'c2.2',
        title: 'Fuels and Earth Science',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Crude oil: fractional distillation based on different boiling points.',
          'Greenhouse gases: methane, CO2, water vapor. Trap heat in atmosphere.',
          'Pollutants: sulfur dioxide (acid rain), nitrogen oxides, particulates.'
        ],
        examQuestions: [
          {
            question: 'Describe how the greenhouse effect works.',
            answer: 'Short wavelength radiation from sun passes through atmosphere. Earth radiates long wavelength infrared radiation. Greenhouse gases absorb this radiation, trapping heat.',
            marks: 4,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is a hydrocarbon?', answer: 'A compound containing only carbon and hydrogen atoms.' },
          { question: 'Name three greenhouse gases.', answer: 'Carbon dioxide, methane, water vapour.' },
          { question: 'What is cracking?', answer: 'Breaking down long-chain hydrocarbons into shorter, more useful ones.' }
        ]
      }
    ]
  }
];
