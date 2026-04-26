export interface GlossaryTerm {
  term: string;
  definition: string;
  subject: 'biology' | 'chemistry' | 'physics' | 'general';
}

export const glossaryTerms: GlossaryTerm[] = [
  { term: 'Abiotic', definition: 'Non-living factors in the environment (e.g., temperature, light).', subject: 'biology' },
  { term: 'Activation Energy', definition: 'The minimum energy needed for a reaction to occur.', subject: 'chemistry' },
  { term: 'Allele', definition: 'A different version of a gene.', subject: 'biology' },
  { term: 'Alpha Radiation', definition: 'A type of nuclear radiation consisting of two protons and two neutrons.', subject: 'physics' },
  { term: 'Bohr Model', definition: 'The model of the atom describing electrons in discrete shells.', subject: 'chemistry' },
  { term: 'Catalyst', definition: 'A substance that increases the rate of reaction without being used up.', subject: 'chemistry' },
  { term: 'Current', definition: 'The rate of flow of electric charge.', subject: 'physics' },
  { term: 'Diffusion', definition: 'Movement of particles from high to low concentration.', subject: 'biology' },
  { term: 'Electrolysis', definition: 'The breakdown of a substance using electricity.', subject: 'chemistry' },
  { term: 'Eukaryotic', definition: 'Cells that have a nucleus (e.g., animal and plant cells).', subject: 'biology' },
  { term: 'Frequency', definition: 'The number of waves passing a point per second (measured in Hertz).', subject: 'physics' },
  { term: 'Half-life', definition: 'The time taken for the activity of a radioactive source to halve.', subject: 'physics' },
  { term: 'Hydrocarbon', definition: 'A compound containing only carbon and hydrogen.', subject: 'chemistry' },
  { term: 'Inertia', definition: 'The tendency of an object to resist a change in motion.', subject: 'physics' },
  { term: 'Isotope', definition: 'Atoms with the same number of protons but different number of neutrons.', subject: 'chemistry' },
  { term: 'Mitosis', definition: 'Cell division producing two identical daughter cells.', subject: 'biology' },
  { term: 'Oxidation', definition: 'The loss of electrons or gain of oxygen.', subject: 'chemistry' },
  { term: 'Prokaryotic', definition: 'Cells without a nucleus (e.g., bacteria).', subject: 'biology' },
  { term: 'Red-shift', definition: 'The increase in wavelength of light from galaxies moving away from us.', subject: 'physics' },
  { term: 'Specific Heat Capacity', definition: 'The energy needed to raise 1kg of a substance by 1°C.', subject: 'physics' },
  { term: 'Transpiration', definition: 'The movement of water through a plant and its evaporation from leaves.', subject: 'biology' },
  { term: 'Vector', definition: 'A quantity that has both magnitude and direction.', subject: 'physics' },
  { term: 'Wavelength', definition: 'The distance between two identical points on consecutive waves.', subject: 'physics' }
];
