import { WorkbookQuestion } from '../types';

export const workbookQuestions: WorkbookQuestion[] = [
  // BIOLOGY 4-5
  {
    id: 'wb-b-1',
    question: 'Compare a plant cell and an animal cell. State two similarities and two differences.',
    answer: 'Similarities: Both have a nucleus, cytoplasm, cell membrane, and mitochondria. Differences: Plant cells have a permanent vacuole, chloroplasts, and a cell wall, while animal cells do not.',
    marks: 4,
    grade: '4-5',
    stream: 'combined',
    subject: 'biology',
    topic: 'Cell Structure'
  },
  {
    id: 'wb-b-2',
    question: 'Describe how to test for the presence of starch in a leaf.',
    answer: 'Boil the leaf in ethanol to remove chlorophyll. Wash the leaf in water. Add iodine solution. If it turns blue-black, starch is present.',
    marks: 3,
    grade: '4-5',
    stream: 'combined',
    subject: 'biology',
    topic: 'Photosynthesis'
  },
  // BIOLOGY 5-7
  {
    id: 'wb-b-3',
    question: 'Explain how the structure of a villus in the small intestine is adapted for efficient absorption.',
    answer: 'One cell thick walls provide a short diffusion distance. Large surface area due to microvilli. Good blood supply (capillaries) to maintain a steep concentration gradient.',
    marks: 4,
    grade: '5-7',
    stream: 'combined',
    subject: 'biology',
    topic: 'Exchange and Transport'
  },
  {
    id: 'wb-b-4',
    question: 'Explain the difference between a communicable and a non-communicable disease.',
    answer: 'Communicable diseases are caused by pathogens (like bacteria or viruses) and can be transmitted from person to person. Non-communicable diseases (like cancer or heart disease) are not caused by pathogens and cannot be transmitted; they are often caused by lifestyle or genetics.',
    marks: 4,
    grade: '5-7',
    stream: 'combined',
    subject: 'biology',
    topic: 'Health and Disease'
  },
  // BIOLOGY 7+
  {
    id: 'wb-b-5',
    question: 'Evaluate the use of stem cells from embryos compared to adult stem cells for treating medical conditions.',
    answer: 'Embryonic stem cells can differentiate into any cell type, potentially treating any disease, but involve destroying potential life (ethical issue). Adult stem cells are easier to obtain and have fewer ethical issues, but can only differentiate into limited cell types.',
    marks: 6,
    grade: '7+',
    stream: 'combined',
    subject: 'biology',
    topic: 'Cell Division'
  },
  {
    id: 'wb-b-6',
    question: 'Describe the process of protein synthesis in a cell (Triple Higher).',
    answer: 'Transcription: DNA unzips and mRNA is made using the DNA as a template in the nucleus. Translation: mRNA moves to a ribosome in the cytoplasm. Carrier molecules (tRNA) bring specific amino acids to the ribosome in the order coded by the mRNA. Amino acids join to form a protein chain.',
    marks: 6,
    grade: '7+',
    stream: 'triple',
    subject: 'biology',
    topic: 'Genetics'
  },

  // CHEMISTRY 4-5
  {
    id: 'wb-c-1',
    question: 'Define the term "isotope".',
    answer: 'Atoms of the same element that have the same number of protons but a different number of neutrons.',
    marks: 2,
    grade: '4-5',
    stream: 'combined',
    subject: 'chemistry',
    topic: 'Atomic Structure'
  },
  {
    id: 'wb-c-2',
    question: 'Name three greenhouse gases and describe how they contribute to global warming.',
    answer: 'Carbon dioxide, methane, and water vapor. They trap infrared radiation reflected from the Earth\'s surface in the atmosphere, keeping the planet warmer.',
    marks: 4,
    grade: '4-5',
    stream: 'combined',
    subject: 'chemistry',
    topic: 'Earth Science'
  },
  // CHEMISTRY 5-7
  {
    id: 'wb-c-3',
    question: 'Explain why ionic compounds have high melting points.',
    answer: 'They have a giant ionic lattice structure with strong electrostatic forces of attraction between oppositely charged ions. These forces require a large amount of energy to break.',
    marks: 3,
    grade: '5-7',
    stream: 'combined',
    subject: 'chemistry',
    topic: 'Bonding'
  },
  {
    id: 'wb-c-4',
    question: 'Describe the steps to separate a mixture of sand and salt.',
    answer: 'Dissolve the mixture in water (salt dissolves, sand doesn\'t). Filter the solution (sand remains on paper as residue). Evaporate the water from the filtrate to leave the salt crystals.',
    marks: 4,
    grade: '5-7',
    stream: 'combined',
    subject: 'chemistry',
    topic: 'States of Matter'
  },
  // CHEMISTRY 7+
  {
    id: 'wb-c-5',
    question: 'Predict and explain the effect of increasing the pressure on the yield of ammonia in the Haber process: N2 + 3H2 ⇌ 2NH3.',
    answer: 'Increasing pressure shifts the equilibrium to the side with fewer gas moles (the right side). Since there are 4 moles on the left and 2 on the right, the yield of ammonia increases.',
    marks: 3,
    grade: '7+',
    stream: 'combined',
    subject: 'chemistry',
    topic: 'Equilibrium'
  },
  {
    id: 'wb-c-6',
    question: 'Explain why diamond is very hard but graphite is soft, even though both are made of carbon.',
    answer: 'Diamond: Each carbon is bonded to 4 others in a rigid tetrahedral 3D structure with strong covalent bonds. No layers. Graphite: Each carbon is bonded to 3 others in layers. There are weak intermolecular forces between layers allowing them to slide over each other.',
    marks: 4,
    grade: '7+',
    stream: 'combined',
    subject: 'chemistry',
    topic: 'Structure'
  },

  // PHYSICS 4-5
  {
    id: 'wb-p-1',
    question: 'State the units for: (a) Force, (b) Energy, (c) Frequency, (d) Resistance.',
    answer: '(a) Newtons (N), (b) Joules (J), (c) Hertz (Hz), (d) Ohms (Ω).',
    marks: 4,
    grade: '4-5',
    stream: 'combined',
    subject: 'physics',
    topic: 'Units'
  },
  {
    id: 'wb-p-2',
    question: 'A wave has a frequency of 10Hz and a wavelength of 2m. Calculate its speed.',
    answer: 'Wave speed = frequency x wavelength = 10 x 2 = 20 m/s.',
    marks: 2,
    grade: '4-5',
    stream: 'combined',
    subject: 'physics',
    topic: 'Waves'
  },
  // PHYSICS 5-7
  {
    id: 'wb-p-3',
    question: 'Explain why a radioactive source with a short half-life is safer for medical use than one with a long half-life.',
    answer: 'A short half-life means the activity of the source decreases quickly, so the patient is exposed to radiation for a much shorter period of time.',
    marks: 2,
    grade: '5-7',
    stream: 'combined',
    subject: 'physics',
    topic: 'Radioactivity'
  },
  {
    id: 'wb-p-4',
    question: 'Describe how current and resistance behave in a series circuit.',
    answer: 'In a series circuit, the current is the same at every point. The total resistance is the sum of the individual resistances of each component.',
    marks: 3,
    grade: '5-7',
    stream: 'combined',
    subject: 'physics',
    topic: 'Electricity'
  },
  // PHYSICS 7+
  {
    id: 'wb-p-5',
    question: 'Explain the difference between transverse and longitudinal waves, giving an example of each.',
    answer: 'Transverse: Oscillations are perpendicular to the direction of energy transfer (e.g., light). Longitudinal: Oscillations are parallel to the direction of energy transfer (e.g., sound).',
    marks: 4,
    grade: '7+',
    stream: 'combined',
    subject: 'physics',
    topic: 'Waves'
  },
  {
    id: 'wb-p-6',
    question: 'Using the particle model, explain why gas pressure increases inside a container if the volume is decreased at constant temperature.',
    answer: 'Decreasing the volume means particles are crowded in a smaller space. They collide with the walls of the container more frequently. Each collision exerts a force on the wall, so the total pressure increases.',
    marks: 4,
    grade: '7+',
    stream: 'combined',
    subject: 'physics',
    topic: 'Particle Model'
  },
];
