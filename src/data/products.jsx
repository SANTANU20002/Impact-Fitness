import muscleMass from "/assets/images/shop/muscle-mass.jpg";
import primeWhey from '/assets/images/shop/qnt-prime-whey.jpg';
import cookiesWhey from '/assets/images/shop/whey-cookies-cream.jpg';
import creatine from '/assets/images/shop/qnt-creatine.jpg';
import habits from '/assets/images/shop/habits-peanut-butter.jpg';
import myFitness from '/assets/images/shop/myfitness-peanut-butter.jpg';

// Dummy prices in rupees. Replace with your real prices.
export const products = [
  { id: 1, name: 'QNT 3000 Muscle Mass', category: 'Mass gainer', brand: 'QNT', price: 3499, image: muscleMass },
  { id: 2, name: 'QNT Prime Whey', category: 'Whey protein', brand: 'QNT', price: 4999, image: primeWhey },
  { id: 3, name: 'Dav-Isco Whey Protein, Cookies & Cream', category: 'Whey protein', brand: 'Dav-Isco', price: 2299, image: cookiesWhey },
  { id: 4, name: 'QNT Creatine Monohydrate', category: 'Creatine', brand: 'QNT', price: 999, image: creatine },
  { id: 5, name: 'Habits Dark Chocolate Peanut Butter', category: 'Peanut butter', brand: 'Habits', price: 599, image: habits },
  { id: 6, name: 'MyFitness Chocolate Peanut Butter', category: 'Peanut butter', brand: 'MyFitness', price: 549, image: myFitness },
];

export const PHONE = '+919904824301';
export const PHONE_LABEL = '+91 99048 24301';
export const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`;
