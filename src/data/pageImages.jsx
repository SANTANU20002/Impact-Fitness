const services = [
  '/assets/images/services/group-workout.webp',
  '/assets/images/services/personal-training.webp',
  '/assets/images/services/muscle-building.webp',
  '/assets/images/services/digital-coaching.webp',
  '/assets/images/services/strength-training.webp',
  '/assets/images/services/weight-loss.webp',
  '/assets/images/services/child-fitness.webp',
  '/assets/images/services/boxing-classes.webp',
];
const products = {
  1: '/assets/images/shop/barbell-5kg-black.webp',
  2: '/assets/images/shop/gym-bench.webp',
  3: '/assets/images/shop/dumbbell-10kg.webp',
  4: '/assets/images/shop/dumbbell-50kg.webp',
  6: '/assets/images/shop/cycling-tool.webp',
  7: '/assets/images/shop/barbell-5kg-steel.webp',
  8: '/assets/images/shop/barbell-8kg.webp',
  9: '/assets/images/shop/barbell-5kg-set.webp',
};
export const serviceImage = (number) => services[number - 1];
export const productImage = (number) => products[number];
