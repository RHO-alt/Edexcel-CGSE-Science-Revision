import { Paper } from '../types';

export const biologyPapers: Paper[] = [
  {
    id: 'bio1',
    title: 'Biology Paper 1',
    subject: 'biology',
    topics: [
      {
        id: 'b1.1',
        title: 'Key Concepts in Biology',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Animal and plant cells: nucleus, cell membrane, cytoplasm, mitochondria, ribosomes.',
          'Plant cells only: chloroplasts, permanent vacuole, cell wall (cellulose).',
          'Prokaryotic cells (bacteria): much smaller, genetic material not in a nucleus, single DNA loop, may have plasmids.',
          'Microscopy: light vs electron microscopes. Electron microscopes have higher magnification and resolution.'
        ],
        examQuestions: [
          {
            question: 'Compare the structure of a eukaryotic cell with a prokaryotic cell.',
            answer: 'Eukaryotic cells (plant and animal) have a nucleus and membrane-bound organelles like mitochondria. Prokaryotic cells are smaller, do not have a nucleus (DNA is a single loop), and may have plasmids.',
            marks: 4,
            tier: 'foundation',
            stream: 'combined',
            tip: 'Mention the size difference and the absence of a nucleus in prokaryotes.'
          }
        ],
        flashcards: [
          { question: 'What is the function of mitochondria?', answer: 'Site of aerobic respiration to release energy.' },
          { question: 'What is a plasmid?', answer: 'A small loop of extra DNA found in bacterial cells.' },
          { question: 'What is the magnification formula?', answer: 'Magnification = Image size / Actual size' },
          { question: 'Give one function of a ribosome.', answer: 'Protein synthesis.' }
        ]
      },
      {
        id: 'b1.2',
        title: 'Cells and Control',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Mitosis: the cell cycle. Interphase followed by PMAT.',
          'Growth in animals: through cell division and differentiation.',
          'Growth in plants: through cell division, elongation, and differentiation.',
          'Stem cells: undifferentiated cells. Embryonic vs adult stem cells.'
        ],
        examQuestions: [
          {
            question: 'Describe the stages of mitosis.',
            answer: 'Prophase (DNA condenses), Metaphase (chromosomes line up), Anaphase (chromules separate to poles), Telophase (two nuclei form). Followed by cytokinesis.',
            marks: 6,
            tier: 'foundation',
            stream: 'combined'
          },
          {
            question: 'State one advantage and one disadvantage of using adult stem cells.',
            answer: 'Advantage: No ethics issues with embryos. Disadvantage: They can only differentiate into a limited number of cell types.',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'Define mitosis.', answer: 'Cell division resulting in two genetically identical diploid daughter cells.' },
          { question: 'Where are stem cells found in plants?', answer: 'Meristem tissue.' },
          { question: 'What happens during interphase?', answer: 'The cell grows and the DNA replicates.' }
        ]
      },
      {
        id: 'b1.3',
        title: 'The Brain and Eye',
        tier: 'higher',
        stream: 'triple',
        notes: [
          'Cerebrum: controls complex functions like thought, memory, and language.',
          'Cerebellum: coordination and balance.',
          'Medulla Oblongata: unconscious activities like heart rate and breathing.',
          'The Eye: cornea refracts light, lens focuses, retina contains light receptors.',
          'Defects: Myopia (short-sight) corrected by concave lens. Hyperopia (long-sight) corrected by convex lens.'
        ],
        examQuestions: [
          {
            question: 'Explain how the eye focuses on a near object.',
            answer: 'The ciliary muscles contract, which slackens the suspensory ligaments. This allows the lens to become thicker and more curved, refracting light rays more strongly to focus them on the retina.',
            marks: 4,
            tier: 'higher',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'Which part of the brain controls balance?', answer: 'Cerebellum' }
        ]
      },
      {
        id: 'b1.4.1',
        title: 'Monoclonal Antibodies',
        tier: 'higher',
        stream: 'triple',
        notes: [
          'Produced from a single clone of cells; specific to one binding site on one antigen.',
          'Produced by stimulating mouse lymphocytes to make a specific antibody.',
          'Lymphocytes fused with tumor cells to create Hybridomas.',
          'Uses: pregnancy tests, measuring hormone levels, physical treating diseases.'
        ],
        examQuestions: [
          {
            question: 'Describe how monoclonal antibodies are produced.',
            answer: 'A mouse is injected with a specific antigen. Lymphocytes from the mouse are fused with tumor cells to form hybridoma cells. These are cloned to produce large quantities of identical antibodies.',
            marks: 4,
            tier: 'higher',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What is a hybridoma?', answer: 'A cell formed by fusing a lymphocyte and a tumor cell.' }
        ]
      },
      {
        id: 'b1.4.2',
        title: 'Culturing Microorganisms',
        tier: 'foundation',
        stream: 'triple',
        notes: [
          'Bacteria grown in a culture medium (agar jelly or nutrient broth).',
          'Aseptic technique: sterilise equipment (autoclave), flame loops, secure lid with tape.',
          'Maximum temperature in schools is 25°C to prevent growth of harmful human pathogens.'
        ],
        examQuestions: [
          {
            question: 'Explain why the Petri dish is incubated at 25°C in schools.',
            answer: 'To reduce the risk of growing harmful pathogens that could survive at body temperature (37°C).',
            marks: 2,
            tier: 'foundation',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What is an "aseptic" technique?', answer: 'Methods used to prevent contamination by unwanted microorganisms.' }
        ]
      },
      {
        id: 'b1.4.3',
        title: 'Plant Diseases and Defences',
        tier: 'foundation',
        stream: 'triple',
        notes: [
          'Detection: stunted growth, spots, decay, growths, malformed stems, discolouration.',
          'Physical barriers: cellulose cell walls, tough waxy cuticle, bark.',
          'Chemical barriers: antibacterial chemicals, poisons (deter herbivores).',
          'Mechanical: thorns, hairs, mimicry.'
        ],
        examQuestions: [
          {
            question: 'Describe two physical barriers plants use to defend against pathogens.',
            answer: '1. Cellulose cell walls provide a barrier against entry into cells. 2. A tough waxy cuticle on leaves acts as a physical barrier to pathogens.',
            marks: 2,
            tier: 'foundation',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What is the role of thorns on a plant?', answer: 'A mechanical defence to deter herbivores (animals that eat plants).' }
        ]
      },
      {
        id: 'b1.4',
        title: 'Health and Disease',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Health: state of physical, mental and social well-being.',
          'Communicable: infectious (pathogens like viruses, bacteria).',
          'Non-communicable: cannot be passed (cancer, heart disease).',
          'Immune system: WBCs ingest pathogens or produce antibodies.'
        ],
        examQuestions: [
          {
            question: 'Explain how vaccinations work.',
            answer: 'A small amount of dead or inactive pathogen is injected. This stimulates WBCs to produce antibodies. If the real pathogen enters later, the body remembers and produces antibodies quickly.',
            marks: 3,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is a pathogen?', answer: 'A microorganism that causes disease.' },
          { question: 'Name four types of pathogen.', answer: 'Bacteria, viruses, fungi, protists.' },
          { question: 'How do antibiotics work?', answer: 'They kill bacteria (but not viruses).' }
        ]
      },
      {
        id: 'b1.5',
        title: 'Genetics',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'DNA: double helix. Gene: section of DNA coding for protein.',
          'Alleles: versions of genes (Dominant/Recessive).',
          'Genotype: alleles present. Phenotype: physical trait.'
        ],
        examQuestions: [
          {
            question: 'What is a mutation?',
            answer: 'A change in the DNA base sequence.',
            marks: 2,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'Define genome.', answer: 'The entire genetic material of an organism.' },
          { question: 'What are the base pairs in DNA?', answer: 'A-T (Adenine-Thymine) and C-G (Cytosine-Guanine).' },
          { question: 'Define "homozygous".', answer: 'Having two identical alleles for a particular gene (e.g., BB or bb).' }
        ]
      }
    ]
  },
  {
    id: 'bio2',
    title: 'Biology Paper 2',
    subject: 'biology',
    topics: [
      {
        id: 'b2.1',
        title: 'Plant Structures',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Photosynthesis: endothermic, happens in chloroplasts.',
          'Factors: light intensity, CO2 concentration, temperature.',
          'Transpiration: loss of water vapor from leaves.',
          'Translocation: movement of sucrose in phloem.'
        ],
        examQuestions: [
          {
            question: 'Explain the effect of light intensity on photosynthesis.',
            answer: 'As light intensity increases, the rate increases until another factor (like CO2) becomes limiting.',
            marks: 3,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is the function of xylem?', answer: 'Transports water and mineral ions from roots to leaves.' },
          { question: 'What is the word equation for photosynthesis?', answer: 'Carbon dioxide + water -> glucose + oxygen (in light + chlorophyll).' },
          { question: 'Name the cells that control the opening of stomata.', answer: 'Guard cells.' }
        ]
      },
      {
        id: 'b2.2',
        title: 'Animal Coordination and Homeostasis',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Hormones: chemical messengers in the blood.',
          'Insulin: lowers blood glucose by moving it into cells.',
          'The menstrual cycle: FSH, LH, oestrogen, progesterone.',
          'Diabetes: Type 1 (no insulin) and Type 2 (cells dont respond).'
        ],
        examQuestions: [
          {
            question: 'Explain how the body responds to high blood glucose.',
            answer: 'The pancreas detects high glucose and releases insulin. Insulin causes glucose to move into liver and muscle cells to be stored as glycogen.',
            marks: 4,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'Where is FSH produced?', answer: 'Pituitary gland' },
          { question: 'What is the target organ for insulin?', answer: 'The liver (and muscles).' },
          { question: 'Which hormone causes ovulation?', answer: 'LH (Luteinising hormone).' }
        ]
      },
      {
        id: 'b2.2.1',
        title: 'The Kidney and Osmoregulation',
        tier: 'higher',
        stream: 'triple',
        notes: [
          'The kidney produces urine by filtration of the blood and selective reabsorption of glucose, some ions and water.',
          'ADH (anti-diuretic hormone) controls water levels - released by pituitary gland.',
          'Dialysis: filtering blood mechanically for patients with kidney failure.'
        ],
        examQuestions: [
          {
            question: 'Explain the effect of ADH on the collecting duct when the body is dehydrated.',
            answer: 'Pituitary gland releases more ADH. This makes the collecting duct more permeable to water, so more water is reabsorbed back into the blood, resulting in small volumes of concentrated urine.',
            marks: 4,
            tier: 'higher',
            stream: 'triple'
          }
        ],
        flashcards: [
          { question: 'What does ADH stand for?', answer: 'Anti-diuretic hormone' }
        ]
      },
      {
        id: 'b2.3',
        title: 'Ecosystems & Material Cycles',
        tier: 'foundation',
        stream: 'combined',
        notes: [
          'Abiotic factors: non-living (temp, light). Biotic: living (predators).',
          'Carbon cycle: Respiration, Photosynthesis, Combustion, Decay.',
          'Water cycle: Evaporation, Condensation, Precipitation.'
        ],
        examQuestions: [
          {
            question: 'Describe how carbon is returned to the atmosphere.',
            answer: 'Through respiration of organisms, combustion of fossil fuels, and decomposition by microorganisms.',
            marks: 3,
            tier: 'foundation',
            stream: 'combined'
          }
        ],
        flashcards: [
          { question: 'What is a producer?', answer: 'Organism that makes its own food (usually via photosynthesis).' },
          { question: 'Define "community".', answer: 'All the populations of different species living together in a habitat.' },
          { question: 'Give two examples of decomposers.', answer: 'Bacteria and fungi.' }
        ]
      }
    ]
  }
];
