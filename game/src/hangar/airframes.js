// Dry mass, lifting area, max thrust, capacity, span, livery.
export const fleet = [
  ['Kestrel 7', 824, 19, 3040, 48, 12, 0xff5014],
  ['Tern ST', 710, 21, 2460, 39, 13, 0xffb118],
  ['Petrel X', 920, 17, 3920, 54, 11, 0xe32341],
  ['Albatross', 1180, 26, 4260, 70, 15, 0x13c9bc]
].map(([name,dry,area,thrust,tank,span,color]) =>
  ({name,dry,area,thrust,tank,span,color}))

export const fronts = [
  ['Aurora night', -17, 0.22, 1.4, 4100],
  ['Whiteout', -12, 0.42, 5, 1180],
  ['Freezing rain', -4, 0.59, -3, 1750],
  ['Katabatic gale', -21, 0.26, 10, 2850]
].map(([name,temp,water,wind,sight]) => ({name,temp,water,wind,sight}))
