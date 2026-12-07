export const categories = [
  { name: 'Women', image: '/images/category-women.jpg', position: 'center 28%', count: '01', query: 'department=Women' },
  { name: 'Men', image: '/images/category-men.jpg', position: 'center 28%', count: '02', query: 'department=Men' },
  { name: 'Bags', image: '/images/category-bags.jpg', position: 'center 50%', count: '03', query: 'category=Bags' },
  { name: 'Shoes', image: '/images/category-shoes.jpg', position: 'center 55%', count: '04', query: 'category=Shoes' },
  { name: 'Accessories', image: '/images/category-accessories.jpg', position: 'center 50%', count: '05', query: 'category=Accessories' },
]

const womenSizes = ['XS', 'S', 'M', 'L', 'XL']
const menSizes = ['S', 'M', 'L', 'XL']
const womenShoes = ['36', '37', '38', '39', '40', '41']
const menShoes = ['40', '41', '42', '43', '44', '45']
const oneSize = ['One Size']
const item = (id, name, department, category, price, image, description, sizes, colors, tag = '') => ({
  id, name, department, category, price, image: `/images/${image}.jpg`, description,
  sizes, colors, tag, type: `${department.toUpperCase()} / ${category.toUpperCase()}`,
})

export const products = [
  item('n1', 'The Tailored Blazer', 'Women', 'Clothing', 248, 'product-blazer', 'A sharp yet easy layer with clean lines and a beautifully balanced silhouette. Made for days that call for quiet confidence.', womenSizes, ['Black'], 'NEW'),
  item('n2', 'Sculpted Leather Tote', 'Women', 'Bags', 320, 'product-tote', 'A spacious everyday carryall in supple leather. Its pared-back shape works as well with tailoring as it does with weekend layers.', oneSize, ['Cognac'], 'NEW'),
  item('n3', 'Leather Monk Strap', 'Men', 'Shoes', 185, 'product-loafer', 'A polished leather shoe with refined buckle detail and an understated profile for the modern wardrobe.', menShoes, ['Chestnut'], 'NEW'),
  item('n4', 'Essential Linen Shirt', 'Men', 'Clothing', 124, 'product-shirt', 'Breathable linen, an open collar, and an effortless drape make this shirt an easy choice season after season.', menSizes, ['Ivory'], 'NEW'),
  item('b1', 'The Camel Wrap Coat', 'Women', 'Clothing', 365, 'product-trench', 'A softly structured coat designed to wrap, layer, and move with you through cooler days.', womenSizes, ['Camel']),
  item('b2', 'Sienna Shoulder Bag', 'Women', 'Bags', 275, 'product-shoulder-bag', 'A compact shoulder silhouette with just enough room for the things you keep close.', oneSize, ['Blush']),
  item('b3', 'The City Sneaker', 'Men', 'Shoes', 168, 'product-sneaker', 'A clean leather low top that brings a considered finish to everyday dressing.', menShoes, ['Ivory']),
  item('b4', 'Minimal Gold Hoops', 'Women', 'Jewelry', 72, 'product-jewelry', 'Simple gold-tone hoops with a subtle polished finish, made to be worn on repeat.', oneSize, ['Gold']),
  item('p09', 'The Silk Column Dress', 'Women', 'Clothing', 295, 'product-dress', 'A fluid silk dress with an elegant draped neckline and a length that works from afternoon into evening.', womenSizes, ['Black'], 'NEW'),
  item('p10', 'Oatmeal Cashmere Cardigan', 'Women', 'Clothing', 238, 'product-cardigan', 'A soft, relaxed knit with traditional buttons and a beautifully tactile finish.', womenSizes, ['Oatmeal']),
  item('p11', 'The Ivory Silk Blouse', 'Women', 'Clothing', 198, 'product-blouse', 'An elegant wardrobe foundation with a relaxed collar and gentle sheen.', womenSizes, ['Ivory']),
  item('p12', 'Pleated Wool Trouser', 'Women', 'Clothing', 205, 'product-trousers', 'Tailored through the waist with an easy, elongated leg. A modern expression of classic dressing.', womenSizes, ['Taupe']),
  item('p13', 'The Wool Overshirt', 'Men', 'Clothing', 225, 'product-overshirt', 'A versatile layer with the ease of a shirt and the warmth of a jacket.', menSizes, ['Charcoal']),
  item('p14', 'Relaxed Denim Jacket', 'Men', 'Clothing', 190, 'product-denim', 'A modern denim layer cut for comfort and everyday wear.', menSizes, ['Washed Blue']),
  item('p15', 'Soft Ribbed Knit', 'Women', 'Clothing', 158, 'product-knit', 'A fine-gauge knit with a soft hand and an easy fit for effortless layering.', womenSizes, ['Cream']),
  item('p16', 'The Meridian Crossbody', 'Women', 'Bags', 240, 'product-crossbody', 'A compact leather bag with a slim strap and understated curved shape.', oneSize, ['Black']),
  item('p17', 'Suede Bucket Bag', 'Women', 'Bags', 285, 'product-bucket', 'Supple suede and an architectural shape bring warmth to an everyday essential.', oneSize, ['Sand']),
  item('p18', 'The Leather Ankle Boot', 'Women', 'Shoes', 265, 'product-boots', 'A streamlined ankle boot with a considered heel and a confident silhouette.', womenShoes, ['Black']),
  item('p19', 'Classic Ballet Flat', 'Women', 'Shoes', 145, 'product-ballet', 'A refined flat with a soft rounded toe, designed for effortless movement.', womenShoes, ['Warm Beige']),
  item('p20', 'Silver Pendant Necklace', 'Women', 'Jewelry', 88, 'product-pendant', 'A delicate silver-tone pendant that adds a quiet finishing touch.', oneSize, ['Silver']),
  item('p21', 'Pearl Drop Studs', 'Women', 'Jewelry', 64, 'product-pearls', 'Modern pearl earrings with subtle movement and enduring appeal.', oneSize, ['Pearl']),
  item('p22', 'Printed Silk Scarf', 'Women', 'Accessories', 96, 'product-scarf', 'A softly printed silk scarf that can be tied, draped, or carried your way.', oneSize, ['Ivory']),
  item('p23', 'The Leather Belt', 'Unisex', 'Accessories', 82, 'product-belt', 'A slim leather belt with minimal hardware and lasting versatility.', ['S', 'M', 'L'], ['Black']),
  item('p24', 'The Everyday Sunglasses', 'Unisex', 'Accessories', 118, 'product-sunglasses', 'Timeless frames with a soft angular shape and a polished finish.', oneSize, ['Tortoise']),
]

export const newArrivals = products.slice(0, 4)
export const bestSellers = products.slice(4, 8)
export const findProduct = id => products.find(product => product.id === id)
export const money = value => `$${value.toFixed(2)}`
