import { Paper } from '../types';

export const physicsPapers: Paper[] = [
  {
    id: 'phys1',
    title: 'Physics Paper 1',
    subject: 'physics',
    topics: [
      {
        id: 'p1.1',
        title: 'Motion and Forces',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Scalar (magnitude only) vs Vector (magnitude and direction).',
          'Speed = distance / time. Velocity = displacement / time.',
          'Newtons laws: 1st (balanced forces = constant velocity), 2nd (F = ma), 3rd (action/reaction).'
        ],
        examQuestions: [
          {
            question: 'State Newtons second law.',
            answer: 'The acceleration of an object is proportional to the resultant force acting on it and inversely proportional to its mass. F = ma.',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'Is velocity a scalar or vector?', answer: 'Vector' },
          { question: 'What is the acceleration due to gravity on Earth?', answer: '9.8 or 10 m/s².' },
          { question: 'State Newtons first law.', answer: 'An object will remain at rest or at a constant velocity unless acted upon by a resultant force.' }
        ]
      },
      {
        id: 'p1.2',
        title: 'Waves',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Transverse waves: oscillations perpendicular to direction of travel (e.g. light).',
          'Longitudinal waves: oscillations parallel to direction of travel (e.g. sound).',
          'Wave speed = frequency x wavelength.'
        ],
        examQuestions: [
          {
            question: 'Describe the difference between transverse and longitudinal waves.',
            answer: 'In transverse waves, the oscillations are at right angles to the direction of energy transfer. In longitudinal waves, they are parallel.',
            marks: 4,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is the EM spectrum mnemonic?', answer: 'Raw Meat Is Very Unsanitary eXcept Giraffe (Radio, Micro, IR, Visible, UV, X-ray, Gamma).' },
          { question: 'Which wave has the longest wavelength in the EM spectrum?', answer: 'Radio waves.' },
          { question: 'What is the formula for wave speed?', answer: 'Wave speed = frequency x wavelength (v = f x λ).' }
        ]
      },
      {
        id: 'p1.2.1',
        title: 'Lenses and Sound',
        tier: 'foundation',
        stream: 'triple',
        notes: [
          'Convex lens: converges light. Concave lens: diverges light.',
          'Ultrasound: longitudinal waves with frequency > 20,000 Hz.',
          'Infrasound: frequency < 20 Hz (seismic waves).',
          'Human hearing range: 20 Hz to 20,000 Hz.'
        ],
        examQuestions: [
          {
            question: 'Explain how ultrasound is used for fetal scanning.',
            answer: 'Ultrasound waves are reflected when they meet a boundary between different tissues. The time taken for reflections to return is used to calculate distance and build an image.',
            marks: 3,
            tier: 'foundation',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What is the frequency of Ultrasound?', answer: 'Above 20,000 Hz' }
        ]
      },
      {
        id: 'p1.5',
        title: 'Astronomy',
        tier: 'foundation',
        stream: 'triple',
        notes: [
          'Solar System: Sun (star), 8 planets, dwarf planets, moons, asteroids.',
          'Life cycle of a star: Nebula -> Main Sequence -> Red Giant -> White Dwarf (small stars).',
          'Big stars: Red Supergiant -> Supernova -> Neutron Star or Black Hole.',
          'Red-shift: evidence that the universe is expanding.'
        ],
        examQuestions: [
          {
            question: 'Explain what Red-shift tells us about galaxies.',
            answer: 'Light from distant galaxies is shifted towards the red end of the spectrum (longer wavelength). This shows they are moving away from us, providing evidence for the Big Bang.',
            marks: 3,
            tier: 'foundation',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What is the "Main Sequence"?', answer: 'The stable period of a star’s life where hydrogen fuses into helium.' }
        ]
      },
      {
        id: 'p1.3',
        title: 'Radioactivity',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Alpha (&alpha;): helium nucleus, highly ionising, low penetration.',
          'Beta (&beta;): fast electron, medium ionising and penetration.',
          'Gamma (&gamma;): EM wave, low ionising, high penetration.',
          'Half-life: time for half of the nuclei in a sample to decay.'
        ],
        examQuestions: [
          {
            question: 'Define half-life.',
            answer: 'The time taken for the number of radioactive nuclei in a sample to halve.',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'Which radiation is stopped by paper?', answer: 'Alpha' },
          { question: 'What is a Beta particle?', answer: 'A fast-moving electron.' },
          { question: 'Define contamination.', answer: 'The unwanted presence of radioactive atoms on or inside an object.' }
        ]
      },
      {
        id: 'p1.4',
        title: 'Energy - Forces Doing Work',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Work done = force x distance.',
          'Power = work done / time.',
          'Efficiency = (useful output / total input) x 100%.',
          'Weight = mass x gravitational field strength.'
        ],
        examQuestions: [
          {
            question: 'Calculate the weight of a 5kg object on Earth (g = 10N/kg).',
            answer: 'W = m x g = 5 x 10 = 50N.',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is the unit of power?', answer: 'Watt (W)' },
          { question: 'State the law of conservation of energy.', answer: 'Energy cannot be created or destroyed, only transferred from one form to another.' }
        ]
      }
    ]
  },
  {
    id: 'phys2',
    title: 'Physics Paper 2',
    subject: 'physics',
    topics: [
      {
        id: 'p2.1',
        title: 'Electricity',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Current is rate of flow of charge. Q = It.',
          'Potential difference is work done per unit charge. V = IR.',
          'Series: current same, voltage splits. Parallel: current splits, voltage same.'
        ],
        examQuestions: [
          {
            question: 'State the relationship between voltage, current and resistance.',
            answer: 'V = IR (Voltage = Current x Resistance).',
            marks: 1,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What component measures current?', answer: 'Ammeter (placed in series).' },
          { question: 'What is the unit of charge?', answer: 'Coulomb (C)' },
          { question: 'How is a voltmeter connected in a circuit?', answer: 'In parallel with the component.' }
        ]
      },
      {
        id: 'p2.2.1',
        title: 'Pressure in Liquids (Triple Higher Only)',
        tier: 'higher',
        stream: 'triple',
        notes: [
          'Pressure increases with depth due to the weight of column of liquid above.',
          'Formula: P = h x &rho; x g (Pressure = depth x density x gravity).',
          'Upthrust: the resultant force upwards on an object submerged in a fluid.',
          'Atmospheric pressure decreases with height as air becomes less dense.'
        ],
        examQuestions: [
          {
            question: 'Calculate the pressure at the bottom of a 2m deep water tank (density = 1000kg/m³, g = 10N/kg).',
            answer: 'P = 2 * 1000 * 10 = 20,000 Pa.',
            marks: 2,
            tier: 'higher',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What causes upthrust?', answer: 'The pressure at the bottom of an object is greater than at the top, creating a resultant force upwards.' }
        ]
      },
      {
        id: 'p2.2',
        title: 'Particle Model',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Density = mass / volume.',
          'Specific latent heat: energy to change state of 1kg.',
          'Pressure in gases: collisions of particles with container walls.'
        ],
        examQuestions: [
          {
            question: 'Explain why gas pressure increases when temperature increases.',
            answer: 'Particles have more kinetic energy, so they move faster and collide with the walls more frequently and with more force.',
            marks: 4,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is the unit of density?', answer: 'kg/m³' },
          { question: 'Define specific latent heat.', answer: 'The energy required to change the state of 1kg of a substance without a change in temperature.' },
          { question: 'What is internal energy?', answer: 'The sum of the kinetic and potential energies of all the particles in a system.' }
        ]
      },
      {
        id: 'p2.1.1',
        title: 'Static Electricity',
        tier: 'foundation',
        stream: 'triple',
        notes: [
          'Objects become static due to friction (transfer of electrons).',
          'Like charges repel, opposite charges attract.',
          'Electric fields: show the force a positive charge would feel.'
        ],
        examQuestions: [
          {
            question: 'Explain why a balloon sticks to a wall after being rubbed on a jumper.',
            answer: 'Friction transfers electrons to the balloon, making it negatively charged. The balloon induces a positive charge on the wall surface. Opposite charges attract.',
            marks: 3,
            tier: 'foundation',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'Which particles are transferred in static?', answer: 'Electrons only.' }
        ]
      },
      {
        id: 'p2.4',
        title: 'Magnetism and Electromagnetism',
        tier: 'higher',
        stream: 'combined',
        notes: [
          'Fleming’s Left-Hand Rule: Thumb=Force, First Finger=Field, Second Finger=Current.',
          'The Motor Effect: a wire carrying a current in a magnetic field feels a force.',
          'Transformers (Triple Higher): Vp/Vs = Np/Ns.'
        ],
        examQuestions: [
          {
            question: 'Calculate the force on a 0.5m wire with 2A current in a 0.1T field (F=BIL).',
            answer: 'F = 0.1 * 2 * 0.5 = 0.1 N.',
            marks: 3,
            tier: 'higher',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is a solenoid?', answer: 'A coil of wire that acts like a bar magnet when current flows through it.' }
        ]
      },
    ]
  }
];
