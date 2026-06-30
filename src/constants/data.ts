import images from './images';

const desayuno = [
  {
    title: 'Desayuno Salvadoreño',
    price: '$10.00',
    tags: 'Eggs | Sweet plantains | Beans | Sour cream | Cheese | Avocado',
  },
  {
    title: 'Plátano con Crema',
    price: '$6.00',
    tags: 'Fried sweet plantains served with rich Salvadoran sour cream',
  },
  {
    title: 'Tamales de Elote',
    price: '$3.50 ea.',
    tags: 'Sweet corn tamales, steamed in husks | Served with cream',
  },
  {
    title: 'Tamales de Gallina',
    price: '$4.00 ea.',
    tags: 'Chicken tamales seasoned with spices, wrapped in banana leaves',
  },
  {
    title: 'Bistec con Huevo',
    price: '$11.50',
    tags: 'Seasoned steak strip served with two fried eggs & beans',
  },
  {
    title: 'Pupusas',
    price: '$3.50 ea.',
    tags: 'Thick stuffed corn tortillas | Cheese | Chicharrón | Loroco',
  },
  {
    title: 'Baleadas Hondureñas',
    price: '$7.00',
    tags: 'Folded flour tortilla | Beans | Salvadoran cheese | Scrambled eggs',
  },
  {
    title: 'Empanadas de Plátano',
    price: '$5.50',
    tags: 'Fried plantain shells filled with milk custard or sweet beans',
  },
];

const sopas = [
  {
    title: 'Sopa de Res',
    price: '$13.50',
    tags: 'Hearty beef bone soup | Cassava | Sweet plantain | Corn | Cabbage',
  },
  {
    title: 'Sopa de Gallina',
    price: '$12.00',
    tags: 'Free-range chicken soup | Carrots | Potatoes | House herbs',
  },
  {
    title: 'Sopa de Marisco',
    price: '$16.50',
    tags: 'Seafood mix broth | Shrimp | Crab | Mussels | Whole fish',
  },
  {
    title: 'Sopa de Mondongo',
    price: '$14.50',
    tags: 'Tripe soup | Cabbage | Cassava | Sweet plantain | Spiced broth',
  },
  {
    title: 'Sopa de Tortilla',
    price: '$10.00',
    tags: 'Tomato broth | Crispy corn tortilla strips | Avocado | Melted cheese',
  },
  {
    title: 'Pozole Rojo',
    price: '$12.50',
    tags: 'Pork & hominy corn soup | Red chili pepper broth | Fresh cabbage',
  },
];

const platillos = [
  {
    title: 'Carne Asada',
    price: '$16.50',
    tags: 'Grilled ribs | Casamiento | Avocado | Salvadoreño cheese | Tortilla',
  },
  {
    title: 'Pollo con Chorizo',
    price: '$14.50',
    tags: 'Sauteed chicken | Spicy Salvadoran chorizo | Rice | Warm tortillas',
  },
  {
    title: 'Pollo Guisado',
    price: '$13.50',
    tags: 'Salvadoran-style chicken stew | Potatoes | Carrots | Rich tomato sauce',
  },
  {
    title: 'Pollo en Crema',
    price: '$14.00',
    tags: 'Chicken strips | Cream & bell pepper reduction | Salvadoran rice',
  },
  {
    title: 'Chicharrones',
    price: '$11.50',
    tags: 'Crispy fried pork chunks | Fried yuca | Curtido cabbage salad',
  },
  {
    title: 'Chicharrones Entomatados',
    price: '$12.50',
    tags: 'Fried pork chunks sauteed in fresh tomato & onion sauce',
  },
  {
    title: 'Fajita Mixta',
    price: '$17.50',
    tags: 'Grilled beef strip | Chicken breast | Bell peppers | Onions | Rice',
  },
  {
    title: 'Fajita de Chorizo con Camarones',
    price: '$18.50',
    tags: 'Salvadoran chorizo | Sautéed prawns | Bell peppers | Onions',
  },
];

const especiales = [
  {
    title: 'Camarones Entomatados',
    price: '$17.00',
    tags: 'Sauteed prawns | Rich tomato & onion sauce | Rice | Fresh salad',
  },
  {
    title: 'Costilla de Res',
    price: '$16.00',
    tags: 'Slow-braised beef ribs | Rice | Beans | Fresh house salad',
  },
  {
    title: 'Lengua Guisada',
    price: '$15.50',
    tags: 'Tender beef tongue simmered in rich Salvadoran red sauce | Rice',
  },
  {
    title: 'Carne Guisada',
    price: '$14.50',
    tags: 'Traditional Salvadoran beef stew | Potatoes | Carrots | Rice',
  },
];

const streetFoodLeft = [
  {
    title: 'Esquite',
    price: '$4.50',
    tags: 'Corn in a cup | Mayonnaise | Cotija cheese | Chili powder | Lime',
  },
  {
    title: 'Nachos Preparados',
    price: '$7.00',
    tags: 'Tortilla chips | Warm cheese | Jalapeños | Beans | Salsa',
  },
  {
    title: 'Pepino',
    price: '$3.50',
    tags: 'Sliced cucumbers | Fresh lime | Salt | Tajín',
  },
  {
    title: 'Zambos Preparados',
    price: '$6.50',
    tags: 'Zambos plantain chips | Shredded cabbage | Cotija cheese | Hot sauce',
  },
  {
    title: 'Charamuscas',
    price: '$2.50',
    tags: 'Traditional frozen fruit icebag | Sweet mango & pineapple juice',
  },
  {
    title: 'Choco Bananos',
    price: '$3.00',
    tags: 'Frozen banana | Dark chocolate dip | Colorful sprinkles',
  },
];

const streetFoodRight = [
  {
    title: 'Fresas con Crema',
    price: '$6.00',
    tags: 'Sweet strawberries | Fresh whipped cream | Condensed milk',
  },
  {
    title: 'Mangos',
    price: '$4.00',
    tags: 'Sliced mango slices | Lime juice | Salt | Tajín',
  },
  {
    title: 'Jicama',
    price: '$4.00',
    tags: 'Crispy jicama strips | Lime juice | Salt | Tajín',
  },
  {
    title: 'Licuados',
    price: '$5.00',
    tags: 'Creamy milkshakes | Choice of banana, strawberry, or mango',
  },
  {
    title: 'Elote Loco',
    price: '$5.00',
    tags: 'Corn on the cob | Mayo | Cotija cheese | Ketchup | Mustard | Hot sauce',
  },
  {
    title: 'Maruchan Preparada',
    price: '$6.50',
    tags: 'Instant ramen | Corn kernels | Hot sauce | Cheese | Lime juice',
  },
  {
    title: 'Chicharrón Preparado',
    price: '$7.50',
    tags: 'Wheat chicharrón sheet | Cabbage | Pork rinds | Sour cream | Salsa',
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: 'Bib Gourmond',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award01,
    title: 'Rising Star',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award05,
    title: 'AA Hospitality',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award03,
    title: 'Outstanding Chef',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
];

export default { desayuno, sopas, platillos, especiales, streetFoodLeft, streetFoodRight, awards };
