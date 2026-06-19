import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, memo } from "react";

// Main Recipes Component
export default function Recipes() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search")?.toLowerCase();
  const [currentFilter, setCurrentFilter] = useState("All");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  
  // Initialize favorites from localStorage
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('recipeFavorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Enhanced recipes array with complete procedures and ratings
  const allRecipes = [
    { 
  name: "Paneer Tikka", 
  type: "Veg",
  image: "https://t4.ftcdn.net/jpg/10/76/33/75/360_F_1076337504_NNcAHDbQAm0Qn9Yl5AP1z3ynlGKsRdnM.jpg",
  ingredients: [
    "🧀 250g Paneer cubes",
    "🌶 2 Red chilies",
    "🫛 1 Capsicum",
    "🧄 4 Garlic cloves",
    "🥛 1 cup Yogurt",
    "🌿 1 tbsp Tandoori masala",
    "🍋 1 Lemon",
    "🧂 Salt to taste"
  ],
  process: [
    "Cut paneer into 2-inch cubes and vegetables into similar sized pieces",
    "Prepare marinade by mixing yogurt, ginger-garlic paste, tandoori masala, red chili powder, and salt",
    "Marinate paneer and vegetables for at least 2 hours (or overnight for best results)",
    "Thread marinated ingredients onto skewers, alternating between paneer and vegetables",
    "Preheat oven to 200°C (400°F) or prepare a hot grill",
    "Grill for 15-20 minutes, turning occasionally, until edges are slightly charred",
    "Baste with butter during the last 5 minutes of cooking",
    "Serve hot with mint chutney and lemon wedges"
  ],
  youtubeLink: "https://youtu.be/cjLWWjMIXVs?si=UlLMmifZk0W6RI6m",
  rating: 4.5
},
   {
  name: "Veg Biryani",
  type: "Veg",
  image: "https://media.istockphoto.com/id/179085494/photo/indian-biryani.jpg?s=612x612&w=0&k=20&c=VJAUfiuavFYB7PXwisvUhLqWFJ20-9m087-czUJp9Fs=",
  ingredients: [
    "🍚 Basmati rice",
    "🥕 Carrot",
    "🫘 Peas",
    "🧄 Garlic",
    "🧅 Onion",
    "🌿 Biryani masala"
  ],
  process: [
    "Cook rice 70% separately.",
    "Fry onion, garlic, and spices.",
    "Add vegetables and sauté.",
    "Layer rice and veggies on dum."
  ],
  youtubeLink: "https://youtu.be/-VXcXJZ2CuU?si=h6x5QsqpY7TDsz3F",
  rating: 4.5
},
 {
  name: "Palak Paneer",
  type: "Veg",
  image: "https://bonmasala.com/wp-content/uploads/2022/06/palak-paneer.jpg",
  ingredients: [
    "🥬 Spinach",
    "🧀 Paneer",
    "🧄 Garlic",
    "🧅 Onion",
    "🌶 Spices"
  ],
  process: [
    "Blanch spinach and make puree.",
    "Fry onion, garlic, and spices.",
    "Add spinach puree and paneer cubes.",
    "Cook 10 mins and serve hot."
  ],
  youtubeLink: "https://youtu.be/JI4DtsiYm34?si=40B9M9cHFBxay9Ze",
  rating: 5
},{
  name: "Aloo Gobi",
  type: "Veg",
  image: "https://www.livingsmartandhealthy.com/wp-content/uploads/2022/10/aloo-gobi-matar1.jpg",
  ingredients: [
    "🥔 Potato",
    "🥦 Cauliflower",
    "🧄 Garlic",
    "🧅 Onion",
    "🌶 Spices"
  ],
  process: [
    "Chop potatoes and cauliflower.",
    "Cook with onion, garlic, and spices.",
    "Simmer until soft and serve with roti."
  ],
  youtubeLink: "https://youtu.be/qOrZZSWJB8k?si=ZxPiUbiWW4psY7iz",
  rating: 4.5
},
  {
  name: "Mixed Vegetable Curry",
  type: "Veg",
  image: "https://shwetainthekitchen.com/wp-content/uploads/2023/03/mixed-vegetable-curry.jpg",
  ingredients: [
    "🥕 Carrots",
    "🥦 Broccoli",
    "🫑 Capsicum",
    "🧅 Onion",
    "🌶 Spices"
  ],
  process: [
    "Chop all vegetables.",
    "Cook onion and spices.",
    "Add vegetables and simmer.",
    "Serve with rice or roti."
  ],
  youtubeLink: "https://youtu.be/morf2yMaCLw?si=5_WfwSHk_RZ10pSa",
  rating: 4.2
},
  {
    name: "Masala Dosa",
    type: "Veg",
    image: "https://png.pngtree.com/thumb_back/fh260/background/20250618/pngtree-masala-dosa-crispy-indian-crepe-filled-with-spiced-potatoes-image_17438896.jpg",
    ingredients: ["🥞 Dosa batter", "🥔 Potato", "🧄 Garlic", "🧅 Onion", "🌶 Spices"],
    process: ["Prepare potato masala.", "Spread dosa batter on pan.", "Cook dosa until golden.", "Fill with potato masala and serve hot."],
    youtubeLink: "https://youtu.be/UbpSYuzrOdc?si=20AeaEGzSW6j0s3B",
    rating: 4
  },
   {
    name: "Veg Sandwich",
    type: "Veg",
    image:"https://www.shanazrafiq.com/wp-content/uploads/2017/04/02-DSC_0097.jpg",
    ingredients: ["🍞 Bread slices", "🥬 Lettuce", "🍅 Tomato", "🧀 Cheese", "🛢 Butter"],
    process: ["Butter the bread.", "Add vegetables and cheese.", "Grill sandwich until crisp.", "Serve with sauce."],
    youtubeLink: "https://youtu.be/HpPeUcFBvBg?si=IlKc7ZB5dudhPxhI",
    rating: 4.1
  },
   {
    name: "Chole Bhature",
    type: "Veg",
    image: "https://t4.ftcdn.net/jpg/05/53/98/37/360_F_553983713_fPQArPANoKopj2Tm4621eYAA1SXy48qt.jpg",
    ingredients: ["🫘 Chickpeas", "🧄 Garlic", "🧅 Onion", "🌶 Spices", "🍞 Bhature"],
    process: ["Cook chickpeas with spices.", "Prepare onion-tomato gravy.", "Serve with fried bhature."],
    youtubeLink: "https://youtu.be/M-ohmJswy6A?si=UEKo_9HxJ3G14W3L",
    rating: 4.3
  },
  {
    name: "Veg Hakka Noodles",
    type: "Veg",
    image: "https://media.istockphoto.com/id/1158363529/photo/schezwan-noodles-with-vegetables-in-a-plate.jpg?s=612x612&w=0&k=20&c=wOHxFHiLY47A7PsC_34od_ykcqrwbxy2axy1TKYtFCU=",
    ingredients: ["🍜 Noodles", "🥕 Carrot", "🥦 Broccoli", "🧄 Garlic", "🧅 Onion", "🌶 Soy sauce"],
    process: ["Boil noodles.", "Stir-fry vegetables and garlic.", "Add noodles and sauce.", "Mix well and serve."],
    youtubeLink: "https://youtu.be/xWZeQBLV6q4?si=DKVvMJ4mp_GfiyPM",
    rating: 4.2
  },
  {
    name: "Pav Bhaji",
    type: "Veg",
    image: "https://t4.ftcdn.net/jpg/04/43/80/23/360_F_443802387_d6qCJjldUMaWAmqh4Mph710Q4J8EayFm.jpg",
    ingredients: ["🥔 Potato", "🫘 Peas", "🧄 Garlic", "🧅 Onion", "🌶 Pav bhaji masala", "🍞 Pav"],
    process: ["Cook vegetables with masala.", "Mash and simmer.", "Serve with buttered pav."],
    youtubeLink: "https://youtu.be/yX8y9wc5gDs?si=zK-yzck8evOVS8Ek",
    rating: 4.9
  },
{
    name: "Chicken Biryani",
    type: "Non-Veg",
    image: "https://www.shutterstock.com/image-photo/traditional-chicken-biryani-served-brass-600nw-2622739739.jpg",
    ingredients: ["🍗 Chicken", "🍚 Basmati rice", "🧄 Garlic", "🧅 Onion", "🌿 Biryani masala"],
    process: ["Marinate chicken with spices.", "Cook rice 70% separately.", "Layer chicken and rice in pot, cook on dum.", "Serve with raita."],
    youtubeLink: "https://youtu.be/kHjkXysXChw?si=gof8W_gKQPRBvCTT",
    rating: 4
  },
  {
    name: "Grilled Chicken",
    type: "Non-Veg",
    image: "https://www.shutterstock.com/image-photo/closeup-succulent-grilled-chicken-satay-260nw-2524703445.jpg",
    ingredients: ["🍗 Chicken breast", "🧄 Garlic", "🛢 Olive oil", "🧂 Salt", "🌿 Herbs"],
    process: ["Marinate chicken with garlic, oil, salt, and herbs.", "Grill until golden brown.", "Serve with salad."],
    youtubeLink: "https://youtu.be/6No7g2GptXY?si=VYOeEIaXfXG9OQtc",
    rating: 4.5
  },
{
    name: "Mutton Curry",
    type: "Non-Veg",
    image: "https://www.licious.in/blog/wp-content/uploads/2023/02/shutterstock_2205168763-600x406.jpg",
    ingredients: ["🥩 Mutton", "🧅 Onion", "🍅 Tomato", "🧄 Garlic", "🌶 Spices"],
    process: ["Marinate mutton with spices.", "Cook onion, garlic, tomato and masala.", "Pressure cook mutton until soft.", "Serve with rice or roti."],
    youtubeLink: "https://youtu.be/gddFUHl6HJ4?si=Wu3-FDRqu54ggrMW",
    rating: 4.5
  },
  {
    name: "Egg Curry",
    type: "Non-Veg",
    image: "https://i.ndtvimg.com/i/2018-04/egg-curry_620x330_81523261945.jpg",
    ingredients: ["🥚 Eggs", "🧅 Onion", "🍅 Tomato", "🧄 Garlic", "🌶 Spices"],
    process: ["Boil eggs.", "Prepare onion-tomato masala.", "Add eggs to curry and simmer."],
    youtubeLink: "https://youtu.be/89mrTpnuPqw?si=RtMd3arlJ74L2LEO",
    rating: 3
  },
  {
    name: "Chicken Kebab",
    type: "Non-Veg",
    image: "https://www.thespruceeats.com/thmb/YOchBjKlOJD0qBxHP9cWHJa18IE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/basic-turkish-chicken-kebab-3274263-hero-01-0170beb39a8149a091cf8ae3a53bada8.jpg",
    ingredients: ["🍗 Chicken", "🧄 Garlic", "🌿 Herbs", "🛢 Oil", "🌶 Spices"],
    process: ["Marinate chicken with spices and herbs.", "Grill until cooked.", "Serve hot."],
    youtubeLink: "https://youtu.be/YdYiIz_1vhU?si=fimR3KLBvkrpau9x",
    rating: 4
  },
  {
    name: "Paneer Pakora",
    type: "Snack",
    image: "https://images.slurrp.com/prod/recipe_images/transcribe/snack/Crispy-paneer-pakora.webp?impolicy=slurrp-20210601&width=1200&height=675",
    ingredients: ["🧀 Paneer", "🌰 Gram flour", "🌶 Spices", "🛢 Oil"],
    process: ["Cut paneer into cubes.", "Dip in gram flour & spices batter.", "Deep fry until golden."],
    youtubeLink: "https://youtu.be/kHVyGCA3Lpg?si=pJDav7m-popZ8o9p",
    rating: 4
  },

    { 
      name: "Butter Chicken", 
      type: "Non-Veg",
      image: "https://t3.ftcdn.net/jpg/06/01/41/68/360_F_601416862_AfYdeefqT1kGqWTx1DZCsJZVzYIDFzPR.jpg",
      ingredients: ["🍗 500g Chicken", "🧈 4 tbsp Butter", "🍅 2 cups Tomato puree", "🥛 1/2 cup Cream", "🌶 1 tbsp Garam masala", "🧄 6 Garlic cloves", "🧅 2 Onions", "🌿 Fresh coriander"],
      process: [
        "Cut chicken into bite-sized pieces and pat dry",
        "For marinade: Mix yogurt, ginger-garlic paste, garam masala, turmeric, red chili powder, and salt",
        "Marinate chicken pieces for at least 4 hours (or overnight)",
        "Thread chicken onto skewers and grill in a preheated oven at 200°C for 15-20 minutes until slightly charred",
        "For gravy: Heat butter in a pan over medium heat",
        "Add finely chopped onions and sauté until golden brown",
        "Add ginger-garlic paste and cook for 2 minutes",
        "Add tomato puree and cook until oil begins to separate",
        "Add red chili powder, turmeric powder, garam masala, and salt, mix well",
        "Add fresh cream and kasuri methi (dried fenugreek leaves), mix well",
        "Add grilled chicken pieces and 1/2 cup water, bring to a boil",
        "Reduce heat and simmer for 10 minutes until chicken is tender",
        "Add more butter and cream if desired, adjust seasoning",
        "Garnish with fresh cream and coriander leaves, serve hot with naan or rice"
      ],
      youtubeLink: "https://youtu.be/a03U45jFxOI?si=QAmftCp_zFy0fhmX",
      rating: 4.8
    },
    // ===== MOCKTAIL =====
{ 
      name: "Mojito", 
      type: "Mocktail",
      image: "https://www.acouplecooks.com/wp-content/uploads/2021/08/Gin-Mojito-001.jpg",
      ingredients: [
        "🍋 2 Fresh limes",
        "🌿 10-12 Fresh mint leaves",
        "🥄 2 tbsp Sugar or sugar syrup",
        "🧊 Crushed ice",
        "💧 200 ml Soda water",
        "🍋 1 Lime wedge for garnish",
        "🌿 1 Mint sprig for garnish"
      ],
      process: [
        "Wash mint leaves and gently pat dry",
        "Cut lemon into wedges, reserving one for garnish",
        "In a tall glass, place 8-10 mint leaves and 3 lemon wedges",
        "Add 2 teaspoons of sugar (or sugar syrup)",
        "Muddle gently with a muddler or wooden spoon to release flavors without shredding the mint",
        "Fill the glass with crushed ice",
        "Pour in soda water until the glass is three-quarters full",
        "Stir gently to combine flavors",
        "Top with more ice if needed",
        "Garnish with a mint sprig and a lemon wedge",
        "Serve immediately with a straw"
      ],
      youtubeLink: "https://youtu.be/PIM2c_nryRY?si=uvMdAMmvoeDxMQg9",
      rating: 4.8
    },

    { 
      name: "Lemonade", 
      type: "Mocktail",
      image: "https://media.istockphoto.com/id/537228258/photo/mason-jar-glasses-of-homemade-lemonade-on-rustic-wood.jpg?s=612x612&w=0&k=20&c=Cb8WMSL5djmvT1Ob3ROTC43BBKWDZ_wlWuaSYvbVw3Q=",
      ingredients: [
        "🍋 4-5 Fresh lemons",
        "💧 4 cups Cold water",
        "🥄 1/2 cup Sugar",
        "🧊 Ice cubes",
        "🌿 Fresh mint leaves for garnish",
        "🍋 Lemon slices for garnish"
      ],
      process: [
        "Roll lemons on a countertop to release more juice",
        "Cut lemons in half and squeeze juice, removing seeds",
        "For sugar syrup: In a small saucepan, combine equal parts sugar and water",
        "Heat over medium heat, stirring until sugar dissolves completely",
        "Let the syrup cool completely",
        "In a pitcher, combine fresh lemon juice with cold water and sugar syrup to taste",
        "Stir well until thoroughly mixed",
        "Add ice cubes to glasses and pour lemonade over ice",
        "Garnish with lemon slices and fresh mint leaves",
        "Serve immediately, adjusting sweetness if needed"
      ],
      youtubeLink: "https://youtu.be/COx5Bf0PsQs?si=WSVd8op_Y3hZzRqQ",
      rating: 3
    },
    { 
      name: "Virgin Piña Colada", 
      type: "Mocktail",
      image: "https://www.thespruceeats.com/thmb/hZgCGe6yaJLcyOgDHMv0H6-bN20=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/virgin-pina-colada-recipe-2097115-hero-images-5-25cd3a15f6204c1d87fdf8c60b6b144e.jpg",
      ingredients: [
        "🥥 120 ml Coconut cream",
        "🍍 240 ml Pineapple juice",
        "🥛 60 ml Cream",
        "🧊 1 cup Ice cubes",
        "🍒 1 Maraschino cherry for garnish",
        "🍍 1 Pineapple wedge for garnish"
      ],
      process: [
        "Chill a hurricane or tall glass in the freezer for 10 minutes",
        "In a blender, combine 2 parts pineapple juice, 1 part coconut cream, and 1 part cream",
        "Add a handful of ice cubes",
        "Blend on high speed until smooth and creamy",
        "Taste and add a little sugar if needed",
        "Pour the mixture into the chilled glass",
        "Garnish with a pineapple wedge and a maraschino cherry",
        "Serve immediately with a straw and a small umbrella"
      ],
      youtubeLink: "https://youtu.be/Bo_zQlRtgr8?si=kZ_RALHmPYS_vRUv",
      rating: 4
    },
    { 
      name: "Shirley Temple", 
      type: "Mocktail",
      image: "https://mindfulmocktail.com/wp-content/uploads/2021/10/shirley-temple-mocktail.jpg",
      ingredients: [
        "🍒 2 tbsp Grenadine syrup",
        "🥛 200 ml Ginger ale",
        "🍋 1 tsp Fresh lemon juice",
        "🧊 Ice cubes",
        "🍒 1 Maraschino cherry for garnish",
        "🍋 1 Lemon slice for garnish"
      ],
      process: [
        "Fill a tall glass with ice cubes",
        "Pour 2 tablespoons of grenadine over the ice",
        "Squeeze in a small amount of fresh lemon juice (about 1 teaspoon)",
        "Top with ginger ale, leaving about half an inch at the top",
        "Stir gently to combine the grenadine with the ginger ale",
        "Garnish with a maraschino chttps://www.youtube.com/watch?v=8FZ9Y2z2G3cherry and a lemon slice",
        "Serve immediately with a straw"
      ],
      youtubeLink: "https://youtu.be/uqrO9PmuFIQ?si=rszQfo7mxwtWU6N8",
      rating: 4
    },
    { 
      name: "Virgin Mary", 
      type: "Mocktail",
      image: "https://ik.imagekit.io/vjt1kualr/drinks/virgin_mary/main-image.jpg",
      ingredients: [
        "🍅 250 ml Tomato juice",
        "🥛 1 tbsp Fresh lemon juice",
        "🌶 2-3 dashes Worcestershire sauce",
        "🌶 2-3 dashes Hot sauce",
        "🧊 Ice cubes",
        "🌿 1 Celery stalk for garnish",
        "🍋 1 Lemon wedge for garnish",
        "🧂 Pinch of salt",
        "🌶 Pinch of black pepper",
        "🥒 1 Pickled green bean (optional)"
      ],
      process: [
        "Fill a tall glass with ice cubes",
        "Pour in tomato juice until the glass is three-quarters full",
        "Add 1 tablespoon of fresh lemon juice",
        "Add a few dashes of Worcestershire sauce and hot sauce to taste",
        "Add a pinch of salt and black pepper",
        "Stir gently to combine all ingredients",
        "Garnish with a celery stalk and a lemon wedge",
        "For extra spice, add a pickled green bean or olive",
        "Serve immediately"
      ],
      youtubeLink: "https://youtu.be/Jzm3dJlw5TI?si=0iMTGwYkAVBasfVj",
      rating: 4
    },
    { 
      name: "Iced Tea", 
      type: "Mocktail",
      image: "https://png.pngtree.com/thumb_back/fh260/background/20230612/pngtree-an-iced-tea-pitcher-with-lemon-on-it-image_2925219.jpg",
      ingredients: [
        "🍵 4-6 Tea bags or 4 tbsp loose tea",
        "🥄 1/2 cup Sugar",
        "🍋 1 Lemon, sliced",
        "🧊 Ice cubes",
        "🌿 Fresh mint leaves for garnish",
        "💧 4 cups Water"
      ],
      process: [
        "Bring 4 cups of water to a boil in a saucepan",
        "Remove from heat and add 4-6 tea bags (or 4 tablespoons of loose tea)",
        "Let steep for 5-7 minutes, depending on desired strength",
        "Remove tea bags or strain loose tea",
        "Add sugar to taste while the tea is still hot, stirring until dissolved",
        "Let the tea cool to room temperature",
        "Refrigerate for at least 2 hours until completely chilled",
        "Fill glasses with ice cubes",
        "Pour chilled tea over ice",
        "Garnish with lemon slices and fresh mint leaves",
        "Serve immediately"
      ],
      youtubeLink: "https://youtu.be/q4U4scUT2ic?si=NvWHjXt8-VjDf4sf",
      rating: 4
    },
    { 
      name: "Mango Lassi", 
      type: "Mocktail",
      image: "https://img.freepik.com/free-photo/mango-juice-glass-blue-surface_1150-41955.jpg?semt=ais_hybrid&w=740&q=80",
      ingredients: [
        "🥭 2 ripe Mangoes, peeled and diced",
        "🥛 1.5 cups Yogurt",
        "🥄 3-4 tbsp Sugar",
        "🧊 Ice cubes",
        "🌿 1/4 tsp Cardamom powder",
        "🥭 1 Mango slice for garnish"
      ],
      process: [
        "Peel and dice ripe mangoes, discarding the pit",
        "In a blender, combine mango chunks, plain yogurt, and sugar to taste",
        "Add a pinch of cardamom powder for flavor",
        "Add a handful of ice cubes",
        "Blend on high speed until smooth and creamy",
        "Taste and adjust sweetness if needed",
        "Pour into tall glasses",
        "Garnish with a sprinkle of cardamom powder and a mango slice",
        "Serve immediately"
      ],
      youtubeLink: "https://youtu.be/pByZ9WBCCHc?si=Ukg2MlKYRjkM9dF_",
      rating: 4
    },
    { 
      name: "Blue Lagoon", 
      type: "Mocktail",
      image: "https://5.imimg.com/data5/SELLER/Default/2023/11/359337738/YE/ET/BU/87963143/blue-lagoon-500x500.jpg",
      ingredients: [
        "💧 30 ml Blue curaçao syrup",
        "🥛 180 ml Lemonade",
        "🍋 1/2 Lemon, sliced",
        "🧊 Ice cubes",
        "🌿 1 Mint sprig for garnish"
      ],
      process: [
        "Fill a tall glass with ice cubes",
        "Pour 1 part blue curaçao syrup over the ice",
        "Top with 3 parts lemonade",
        "Stir gently to combine",
        "Add a squeeze of fresh lemon juice if desired",
        "Garnish with a lemon wheel and a sprig of mint",
        "Serve immediately with a straw"
      ],
      youtubeLink: "https://youtu.be/OiRVs3FGbkc?si=xrmvsaMzBAqJJ__a",
      rating: 3
    },
    { 
      name: "Watermelon Mint Cooler", 
      type: "Mocktail",
      image: "https://www.stackandsprout.com/cdn/shop/articles/watermelon-fresca-bd561afab084453d974cdd58a355942a.jpg?v=1716820645",
      ingredients: [
        "🍉 3 cups Watermelon, cubed and deseeded",
        "🌿 1/4 cup Fresh mint leaves",
        "🥄 2 tbsp Sugar",
        "🧊 Ice cubes",
        "🍋 1 tbsp Lemon juice",
        "🍉 1 Watermelon wedge for garnish",
        "🌿 1 Mint sprig for garnish"
      ],
      process: [
        "Cut watermelon into cubes, removing seeds",
        "In a blender, combine watermelon cubes, a handful of fresh mint leaves, and sugar to taste",
        "Add a squeeze of fresh lemon juice",
        "Blend until smooth",
        "Strain the mixture through a fine-mesh sieve to remove pulp",
        "Fill glasses with ice cubes",
        "Pour the watermelon juice over ice",
        "Garnish with a watermelon wedge and a sprig of mint",
        "Serve immediately"
      ],
      youtubeLink: "https://youtu.be/Xvkai5qYX3Y?si=CE4HFTs3JmP2hr1P",
      rating: 4
    },
    { 
      name: "Virgin Strawberry Daiquiri", 
      type: "Mocktail",
      image: "https://tendercrate.com/wp-content/uploads/2019/04/VirginStrawberryDaiquiri-500x500.jpg",
      ingredients: [
        "🍓 2 cups Fresh strawberries, hulled",
        "🍋 3 tbsp Fresh lemon juice",
        "🥄 3 tbsp Sugar",
        "🧊 1 cup Ice cubes",
        "🌿 1 Mint sprig for garnish",
        "🍓 1 Strawberry for garnish"
      ],
      process: [
        "Wash and hull strawberries, reserving a few for garnish",
        "In a blender, combine strawberries, fresh lemon juice, and sugar to taste",
        "Add a handful of ice cubes",
        "Blend on high speed until smooth and slushy",
        "Taste and adjust sweetness or tartness if needed",
        "Pour into chilled glasses",
        "Garnish with a strawberry on the rim and a sprig of mint",
        "Serve immediately"
      ],
      youtubeLink: "https://youtu.be/BoJ3W97Gg6o?si=hBQbXyC6rex32Hwy",
      rating: 4
    },
    
    // ===== SNACK =====  
    { 
      name: "Potato Chips", 
      type: "Snack",
      image: "https://thumbs.dreamstime.com/b/spicy-potato-chips-bowl-chili-pepper-snack-food-photography-close-up-shot-showcases-rustic-dark-brimming-crispy-369016230.jpg",
      ingredients: [
        "🥔 4 large Potatoes",
        "🛢 Oil for deep frying",
        "🧂 1 tsp Salt",
        "🌶 1/2 tsp Paprika",
        "🌶 1/4 tsp Black pepper",
        "🌿 1 tbsp Fresh herbs (rosemary, thyme), optional"
      ],
      process: [
        "Peel potatoes and slice as thinly as possible using a mandoline or sharp knife",
        "Soak potato slices in cold water for 30 minutes to remove excess starch",
        "Drain and pat completely dry with paper towels",
        "Heat oil in a deep fryer or heavy-bottomed pot to 175°C (350°F)",
        "Fry potato slices in small batches until golden and crispy, about 2-3 minutes per batch",
        "Remove with a slotted spoon and drain on paper towels",
        "Season immediately with salt and paprika while still hot",
        "Let cool completely before serving to ensure maximum crispiness",
        "Store in an airtight container if not serving immediately"
      ],
      youtubeLink: "https://youtu.be/AWVtdHqZ_8c?si=F0ANZLpoJViyrAhj",
      rating: 5
    },
    { 
      name: "Popcorn", 
      type: "Snack",
      image: "https://www.sharmispassions.com/wp-content/uploads/2022/07/popcorn-recipe1.jpg",
      ingredients: [
        "🌽 1/2 cup Popcorn kernels",
        "🛢 3 tbsp Oil",
        "🧂 1 tsp Salt",
        "🧈 2 tbsp Butter, melted",
        "🌶 1/4 tsp Paprika (optional)",
        "🌶 1/4 tsp Garlic powder (optional)"
      ],
      process: [
        "Heat 2-3 tablespoons of oil in a large pot with a tight-fitting lid over medium heat",
        "Add 2-3 test kernels and cover",
        "When the test kernels pop, add the remaining corn kernels to cover the bottom of the pot in a single layer",
        "Cover and shake the pot occasionally to prevent burning",
        "Listen for popping to slow down to 2-3 seconds between pops",
        "Remove from heat immediately and let stand for 1 minute to allow any remaining kernels to pop",
        "Transfer to a large bowl",
        "Melt butter and drizzle over popcorn",
        "Sprinkle with salt to taste and toss well",
        "Serve immediately while warm"
      ],
      youtubeLink: "https://youtu.be/eaAnq1Wubx8?si=Sb3EHzJoC8KuWa-Y",
      rating: 4
    },
   
    { 
      name: "Sandwich", 
      type: "Snack",
      image: "https://static.vecteezy.com/system/resources/previews/047/141/508/non_2x/a-sandwich-with-tomatoes-and-cheese-on-a-white-plate-free-photo.jpg",
      ingredients: [
        "🍞 8 slices Bread",
        "🥬 4 leaves Lettuce",
        "🍅 2 medium Tomatoes, sliced",
        "🧀 4 slices Cheese",
        "🥓 4 strips Bacon, cooked",
        "🥄 2 tbsp Mayonnaise",
        "🧈 2 tbsp Butter",
        "🧂 1/4 tsp Salt",
        "🌶 1/4 tsp Black pepper"
      ],
      process: [
        "Toast bread slices in a toaster or pan until golden brown",
        "Spread mayonnaise or butter on one side of each bread slice",
        "Layer lettuce leaves on one bread slice",
        "Add sliced tomatoes and season with salt and pepper",
        "Add a slice of cheese",
        "Add crispy bacon strips (if using)",
        "Top with the second bread slice, mayonnaise side down",
        "Cut diagonally and serve immediately",
        "For a grilled sandwich, butter the outside of the bread and grill until golden"
      ],
      youtubeLink: "https://youtu.be/BlzJzavriHw?si=WW-ZjIGHBNAKTTkn",
      rating: 4
    },
    { 
      name: "Pizza Rolls", 
      type: "Snack",
      image: "https://www.the-girl-who-ate-everything.com/wp-content/uploads/2010/08/pizza-rolls-14-1.jpg",
      ingredients: [
        "🍕 1 lb Pizza dough",
        "🍅 1 cup Tomato sauce",
        "🧀 1.5 cups Mozzarella cheese, shredded",
        "🌶 1/2 cup Pepperoni, sliced",
        "🌿 1 tsp Dried oregano",
        "🌿 1 tsp Dried basil",
        "🧈 2 tbsp Olive oil",
        "🌶 1/4 tsp Red pepper flakes (optional)"
      ],
      process: [
        "Preheat oven to 200°C (400°F)",
        "Roll out pizza dough into a rectangle about 1/4-inch thick",
        "Spread tomato sauce evenly over the dough, leaving a 1-inch border",
        "Sprinkle shredded cheese over the sauce",
        "Add toppings like pepperoni, mushrooms, or bell peppers",
        "Sprinkle with dried herbs like oregano and basil",
        "Roll the dough tightly from the long side, sealing the edge with water",
        "Cut into 1-inch thick slices",
        "Place rolls on a baking sheet lined with parchment paper",
        "Bake for 15-20 minutes until golden and bubbly",
        "Serve hot with marinara sauce for dipping"
      ],
      youtubeLink: "https://youtu.be/Dk7FHA1-AcY?si=kTh-qYG23ZM20suT",
      rating: 4
    },
    { 
      name: "Chicken Nuggets", 
      type: "Snack",
      image: "https://pyramideats.com/cdn/shop/files/chickennuggets.jpg?v=1685619081",
      ingredients: [
        "🍗 1 lb Chicken breast, cut into 1-inch cubes",
        "🌰 1 cup Breadcrumbs",
        "🥚 2 large Eggs, beaten",
        "🛢 Oil for deep frying",
        "🧂 1 tsp Salt",
        "🌶 1 tsp Black pepper",
        "🌶 1 tsp Paprika",
        "🌾 1/2 cup All-purpose flour",
        "🌿 1 tsp Dried herbs (thyme, oregano)",
        "🧄 2 cloves Garlic, minced"
      ],
      process: [
        "Cut chicken breast into 1-inch cubes",
        "For seasoning: Mix salt, pepper, garlic powder, and paprika",
        "Toss chicken pieces with seasoning until evenly coated",
        "Prepare three shallow dishes: one with flour, one with beaten eggs, and one with breadcrumbs",
        "Dip each chicken piece first in flour, shaking off excess",
        "Then dip in beaten egg, letting excess drip off",
        "Finally, coat with breadcrumbs, pressing gently to adhere",
        "Place coated chicken pieces on a baking sheet lined with parchment paper",
        "Heat oil in a deep pan or wok to 180°C (360°F)",
        "Deep fry chicken nuggets in batches until golden brown and cooked through, about 3-4 minutes per batch",
        "Alternatively, bake in a preheated oven at 200°C (400°F) for 15-20 minutes until golden and crispy",
        "Drain on paper towels and serve hot with dipping sauce"
      ],
      youtubeLink: "https://youtu.be/GDhpyyXoOx0?si=lSG8Q74WARAoaP7h",
      rating: 4
    },
    { 
      name: "Veggie Burger", 
      type: "Snack",
      image: "https://www.realsimple.com/thmb/z3cQCYXTyDQS9ddsqqlTVE8fnpc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/real-simple-mushroom-black-bean-burgers-recipe-0c365277d4294e6db2daa3353d6ff605.jpg",
      ingredients: [
        "🍞 4 Burger buns",
        "🥬 4 Veggie patties",
        "🧀 4 slices Cheese",
        "🥬 4 leaves Lettuce",
        "🍅 1 large Tomato, sliced",
        "🧅 1 Red onion, sliced",
        "🥄 4 tbsp Mayonnaise or ketchup",
        "🌶 4 slices Pickles",
        "🌿 Fresh lettuce leaves",
        "🍅 Sliced tomatoes",
        "🧅 Sliced red onions"
      ],
      process: [
        "Cook veggie patty according to package instructions or homemade recipe",
        "Slice burger buns in half and toast lightly on the cut side",
        "Spread mayonnaise or sauce on both halves of the bun",
        "Place lettuce leaves on the bottom half of the bun",
        "Add the cooked veggie patty",
        "Top with a slice of cheese if desired",
        "Add sliced tomato and onion rings",
        "Place the top half of the bun",
        "Serve immediately with fries or a side salad"
      ],
      youtubeLink: "https://youtu.be/_q5GKCNZcHI?si=yDgDPDNNRTiIK00r",
      rating: 3
    },
    { 
      name: "Onion Pakora", 
      type: "Snack",
      image: "https://i.ytimg.com/vi/nOuE8PNPUjA/maxresdefault.jpg",
      ingredients: [
        "🧅 2 large Onions, thinly sliced",
        "🌰 1 cup Gram flour (besan)",
        "🌶 1 tsp Red chili powder",
        "🌾 1/2 tsp Turmeric powder",
        "🌿 1/2 tsp Carom seeds (ajwain)",
        "🧂 1 tsp Salt",
        "🛢 Oil for deep frying",
        "💧 1/2 cup Water",
        "🌶 1/4 tsp Baking soda",
        "🌿 2 tbsp Coriander leaves, chopped"
      ],
      process: [
        "Slice onions thinly and separate into rings",
        "In a bowl, mix gram flour with salt, red chili powder, turmeric powder, and carom seeds",
        "Add water gradually to make a thick batter, similar to pancake batter consistency",
        "Add sliced onions to the batter and mix well to coat evenly",
        "Heat oil in a deep pan or wok to 180°C (360°F)",
        "Drop spoonfuls of the onion mixture into the hot oil",
        "Fry in batches until golden brown and crispy, about 3-4 minutes per batch",
        "Remove with a slotted spoon and drain on paper towels",
        "Serve hot with tamarind chutney or ketchup"
      ],
      youtubeLink: "https://youtu.be/j7QInvhwrAE?si=84C1uoYjm8sGlyqs",
      rating: 4
    },
   
   
    { 
      name: "Bread Rolls", 
      type: "Snack",
      image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/06/potato-bread-roll-recipe.jpg",
      ingredients: [
        "🍞 12 slices Bread",
        "🥔 3 medium Potatoes, boiled and mashed",
        "🧀 1/2 cup Cheese, grated",
        "🌶 1 tsp Red chili powder",
        "🌿 1/2 tsp Chaat masala",
        "🧂 1/2 tsp Salt",
        "🛢 Oil for deep frying",
        "🌿 2 tbsp Coriander leaves, chopped",
        "🧄 1 tsp Ginger-garlic paste",
        "🧅 1 small Onion, finely chopped"
      ],
      process: [
        "Boil potatoes until tender, peel and mash finely",
        "Add grated cheese, spices, and salt to the mashed potatoes, mix well",
        "Trim the crusts from bread slices",
        "Dip each bread slice in water briefly and squeeze out excess water",
        "Flatten the moist bread slice and place a small amount of potato mixture in the center",
        "Shape the bread around the filling to form a smooth roll",
        "Heat oil in a deep pan or wok to 180°C (360°F)",
        "Deep fry bread rolls in batches until golden brown and crispy, about 3-4 minutes per batch",
        "Remove with a slotted spoon and drain on paper towels",
        "Serve hot with ketchup or chutney"
      ],
      youtubeLink: "https://youtu.be/rtwy1O86FCo?si=24AV5NwY4gohFn3y",
      rating: 4
    },

    // ===== DESSERTS =====
{ 
      name: "Gulab Jamun", 
      type: "Desserts",
      image: "https://cdn.igp.com/f_auto,q_auto,t_pnopt19prodlp/products/p-luscious-gulab-jamun-400-gm--286452-m.jpg",
      ingredients: [
        "🧀 200g Khoya (milk solids), crumbled",
        "🥛 1/4 cup Milk powder",
        "🛢 Oil for deep frying",
        "🍬 2 cups Sugar",
        "💧 2 cups Water",
        "🌿 4-5 Green cardamom pods",
        "🌿 A few saffron strands",
        "🌹 1 tsp Rose water or kewra water",
        "🌰 2 tbsp All-purpose flour",
        "🌿 1/4 tsp Cardamom powder",
        "🌰 1 tbsp Nuts (pistachios, almonds), chopped for garnish"
      ],
      process: [
        "For sugar syrup: In a pan, combine sugar and water in a 1:1 ratio",
        "Add cardamom pods and a few saffron strands",
        "Bring to a boil, then simmer for 5-7 minutes until slightly thickened",
        "Add rose water or kewra water for flavor, set aside",
        "For dough: Crumble khoya (milk solids) in a bowl",
        "Add milk powder and a little milk to form a soft dough",
        "Knead gently for 5-7 minutes until smooth",
        "Divide the dough into small portions and shape into smooth balls without cracks",
        "Heat oil or ghee in a deep pan over medium-low heat",
        "Deep fry the balls in batches until golden brown, turning occasionally",
        "The oil should not be too hot or the jamuns will remain uncooked inside",
        "Remove fried jamuns and immediately add to the warm sugar syrup",
        "Let soak for at least 30 minutes (or up to 2 hours) for best results",
        "Serve warm or at room temperature, garnished with nuts if desired"
      ],
      youtubeLink: "https://youtu.be/NbJpLBPpro0?si=f5jRYMo6Z5XiHtj4",
      rating: 4.8
    },
    { 
      name: "Rasgulla", 
      type: "Desserts",
      image: "https://media.istockphoto.com/id/495022082/photo/indian-sweet-rasgulla-is-a-syrupy-dessert-indian-cottage-cheese.jpg?s=612x612&w=0&k=20&c=aiYrqWEJSFnRrhUc0mY53CcJ9KlhkWLEKtnW6ayqOGo=",
      ingredients: [
        "🧀 1 liter Full-fat milk",
        "🍋 2 tbsp Lemon juice or vinegar",
        "🍬 4 cups Sugar",
        "💧 8 cups Water",
        "🌿 4-5 Green cardamom pods",
        "🌿 A few saffron strands (optional)",
        "🌰 1 tbsp Nuts (pistachios, almonds), chopped for garnish"
      ],
      process: [
        "For chhena: Bring milk to a boil, then add lemon juice or vinegar to curdle",
        "Once the milk has completely curdled, strain through a muslin cloth",
        "Rinse the chhena under running water to remove the sour taste",
        "Hang the muslin cloth for 30 minutes to drain excess water",
        "Knead the chhena with the heel of your palm for 10-15 minutes until smooth",
        "Divide the dough into small portions and shape into smooth balls",
        "For sugar syrup: In a wide pan, combine sugar and water in a 1:4 ratio",
        "Add cardamom pods and bring to a boil",
        "Gently drop the chhena balls into the boiling syrup",
        "Cover and cook for 15-20 minutes on medium heat",
        "The balls will double in size",
        "Remove from heat and let cool completely",
        "Refrigerate for at least 2 hours before serving chilled"
      ],
      youtubeLink: "https://youtu.be/WYfbBLMMUJY?si=MhMfDBDsa2HkegnT",
      rating: 4.8
    },
    { 
      name: "Jalebi", 
      type: "Desserts",
      image: "https://pbs.twimg.com/media/El5Q_FVVMAEz36Z.jpg:large",
      ingredients: [
        "🌾 1 cup All-purpose flour (maida)",
        "🌾 1/4 cup Gram flour (besan)",
        "🥛 1/4 cup Yogurt",
        "🍬 1.5 cups Sugar",
        "💧 1.5 cups Water",
        "🧈 Ghee or oil for deep frying",
        "🌿 A few saffron strands",
        "🌿 4-5 Green cardamom pods",
        "🍋 1 tsp Lemon juice",
        "🌶 A pinch of Orange food color (optional)",
        "💧 1/2 cup Water for batter"
      ],
      process: [
        "For batter: Mix all-purpose flour, gram flour, and yogurt in a bowl",
        "Add enough water to make a thick batter of pouring consistency",
        "Cover and let ferment for 12-24 hours in a warm place",
        "For sugar syrup: In a pan, combine sugar and water in a 1:1 ratio",
        "Add saffron strands and cardamom powder",
        "Bring to a boil, then simmer for 5-7 minutes until slightly thickened",
        "Add lemon juice to prevent crystallization, keep warm",
        "Heat ghee or oil in a wide pan over medium heat",
        "Fill a piping bag or squeeze bottle with the fermented batter",
        "Pipe spiral or pretzel shapes into the hot oil",
        "Fry until golden and crispy on both sides",
        "Remove jalebis and immediately add to the warm sugar syrup",
        "Let soak for 2-3 minutes, then remove",
        "Serve warm"
      ],
      youtubeLink: "https://youtu.be/pdFm9Rnz4H8?si=H0s-6tqP7dGlwZ1M",
      rating: 4
    },
    { 
      name: "Kheer", 
      type: "Desserts",
      image: "https://i0.wp.com/aartimadan.com/wp-content/uploads/2019/07/rice-kheer-recipe-images-3.jpg?resize=750%2C421&ssl=1",
      ingredients: [
        "🍚 1/4 cup Basmati rice",
        "🥛 1 liter Full-fat milk",
        "🍬 1/2 cup Sugar",
        "🌰 1/4 cup Mixed nuts (almonds, pistachios, cashews), chopped",
        "🌿 4-5 Green cardamom pods, crushed",
        "🌿 A few saffron strands (optional)",
        "🧈 1 tbsp Ghee (optional)",
        "🌿 1 tbsp Rose water (optional)"
      ],
      process: [
        "Wash and soak rice in water for 30 minutes, then drain",
        "In a heavy-bottomed pan, bring milk to a boil over medium heat",
        "Add drained rice and reduce heat to low",
        "Cook for 45-60 minutes, stirring occasionally to prevent sticking",
        "The rice should be completely soft and the milk thickened",
        "Add sugar and stir until completely dissolved",
        "Add crushed cardamom pods and mix well",
        "Add chopped nuts like almonds, pistachios, and cashews",
        "Cook for another 5-10 minutes until the kheer reaches desired consistency",
        "Serve warm or chilled, garnished with additional nuts"
      ],
      youtubeLink: "https://youtu.be/E5iQx_U9hrs?si=CkUOwSjWZDWEYuTp",
      rating: 4.2
    },
    { 
      name: "Barfi", 
      type: "Desserts",
      image: "https://media.istockphoto.com/id/507727527/photo/kaju-katli-13.jpg?s=612x612&w=0&k=20&c=Wuw0bwNYK2ZmTqbJfSGTN6tngQNv8ydDLQWQ8yWkm8Q=",
      ingredients: [
        "🥜 2 cups Cashews, powdered",
        "🍬 1 cup Sugar",
        "💧 1/2 cup Water",
        "🧈 1 tbsp Ghee",
        "🌿 1/4 tsp Cardamom powder",
        "🌿 A few silver leaves (varakh) for garnish (optional)",
        "🌰 1 tbsp Chopped pistachios for garnish"
      ],
      process: [
        "Grind cashews to a fine powder in a blender, be careful not to over-grind or they'll release oil",
        "In a non-stick pan, combine sugar and water in a 1:1 ratio",
        "Cook over medium heat until sugar dissolves and the syrup reaches one-string consistency",
        "To test one-string consistency, take a little syrup between your thumb and index finger, it should form a single thread",
        "Add ground cashews and cardamom powder to the sugar syrup",
        "Mix well and cook on low heat, stirring continuously",
        "The mixture will thicken and start to leave the sides of the pan",
        "Add 1 tablespoon of ghee and mix well",
        "Transfer the mixture to a greased plate or parchment paper",
        "While still warm, roll out with a rolling pin to 1/4-inch thickness",
        "Let cool slightly, then cut into diamond or square shapes",
        "Garnish with silver leaf (optional) and let cool completely",
        "Store in an airtight container"
      ],
      youtubeLink: "https://youtu.be/MNuSa__pCuA?si=BIDK7etpOmeAiG38",
      rating: 4
    },
    { 
      name: "Ladoo", 
      type: "Desserts",
      image: "https://media.istockphoto.com/id/1463562412/photo/traditional-ball-shaped-indian-mithai-besan-ke-laddu-ladoo-or-laddoo-made-from-bengal-gram.jpg?s=612x612&w=0&k=20&c=sYRSNKtQWFpKcmpbpy9ea7OnYdQS6l_HfTS_aAjYtMs=",
      ingredients: [
        "🌾 2 cups Gram flour (besan)",
        "🍬 1 cup Powdered sugar",
        "🧈 1/2 cup Ghee",
        "🌿 1/2 tsp Cardamom powder",
        "🌰 1/4 cup Chopped nuts (cashews, almonds)",
        "🌶 A pinch of Nutmeg powder (optional)"
      ],
      process: [
        "In a heavy-bottomed pan, melt ghee over medium-low heat",
        "Add gram flour (besan) and roast, stirring continuously",
        "Roast for 15-20 minutes until the besan turns golden brown and releases a nutty aroma",
        "Be careful not to burn the besan",
        "Remove from heat and let cool slightly",
        "Add powdered sugar and cardamom powder, mix well",
        "Add chopped nuts like cashews and almonds",
        "When the mixture is cool enough to handle, grease your hands with ghee",
        "Take small portions of the mixture and shape into round balls (ladoos)",
        "If the mixture is too dry, add a little more melted ghee",
        "Arrange ladoos on a plate and let cool completely",
        "Store in an airtight container"
      ],
      youtubeLink: "https://youtu.be/AjlEPBhB-ko?si=-jOlP9MdJDSxqHHj",
      rating: 4
    },
    { 
      name: "Halwa", 
      type: "Desserts",
      image: "https://media.istockphoto.com/id/1447442563/photo/homemade-carrot-pudding-gajar-halwa-indian-dessert.jpg?s=612x612&w=0&k=20&c=9O3ArX_Zp9nMA-7Ffpu6zxdoV9FRfcuajc1FlCyQuP8=",
      ingredients: [
        "🥕 1 kg Carrots, peeled and grated",
        "🥛 1 liter Full-fat milk",
        "🍬 1 cup Sugar",
        "🧈 1/4 cup Ghee",
        "🌰 1/4 cup Mixed nuts (almonds, pistachios, cashews), chopped",
        "🌿 1/2 tsp Cardamom powder",
        "🌿 A few saffron strands (optional)",
        "🌶 A pinch of Nutmeg powder (optional)"
      ],
      process: [
        "Wash, peel, and grate carrots",
        "In a heavy-bottomed pan, heat ghee over medium heat",
        "Add grated carrots and sauté for 5-7 minutes until they soften",
        "Add milk and bring to a boil",
        "Reduce heat and simmer, stirring occasionally, until the milk is absorbed",
        "This may take 30-40 minutes",
        "Add sugar and stir until completely dissolved",
        "Continue cooking until the mixture thickens and starts to leave the sides of the pan",
        "Add chopped nuts like almonds, pistachios, and cashews",
        "Add cardamom powder and mix well",
        "Cook for another 5 minutes",
        "Serve warm, garnished with additional nuts"
      ],
      youtubeLink: "https://youtu.be/dlCVj_w_SCo?si=OWmZunFbfHb79F_5",
      rating: 3
    },
    { 
      name: "Rasmalai", 
      type: "Desserts",
      image: "https://i0.wp.com/curryandvanilla.com/wp-content/uploads/2016/08/blog-photo-rasmalai-1-1.jpg?w=720&ssl=1",
      ingredients: [
        "🧀 1 liter Full-fat milk",
        "🍋 2 tbsp Lemon juice or vinegar",
        "🥛 4 cups Full-fat milk",
        "🍬 3/4 cup Sugar",
        "🌿 4-5 Green cardamom pods",
        "🌿 A few saffron strands",
        "🌰 1/4 cup Chopped nuts (pistachios, almonds)",
        "🧈 1 tbsp Ghee (optional)"
      ],
      process: [
        "For chhena: Bring milk to a boil, then add lemon juice or vinegar to curdle",
        "Once the milk has completely curdled, strain through a muslin cloth",
        "Rinse the chhena under running water to remove the sour taste",
        "Hang the muslin cloth for 30 minutes to drain excess water",
        "Knead the chhena with the heel of your palm for 10-15 minutes until smooth",
        "Divide the dough into small portions and shape into flattened patties",
        "For sugar syrup: In a wide pan, combine sugar and water in a 1:4 ratio",
        "Bring to a boil, then reduce heat",
        "Gently drop the chhena patties into the boiling syrup",
        "Cover and cook for 15-20 minutes on medium heat",
        "The patties will double in size",
        "Remove from heat and let cool slightly",
        "For malai (milk): In a separate pan, bring milk to a boil",
        "Add sugar, saffron, and cardamom powder",
        "Simmer until the milk reduces slightly",
        "Squeeze out excess syrup from the cooked patties and place them in the flavored milk",
        "Refrigerate for at least 2-3 hours",
        "Garnish with chopped nuts and serve chilled"
      ],
      youtubeLink: "https://youtu.be/p360n9LnCSI?si=bC62-WnyXodoyBZY",
      rating: 4.8
    },
    { 
      name: "Sandesh", 
      type: "Desserts",
      image: "https://indiacuisine.net/cdn/shop/articles/maxresdefault_3.jpg?v=1695044834&width=1100",
      ingredients: [
        "🧀 500g Chhena (fresh cottage cheese)",
        "🍬 1/2 cup Powdered sugar",
        "🌿 1/4 tsp Cardamom powder",
        "🌹 1 tsp Rose water (optional)",
        "🌰 1 tbsp Chopped pistachios for garnish",
        "🌿 A few saffron strands for garnish (optional)"
      ],
      process: [
        "For chhena: Bring milk to a boil, then add lemon juice or vinegar to curdle",
        "Once the milk has completely curdled, strain through a muslin cloth",
        "Rinse the chhena under running water to remove the sour taste",
        "Hang the muslin cloth for 30 minutes to drain excess water",
        "Mash the chhena with the heel of your palm until smooth and creamy",
        "In a non-stick pan, combine the chhena and sugar",
        "Cook over low heat, stirring continuously",
        "The mixture will thicken and start to leave the sides of the pan",
        "Add cardamom powder and rose water, mix well",
        "Remove from heat and let cool slightly",
        "When cool enough to handle, shape into small discs or balls",
        "Garnish with pistachios or saffron strands",
        "Let cool completely before serving"
      ],
      youtubeLink: "https://youtu.be/8f4D5CRCmUM?si=ZKeqzU6WIlX2UBit",
      rating: 4
    },
    { 
      name: "Peda", 
      type: "Desserts",
      image: "https://indiasweethouse.in/cdn/shop/files/DoodhPeda.jpg?v=1685444184",
      ingredients: [
        "🥛 1 can (400g) Sweetened condensed milk",
        "🧈 2 tbsp Ghee",
        "🍬 1/4 cup Powdered sugar",
        "🌿 1/4 tsp Cardamom powder",
        "🌰 2 tbsp Chopped nuts (pistachios, almonds)",
        "🌾 2 tbsp Milk powder (optional)",
        "🌶 A pinch of Saffron powder (optional)"
      ],
      process: [
        "In a non-stick pan, melt ghee over medium-low heat",
        "Add condensed milk and stir continuously",
        "Add milk powder and mix well",
        "Cook for 10-15 minutes, stirring continuously, until the mixture thickens",
        "Add sugar and cardamom powder, mix well",
        "Continue cooking until the mixture leaves the sides of the pan",
        "Remove from heat and let cool slightly",
        "When cool enough to handle, grease your hands with ghee",
        "Take small portions of the mixture and shape into small discs",
        "Garnish with chopped nuts like pistachios or almonds",
        "Let cool completely before serving",
        "Store in an airtight container"
      ],
      youtubeLink: "https://youtu.be/Naimrs8InnM?si=evpr_EtrUNCS0EOs",
      rating: 4
    },
    {
      name: "Chocolate Cake",
      type: "Desserts",
      image: "https://media.istockphoto.com/id/1370520449/photo/slice-of-chocolate-cake-with-glaze.jpg?s=612x612&w=0&k=20&c=KK-h7w4l0FNA0YMWvkr1X8UrAAB77z0f5tTByBYgReM=",
      ingredients: [
        "🍫 3/4 cup Cocoa powder",
        "🥚 2 large Eggs",
        "🥛 1 cup Milk",
        "🧈 1/2 cup Butter, softened",
        "🍬 1.5 cups Sugar",
        "🌾 1.5 cups All-purpose flour",
        "🥄 1 tsp Baking powder",
        "🥄 1/2 tsp Baking soda",
        "🧂 1/2 tsp Salt",
        "🍦 1 tsp Vanilla extract",
        "🥛 1/2 cup Hot water",
        "🍫 Chocolate frosting for topping",
        "🌰 Chocolate shavings for garnish"
      ],
      process: [
        "Preheat oven to 180°C (350°F) and grease a 9-inch round cake pan",
        "In a bowl, whisk together flour, cocoa powder, baking powder, baking soda, and salt",
        "In another bowl, beat butter and sugar until light and fluffy",
        "Add eggs one at a time, beating well after each addition",
        "Add vanilla extract and mix well",
        "Alternately add the dry ingredients and milk to the butter mixture, beginning and ending with dry ingredients",
        "Mix until just combined, do not overmix",
        "Pour the batter into the prepared pan and smooth the top",
        "Bake for 30-35 minutes until a toothpick inserted into the center comes out clean",
        "Let cool in the pan for 10 minutes, then turn out onto a wire rack to cool completely",
        "Frost with chocolate frosting if desired and serve"
      ],
      youtubeLink: "https://youtube.com/shorts/iSOUuwgQC0o?si=lyRdWINQALoMRhZV",
      rating: 5
    },
    {
      name: "Vanilla Cake",
      type: "Desserts",
      image: "https://kitchenfunwithmy3sons.com/wp-content/uploads/2024/03/vanilla-cake-feature.jpg",
      ingredients: [
        "🥚 2 large Eggs",
        "🥛 1 cup Milk",
        "🧈 1/2 cup Butter, softened",
        "🌾 1.5 cups All-purpose flour",
        "🍬 1.5 cups Sugar",
        "🍦 2 tsp Vanilla extract",
        "🥄 2 tsp Baking powder",
        "🧂 1/2 tsp Salt",
        "🥛 Vanilla frosting for topping",
        "🌿 Fresh berries for garnish (optional)"
      ],
      process: [
        "Preheat oven to 180°C (350°F) and grease a 9-inch round cake pan",
        "In a bowl, whisk together flour, baking powder, and salt",
        "In another bowl, beat butter and sugar until light and fluffy",
        "Add eggs one at a time, beating well after each addition",
        "Add vanilla extract and mix well",
        "Alternately add the dry ingredients and milk to the butter mixture, beginning and ending with dry ingredients",
        "Mix until just combined, do not overmix",
        "Pour the batter into the prepared pan and smooth the top",
        "Bake for 35-40 minutes until a toothpick inserted into the center comes out clean",
        "Let cool in the pan for 10 minutes, then turn out onto a wire rack to cool completely",
        "Frost with vanilla frosting if desired and serve"
      ],
      youtubeLink: "https://youtu.be/dH6HDolxCxE?si=XFLW1U5TXV1v9Ift",
      rating: 4
    },
    {
      name: "Pineapple Cake",
      type: "Desserts",
      image: "https://assets.winni.in/product/primary/2023/6/85584.jpeg?dpr=1&w=1000",
      ingredients: [
        "🥛 1 cup Milk",
        "🧈 1/2 cup Butter, softened",
        "🍬 1.5 cups Sugar",
        "🌾 1.5 cups All-purpose flour",
        "🍍 1 cup Pineapple pulp",
        "🍍 1/2 cup Pineapple pieces, diced",
        "🥄 2 tsp Baking powder",
        "🥄 1/2 tsp Baking soda",
        "🥚 2 large Eggs",
        "🍦 1 tsp Vanilla extract",
        "🧂 1/2 tsp Salt",
        "🥛 Cream cheese frosting for topping",
        "🍍 Pineapple slices for garnish"
      ],
      process: [
        "Preheat oven to 180°C (350°F) and grease a 9-inch round cake pan",
        "In a bowl, whisk together flour, baking powder, and baking soda",
        "In another bowl, beat butter, sugar, and eggs until light and fluffy",
        "Add pineapple pulp and mix well",
        "Alternately add the dry ingredients and milk to the butter mixture, beginning and ending with dry ingredients",
        "Fold in pineapple pieces",
        "Pour the batter into the prepared pan and smooth the top",
        "Bake for 30-35 minutes until a toothpick inserted into the center comes out clean",
        "Let cool in the pan for 10 minutes, then turn out onto a wire rack to cool completely",
        "Frost with cream cheese frosting and decorate with pineapple slices, serve"
      ],
      youtubeLink: "https://youtu.be/QnI4RBXlLZk?si=LkR9rGb0CSK37MzN",
      rating: 3
    },
    {
      name: "Strawberry Cake",
      type: "Desserts",
      image: "https://images.pexels.com/photos/6990073/pexels-photo-6990073.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      ingredients: [
        "🌾 1.5 cups All-purpose flour",
        "🥄 2 tsp Baking powder",
        "🥛 1 cup Milk",
        "🥚 2 large Eggs",
        "🧈 1/2 cup Butter, softened",
        "🍬 1.5 cups Sugar",
        "🍓 1 cup Strawberry puree",
        "🍓 1 cup Fresh strawberries, diced",
        "🍦 1 tsp Vanilla extract",
        "🧂 1/2 tsp Salt",
        "🥛 Cream cheese frosting for topping",
        "🍓 Fresh strawberries for garnish"
      ],
      process: [
        "Preheat oven to 180°C (350°F) and grease a 9-inch round cake pan",
        "In a bowl, whisk together flour and baking powder",
        "In another bowl, beat butter, sugar, and eggs until light and fluffy",
        "Add milk and strawberry puree, mix well",
        "Combine with the dry mixture and mix until just combined",
        "Fold in diced fresh strawberries",
        "Pour the batter into the prepared pan and smooth the top",
        "Bake for 30-35 minutes until a toothpick inserted into the center comes out clean",
        "Let cool in the pan for 10 minutes, then turn out onto a wire rack to cool completely",
        "Frost with cream cheese frosting and decorate with fresh strawberries, serve"
      ],
      youtubeLink: "https://youtu.be/fmD5GnrtOjc?si=6UZHAXa5tjl31c6q",
      rating: 4
    },
    {
      name: "Mango Cake",
      type: "Desserts",
      image: "https://media.istockphoto.com/id/1324401588/photo/no-bake-mango-cheesecake-healthy-dessert-vegetarian-food-raw-food-raw-dessert-piece-of-cake.jpg?s=612x612&w=0&k=20&c=PtPFLHtgWfSuH_8akFZlQQ5-J6B6Ase-X0PfSoPVep8=",
      ingredients: [
        "🌾 1.5 cups All-purpose flour",
        "🥄 2 tsp Baking powder",
        "🥛 1 cup Milk",
        "🧈 1/2 cup Butter, softened",
        "🍬 1.5 cups Sugar",
        "🥭 1 cup Mango pulp",
        "🥭 1/2 cup Mango slices",
        "🥚 2 large Eggs",
        "🍦 1 tsp Vanilla extract",
        "🧂 1/2 tsp Salt",
        "🥛 Cream cheese frosting for topping",
        "🥭 Fresh mango slices for garnish"
      ],
      process: [
        "Preheat oven to 180°C (350°F) and grease a 9-inch round cake pan",
        "In a bowl, whisk together flour and baking powder",
        "In another bowl, beat butter and sugar until light and fluffy",
        "Add mango pulp and milk, mix well",
        "Combine with the dry mixture and mix until just combined",
        "Pour the batter into the prepared pan and smooth the top",
        "Bake for 30-35 minutes until a toothpick inserted into the center comes out clean",
        "Let cool in the pan for 10 minutes, then turn out onto a wire rack to cool completely",
        "Frost with cream cheese frosting and decorate with fresh mango slices, serve"
      ],
      youtubeLink: "https://youtu.be/T1NIeBRmY9s?si=hMVyfhpJmvia66ea",
      rating: 4
    },
    {
      name: "Red Velvet Cake",
      type: "Desserts",
      image: "https://thescranline.com/wp-content/uploads/2023/06/RED-VELVET-CAKE-23-S-01.jpg",
      ingredients: [
        "🌾 2.5 cups All-purpose flour",
        "🍫 2 tbsp Cocoa powder",
        "🥛 1 cup Buttermilk",
        "🥚 2 large Eggs",
        "🧈 1/2 cup Butter, softened",
        "🍬 1.5 cups Sugar",
        "❤ 2 tbsp Red food color",
        "🥄 1 tsp Baking soda",
        "🥄 1 tsp Baking powder",
        "🧂 1/2 tsp Salt",
        "🍦 1 tsp Vanilla extract",
        "🍋 1 tsp White vinegar",
        "🥛 Cream cheese frosting for topping"
      ],
      process: [
        "Preheat oven to 175°C (350°F) and grease two 9-inch round cake pans",
        "In a bowl, whisk together flour, cocoa powder, baking powder, baking soda, and salt",
        "In another bowl, beat butter and sugar until light and fluffy",
        "Add eggs one at a time, beating well after each addition",
        "Add vanilla extract, red food color, and mix well",
        "Alternately add the dry ingredients and buttermilk to the butter mixture, beginning and ending with dry ingredients",
        "Mix until just combined, do not overmix",
        "Divide the batter evenly between the prepared pans and smooth the tops",
        "Bake for 35-40 minutes until a toothpick inserted into the center comes out clean",
        "Let cool in the pans for 10 minutes, then turn out onto wire racks to cool completely",
        "Frost with cream cheese frosting and serve"
      ],
      youtubeLink: "https://youtu.be/cMPUB3DUssA?si=XU4V5oTLAGhHfWmU",
      rating: 4
    },
    {
      name: "Black Forest Cake",
      type: "Desserts",
      image: "https://www.sainsburysmagazine.co.uk/media/4577/download/black-forest-gateau-560.jpg?v=1",
      ingredients: [
        "🍫 2 Chocolate cake layers (8-inch)",
        "🍒 1 can (20 oz) Pitted cherries, drained",
        "🥛 2 cups Heavy cream",
        "🍬 1/4 cup Sugar",
        "🍫 1/2 cup Chocolate shavings",
        "🍋 2 tbsp Kirsch or cherry brandy (optional)",
        "🍒 Additional cherries for garnish"
      ],
      process: [
        "Bake chocolate cake layers according to your favorite recipe or use store-bought",
        "Let the cake layers cool completely",
        "In a bowl, whip heavy cream with sugar until stiff peaks form",
        "Drain canned cherries, reserving the syrup",
        "Place one cake layer on a serving plate",
        "Brush with some of the reserved cherry syrup",
        "Spread a layer of whipped cream over the cake",
        "Add a layer of cherries",
        "Repeat with the remaining cake layers",
        "Frost the top and sides of the cake with the remaining whipped cream",
        "Decorate with chocolate shavings and additional cherries",
        "Refrigerate for at least 2 hours before serving"
      ],
      youtubeLink: "https://youtu.be/nI0QWpuGTwg?si=FPbecGasRqjMP2dL",
      rating: 4.8
    },
    {
      name: "Chocolate Truffle Cake",
      type: "Desserts",
      image: "https://www.breadfactory.in/wp-content/uploads/2019/01/Chocolate-TrufFLe-Gateau.jpg",
      ingredients: [
        "🍫 8 oz Dark chocolate, chopped",
        "🥛 1 cup Heavy cream",
        "🥚 4 large Eggs",
        "🧈 1/2 cup Butter, softened",
        "🍬 1 cup Sugar",
        "🌾 1 cup All-purpose flour",
        "🍫 1/4 cup Cocoa powder",
        "🥄 1 tsp Baking powder",
        "🧂 1/4 tsp Salt",
        "🍦 1 tsp Vanilla extract",
        "🍫 Chocolate ganache for topping"
      ],
      process: [
        "Preheat oven to 180°C (350°F) and grease a 9-inch round cake pan",
        "For chocolate ganache: Heat cream in a saucepan until just boiling",
        "Pour over chopped dark chocolate and let sit for 5 minutes",
        "Stir until smooth and glossy, set aside to cool",
        "For cake: Melt butter and chocolate in a double boiler or microwave",
        "In a bowl, beat eggs and sugar until thick and pale",
        "Add the melted chocolate mixture and mix well",
        "Fold in flour and cocoa powder",
        "Pour the batter into the prepared pan and smooth the top",
        "Bake for 25-30 minutes until a toothpick inserted into the center comes out with moist crumbs",
        "Let cool in the pan for 10 minutes, then turn out onto a wire rack to cool completely",
        "Frost with the cooled chocolate ganache and serve"
      ],
      youtubeLink: "https://youtu.be/DyEt6noj5xE?si=xLyoXe_Lwl0QPEfE",
      rating: 4.8
    },
    { 
      name: "Vanilla Ice Cream", 
      type: "Desserts",
      image: "https://media.istockphoto.com/id/1326143969/photo/bowl-with-vanilla-ice-cream-balls.jpg?s=612x612&w=0&k=20&c=WxEriNEK7yW7F4AWImLQRrpco-R_bdDYEQoyhigu9fc=",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🍬 3/4 cup Sugar",
        "🌿 1 tbsp Vanilla extract",
        "🥚 4 large Egg yolks",
        "🌿 1 Vanilla bean, split lengthwise (optional)"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and vanilla extract, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "Pour the chilled mixture into an ice cream maker and churn according to manufacturer's instructions",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/NZft7w32oOk?si=mzgAFnRYY1QofsWr",
      rating: 4.8
    },
    { 
      name: "Chocolate Ice Cream", 
      type: "Desserts",
      image: "https://www.yummyfoodrecipes.com/resources/picture/org/Tasty-Chocolate-Ice-Cream.jpg",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🍫 1/4 cup Cocoa powder",
        "🍬 3/4 cup Sugar",
        "🌿 1 tbsp Vanilla extract",
        "🥚 4 large Egg yolks",
        "🍫 2 oz Dark chocolate, melted (optional)"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Remove from heat and add cocoa powder, whisking until smooth",
        "If using, add melted dark chocolate and mix well",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and vanilla extract, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "Pour the chilled mixture into an ice cream maker and churn according to manufacturer's instructions",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/0RbrZ2PTeTc?si=zJLnfTAbLI_zvXul",
      rating: 4.5
    },
    { 
      name: "Strawberry Ice Cream", 
      type: "Desserts",
      image: "https://static.vecteezy.com/system/resources/previews/056/900/633/large_2x/delicious-strawberry-ice-cream-served-in-a-clear-bowl-surrounded-by-fresh-strawberries-on-a-pink-background-photo.jpeg",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🍓 2 cups Fresh strawberries, hulled",
        "🍬 3/4 cup Sugar",
        "🌿 1 tbsp Vanilla extract",
        "🥚 4 large Egg yolks",
        "🍋 1 tbsp Lemon juice"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and vanilla extract, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "While the base is chilling, wash and hull strawberries, then puree in a blender with lemon juice",
        "Pour the chilled mixture into an ice cream maker and begin churning according to manufacturer's instructions",
        "During the last 5 minutes of churning, add the strawberry puree",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/KoWwoj35s38?si=8y_NVF_hJTM-ylo-",
      rating: 4
    },
    { 
      name: "Mango Ice Cream", 
      type: "Desserts",
      image: "https://i0.wp.com/s.lightorangebean.com/media/20240914141651/Easy-Mango-Coconut-Ice-Cream_done.png?resize=480%2C270&quality=80&ssl=1",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🥭 1.5 cups Mango puree",
        "🍬 3/4 cup Sugar",
        "🌿 1/2 tsp Cardamom powder",
        "🥚 4 large Egg yolks",
        "🥭 1 ripe Mango, diced for garnish"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and cardamom powder, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "While the base is chilling, prepare mango puree by blending ripe mangoes until smooth",
        "Pour the chilled mixture into an ice cream maker and begin churning according to manufacturer's instructions",
        "During the last 5 minutes of churning, add the mango puree",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones, garnished with chopped mango"
      ],
      youtubeLink: "https://youtu.be/7a7hzEnZUeQ?si=eNkYlLiLjECj6Vi-",
      rating: 4
    },
    { 
      name: "Pistachio Ice Cream", 
      type: "Desserts",
      image: "https://media.istockphoto.com/id/952495340/photo/homemade-green-pistachio-ice-cream.jpg?s=612x612&w=0&k=20&c=s4A4qLElM9iDpix_B5V9lmLG6ANOdS8lzvDiXamPelY=",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🌰 1/2 cup Pistachio paste",
        "🍬 3/4 cup Sugar",
        "🌿 1/2 tsp Almond extract",
        "🥚 4 large Egg yolks",
        "🌰 2 tbsp Chopped pistachios for garnish"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream, pistachio paste, and almond extract, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "Pour the chilled mixture into an ice cream maker and churn according to manufacturer's instructions",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones, garnished with chopped pistachios"
      ],
      youtubeLink: "https://youtu.be/RaTe_4FAWHE?si=rMgF3N0yeVjdVmUe",
      rating: 3
    },
    { 
      name: "Mint Chocolate Chip Ice Cream", 
      type: "Desserts",
      image: "https://www.whitakerschocolates.com/cdn/shop/articles/Who-Invented-Mint-Chocolate-Chip-Ice-Cream1.jpg?v=1715958834",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🌿 1 tsp Mint extract",
        "🍫 1/2 cup Chocolate chips",
        "🍬 3/4 cup Sugar",
        "🥚 4 large Egg yolks",
        "🌶 A few drops of Green food color (optional)"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and mint extract, mix well",
        "If using, add a few drops of green food color and mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "Pour the chilled mixture into an ice cream maker and begin churning according to manufacturer's instructions",
        "During the last 5 minutes of churning, add chocolate chips",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/MJ7_2nym9lY?si=hcCKfz7Y7tOrNp3f",
      rating: 4
    },
    { 
      name: "Cookies and Cream Ice Cream", 
      type: "Desserts",
      image: "https://richanddelish.com/wp-content/uploads/2022/05/cookies-and-cream-ice-cream-688x1024.jpg",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🍪 1 cup Chocolate cookies, crushed",
        "🍬 3/4 cup Sugar",
        "🌿 1 tbsp Vanilla extract",
        "🥚 4 large Egg yolks"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and vanilla extract, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "While the base is chilling, crush chocolate cookies into small pieces",
        "Pour the chilled mixture into an ice cream maker and begin churning according to manufacturer's instructions",
        "During the last 5 minutes of churning, add the crushed cookies",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/C6Z1z3shZRk?si=TTVKNV_jmxZ93Akv",
      rating: 4
    },
    { 
      name: "Butter Pecan Ice Cream", 
      type: "Desserts",
      image: "https://www.simplyrecipes.com/thmb/7n24DH-_DJs7khvFxY4Pb1Lsgjg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Butter-Pecan-Ice-Cream-LEAD-5-a0fd1edc9c7f47f1b340699ad4cb0365.jpg",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🌰 1 cup Pecans, toasted and chopped",
        "🧈 2 tbsp Butter",
        "🍬 3/4 cup Sugar",
        "🌿 1 tbsp Vanilla extract",
        "🥚 4 large Egg yolks"
      ],
      process: [
        "Toast pecans in a dry pan over medium heat for 5-7 minutes until fragrant",
        "Add butter and continue to toast for another 2-3 minutes until lightly browned",
        "Let cool completely, then chop roughly",
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and vanilla extract, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "Pour the chilled mixture into an ice cream maker and begin churning according to manufacturer's instructions",
        "During the last 5 minutes of churning, add the toasted pecans",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/efhmSy84Zwg?si=rZ6jdSOd-dLTX5go",
      rating: 4
    },
    { 
      name: "Rocky Road Ice Cream", 
      type: "Desserts",
      image: "https://www.browneyedbaker.com/wp-content/uploads/2021/05/rocky-road-ice-cream-13-square.jpg",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "🍫 1 cup Chocolate chunks",
        "🌰 1/2 cup Marshmallows",
        "🌰 1/2 cup Almonds, chopped",
        "🍬 3/4 cup Sugar",
        "🌿 1 tbsp Vanilla extract",
        "🥚 4 large Egg yolks"
      ],
      process: [
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream and vanilla extract, mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "While the base is chilling, roughly chop chocolate chunks and almonds",
        "Pour the chilled mixture into an ice cream maker and begin churning according to manufacturer's instructions",
        "During the last 5 minutes of churning, add chocolate chunks, marshmallows, and almonds",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/fUU1vteP48E?si=m6peHB3bRMmoIxtZ",
      rating: 4
    },
    { 
      name: "Coffee Ice Cream", 
      type: "Desserts",
      image: "https://media.istockphoto.com/id/976634392/photo/homemade-coffee-ice-cream.jpg?s=612x612&w=0&k=20&c=YrGwIJwy1ocnlRB6dJvr3xpV7tHdrXU8Uv_588jSqB4=",
      ingredients: [
        "🥛 2 cups Heavy cream",
        "🥛 1 cup Whole milk",
        "☕ 1/2 cup Strong brewed coffee, cooled",
        "🍬 3/4 cup Sugar",
        "🌿 1 tbsp Vanilla extract",
        "🥚 4 large Egg yolks",
        "🌶 1/4 tsp Cinnamon powder (optional)"
      ],
      process: [
        "Brew strong coffee and let cool completely",
        "In a saucepan, heat whole milk over medium heat until it just begins to simmer",
        "In a separate bowl, whisk egg yolks with sugar until pale and thick",
        "Slowly pour the hot milk into the egg yolk mixture, whisking constantly",
        "Return the mixture to the saucepan and cook over low heat, stirring constantly",
        "Cook until the mixture thickens enough to coat the back of a spoon",
        "Do not let it boil or the eggs will scramble",
        "Strain the mixture through a fine-mesh sieve into a clean bowl",
        "Add heavy cream, cooled coffee, and vanilla extract, mix well",
        "If using, add cinnamon powder and mix well",
        "Cover and refrigerate for at least 4 hours or overnight until completely chilled",
        "Pour the chilled mixture into an ice cream maker and churn according to manufacturer's instructions",
        "Transfer to a freezer-safe container and freeze for 2-3 hours until firm",
        "Serve scooped into bowls or cones"
      ],
      youtubeLink: "https://youtu.be/7B3vE9V79Q0?si=vU6ulxJ1jetEifp7",
      rating: 4
    },
{
  name: "Pani Puri",
  type: "Snack",
  image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Pani_Puri.webp?updatedAt=1727162047386",
  ingredients: ["🥔 Potato", "🫘 Chickpeas", "🌶 Spices", "🥣 Puri", "💧 Tamarind water"],
  process: ["Prepare filling with potato and chickpeas.", "Fill puris and pour tamarind water.", "Serve immediately."],
  youtubeLink: "https://youtu.be/5ZGtRcGcj2Y?si=qbfOCNWu7OXesY0U",
  rating: 5
},

  {
    name: "Veg Spring Rolls",
    type: "Snack",
    image: "https://i0.wp.com/s.lightorangebean.com/media/20240914144947/Thai-Veggie-Spring-Rolls_done.png?resize=480%2C270&quality=80&ssl=1",
    ingredients: ["🥬 Cabbage", "🥕 Carrot", "🌶 Capsicum", "🥣 Spring roll wrappers", "🛢 Oil"],
    process: ["Shred vegetables and stir-fry.", "Fill wrappers with veggies.", "Deep fry until crispy."],
  youtubeLink: "https://youtu.be/wNB05Zc4TqA?si=4iEUAfW-eV9YsEEc",
      rating: 4.2
  },
  {
    name: "Cheese Balls",
    type: "Snack",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhnlkUQh8DehgpgQc-pUyS7Y0sOWf1mnlWjOJM9UijrkSMspRw7iNDsr-xTU4enFRJdwQCMcZB8FtZnQhGNl73NTOrZbXzUuhwkUDOdesUVNOM3kKHo_p5znoN7tJl8B7x_UuEBr0fFKEFY/s1600/chicken_cheese_balls.jpg",
    ingredients: ["🧀 Cheese", "🌰 Bread crumbs", "🥚 Egg", "🛢 Oil", "🌶 Spices"],
    process: ["Mix cheese with spices.", "Form balls and coat with egg & breadcrumbs.", "Deep fry until golden."],
  youtubeLink: "https://youtu.be/gZKmwuJ4FF0?si=ZjIYAg73Iq5lzxV_",
      rating: 3
  },
  {
    name: "Corn Pakora",
    type: "Snack",
    image: "https://beyondflourblog.com/wp-content/uploads/2022/09/corn-pakora-6.jpg",
    ingredients: ["🌽 Corn kernels", "🌰 Gram flour", "🌶 Spices", "🛢 Oil"],
    process: ["Mix corn with gram flour & spices.", "Drop spoonfuls into hot oil.", "Fry until golden and crisp."],
  youtubeLink: "https://youtu.be/0FxGJvJ8N4I?si=QceQI9wrMN5t4ssd",
      rating: 3
  },
    { 
      name: "Samosa", 
      type: "Snack",
      image: "https://png.pngtree.com/background/20250524/original/pngtree-crispy-samosas-with-a-vibrant-dipping-sauce-and-fresh-picture-image_16377296.jpg",
      ingredients: ["🥔 3 Potatoes", "🫛 1/2 cup Peas", "🌾 2 cups Flour", "🌶 1 tsp Cumin seeds", "🧅 1 Onion", "🌿 Spices (turmeric, coriander, garam masala)", "🛢 Oil for frying", "🧂 Salt to taste"],
      process: [
        "For dough: Mix flour, salt, and 2 tablespoons oil in a bowl",
        "Add water gradually and knead to form a stiff dough",
        "Cover and let rest for 30 minutes",
        "For filling: Boil potatoes until tender, peel and mash",
        "Heat oil in a pan, add cumin seeds and let them splutter",
        "Add finely chopped onions and sauté until golden brown",
        "Add ginger-garlic paste and green chilies, cook for 2 minutes",
        "Add boiled peas and mashed potatoes, mix well",
        "Add garam masala, amchur (dry mango powder), and salt, mix well",
        "Divide dough into small balls and roll each into an oval shape",
        "Cut the oval in half to form two semi-circles",
        "Form a cone with each semi-circle, sealing the edge with water",
        "Fill the cone with potato mixture and seal the open edge",
        "Heat oil in a deep pan or wok to 180°C (360°F)",
        "Deep fry samosas in batches until golden brown and crispy",
        "Drain on paper towels and serve hot with tamarind chutney"
      ],
      youtubeLink: "https://youtu.be/cyBOk-clhnQ?si=BDuUU5P9LgQq_vgT",
      rating: 4.7
    },
    
     // ===== STARTER =====
    { 
      name: "Caesar Salad", 
      type: "Starter",
      image: "https://wbldc.in/wp-content/uploads/2021/05/chicken-caesar-salad.jpg",
      ingredients: [
        "🥬 2 heads Romaine lettuce, washed and torn",
        "🧀 1/2 cup Parmesan cheese, grated",
        "🥖 4 slices Bread, cut into cubes",
        "🥚 2 Egg yolks",
        "🥄 1/4 cup Caesar dressing",
        "🧄 2 cloves Garlic, minced",
        "🍋 2 tbsp Lemon juice",
        "🥄 1 tsp Dijon mustard",
        "🦐 4 Anchovy fillets (optional)",
        "🛢 3 tbsp Olive oil",
        "🧂 1/2 tsp Salt",
        "🌶 1/4 tsp Black pepper",
        "🌿 2 tbsp Fresh parsley, chopped"
      ],
      process: [
        "Wash and dry romaine lettuce leaves thoroughly, then tear into bite-sized pieces",
        "For croutons: Cut bread into cubes, toss with olive oil, garlic powder, and salt",
        "Bake croutons in a preheated oven at 180°C for 10-15 minutes until golden and crispy",
        "For Caesar dressing: In a bowl, whisk together egg yolk, lemon juice, Dijon mustard, and anchovy paste",
        "Slowly drizzle in olive oil while whisking continuously to emulsify",
        "Add minced garlic, Worcestershire sauce, and grated Parmesan cheese, mix well",
        "Season with salt and pepper to taste",
        "In a large salad bowl, combine lettuce leaves with Caesar dressing",
        "Toss well to coat all leaves evenly",
        "Add croutons and additional Parmesan cheese",
        "Top with a boiled egg slice and serve immediately"
      ],
      youtubeLink: "https://youtu.be/iA7vjDuL1FY?si=Jcf4dxFp2gu4_tN0",
      rating: 3
    },
    { 
      name: "Garlic Bread", 
      type: "Starter",
      image: "https://static01.nyt.com/images/2018/12/11/dining/as-garlic-bread/as-garlic-bread-jumbo.jpg",
      ingredients: [
        "🍞 1 French baguette",
        "🧄 6 cloves Garlic, minced",
        "🧈 1/2 cup Butter, softened",
        "🌿 2 tbsp Fresh parsley, chopped",
        "🧂 1/2 tsp Salt",
        "🌶 1/4 tsp Red pepper flakes (optional)",
        "🍋 1 tbsp Lemon juice (optional)",
        "🧀 1/4 cup Parmesan cheese, grated (optional)"
      ],
      process: [
        "Preheat oven to 180°C (350°F)",
        "Slice bread loaf in half lengthwise, then cut each half into 2-inch wide pieces",
        "In a small bowl, mix softened butter with minced garlic, chopped parsley, and salt",
        "Spread garlic butter generously on cut sides of bread",
        "Arrange bread pieces on a baking sheet, butter side up",
        "Bake for 10-12 minutes until golden and crispy",
        "For extra crispiness, broil for the last 1-2 minutes, watching carefully to prevent burning",
        "Serve hot as an appetizer or with pasta dishes"
      ],
      youtubeLink: "https://youtu.be/ZxZO9wdOHPU?si=72LlZcgcbFcEcm2m",
      rating: 4.9
    },
    { 
      name: "Chicken Wings", 
      type: "Starter",
      image: "https://www.thecookierookie.com/wp-content/uploads/2024/02/bbq-chicken-wings-recipe-featured-image.jpg",
      ingredients: [
        "🍗 2 lbs Chicken wings",
        "🌶 1/2 cup Chili sauce",
        "🧄 4 cloves Garlic, minced",
        "🛢 Oil for frying",
        "🧂 1 tsp Salt",
        "🌶 1 tsp Black pepper",
        "🌶 1 tsp Paprika",
        "🍯 2 tbsp Honey",
        "🥄 1 tbsp Soy sauce",
        "🌿 1 tbsp Sesame seeds",
        "🧅 2 Green onions, thinly sliced",
        "🌿 2 tbsp Coriander leaves, chopped"
      ],
      process: [
        "Separate chicken wings into flats and drumettes, discard wing tips",
        "Pat wings dry with paper towels",
        "For seasoning: Mix salt, pepper, garlic powder, and paprika",
        "Toss wings with seasoning until evenly coated",
        "Arrange wings on a baking sheet lined with parchment paper",
        "Bake in a preheated oven at 200°C (400°F) for 45-50 minutes, turning halfway through",
        "Alternatively, deep fry wings in oil at 180°C (350°F) for 10-12 minutes until golden and crispy",
        "For sauce: In a bowl, mix chili sauce, honey, garlic, and soy sauce",
        "Toss cooked wings with sauce until evenly coated",
        "Garnish with sesame seeds and chopped green onions",
        "Serve hot with dipping sauce"
      ],
      youtubeLink: "https://youtu.be/nbIwmixBIxk?si=e9s2j3F4emQBjoZB",
      rating: 4
    },
    { 
      name: "Bruschetta", 
      type: "Starter",
      image: "https://miarecipes.com/wp-content/uploads/2024/07/BURRATA-BRUSCHETTA.jpg",
      ingredients: [
        "🍞 1 French baguette, sliced diagonally",
        "🍅 4 ripe Tomatoes, diced",
        "🧄 3 cloves Garlic, minced",
        "🌿 1/4 cup Fresh basil, chopped",
        "🛢 3 tbsp Olive oil",
        "🧂 1/2 tsp Salt",
        "🌶 1/4 tsp Black pepper",
        "🍋 1 tbsp Balsamic vinegar (optional)",
        "🧀 1/2 cup Fresh mozzarella, diced (optional)"
      ],
      process: [
        "Slice baguette diagonally into 1/2-inch thick slices",
        "Brush bread slices with olive oil on both sides",
        "Toast bread in a preheated oven at 200°C (400°F) for 5-7 minutes until golden and crispy",
        "Alternatively, grill bread on a panini press or stovetop grill pan",
        "Rub toasted bread with a garlic clove for extra flavor",
        "Dice tomatoes into small cubes, removing seeds if desired",
        "In a bowl, combine diced tomatoes with minced garlic, chopped basil, olive oil, salt, and pepper",
        "Let the tomato mixture marinate for 15-20 minutes for flavors to meld",
        "Top each bread slice with a spoonful of tomato mixture",
        "Drizzle with additional olive oil and serve immediately"
      ],
      youtubeLink: "https://youtu.be/EKeWngZz4lE?si=G-pbfAM1sck5lTkS",
      rating: 4.9
    },
    { 
      name: "Stuffed Mushrooms", 
      type: "Starter",
      image: "https://i2.wp.com/www.downshiftology.com/wp-content/uploads/2023/10/Stuffed-Mushrooms-main.jpg",
      ingredients: [
        "🍄 20 large Button mushrooms",
        "🧀 1 cup Cream cheese, softened",
        "🧄 3 cloves Garlic, minced",
        "🌿 2 tbsp Fresh herbs (thyme, parsley), chopped",
        "🛢 2 tbsp Olive oil",
        "🧂 1/2 tsp Salt",
        "🌶 1/4 tsp Black pepper",
        "🌰 1/4 cup Breadcrumbs",
        "🧀 1/4 cup Parmesan cheese, grated",
        "🧅 1 small Onion, finely chopped"
      ],
      process: [
        "Clean mushrooms with a damp cloth, remove stems and set aside",
        "Chop mushroom stems finely",
        "Heat oil in a pan over medium heat",
        "Add chopped mushroom stems and sauté for 5-7 minutes until moisture evaporates",
        "Add minced garlic and cook for 1 minute until fragrant",
        "Remove from heat and mix with cream cheese, grated Parmesan, breadcrumbs, and herbs",
        "Season with salt and pepper to taste",
        "Fill mushroom caps with the cheese mixture, mounding slightly",
        "Arrange stuffed mushrooms on a baking sheet",
        "Bake in a preheated oven at 180°C (350°F) for 15-20 minutes until golden and bubbly",
        "Garnish with fresh herbs and serve hot"
      ],
      youtubeLink: "https://youtu.be/Y3anbFCWjb4?si=3kq0HhlgoF_Ibc3e",
      rating: 4.5
    },
    { 
      name: "Onion Rings", 
      type: "Starter",
      image: "https://icebergdriveinn.com/cdn/shop/articles/Fun-Facts-You-May-Not-Know-About-Onion-Rings.jpg?v=1625672221",
      ingredients: [
        "🧅 2 large Onions",
        "🌰 1 cup All-purpose flour",
        "🥚 2 large Eggs, beaten",
        "🍞 2 cups Breadcrumbs",
        "🛢 Oil for deep frying",
        "🧂 1 tsp Salt",
        "🌶 1 tsp Paprika",
        "🌶 1/2 tsp Black pepper",
        "💧 1/2 cup Cold water",
        "🌿 2 tbsp Fresh parsley, chopped (optional)"
      ],
      process: [
        "Slice onions into 1/2-inch thick rings and separate",
        "Soak onion rings in cold water for 10 minutes to reduce sharpness, then drain and pat dry",
        "Prepare three shallow dishes: one with flour, one with beaten eggs, and one with breadcrumbs",
        "Season flour with salt, pepper, and paprika",
        "Dip each onion ring first in flour, shaking off excess",
        "Then dip in beaten egg, letting excess drip off",
        "Finally, coat with breadcrumbs, pressing gently to adhere",
        "Place coated onion rings on a baking sheet lined with parchment paper",
        "Heat oil in a deep pan or wok to 180°C (360°F)",
        "Deep fry onion rings in batches until golden brown and crispy, about 2-3 minutes per batch",
        "Drain on paper towels and season with salt while still hot",
        "Serve immediately with dipping sauce"
      ],
      youtubeLink: "https://youtu.be/ptCP1QjRibM?si=2sEM-u_ZVOk0LxPu",
      rating: 4.9
    },
    { 
      name: "Calamari", 
      type: "Starter",
      image: "https://ianbenites.com/wp-content/uploads/2021/02/20210209_215723-1.jpg",
      ingredients: [
        "🦑 1 lb Squid, cleaned",
        "🌰 1 cup All-purpose flour",
        "🧄 3 cloves Garlic, minced",
        "🛢 Oil for deep frying",
        "🧂 1 tsp Salt",
        "🌶 1 tsp Paprika",
        "🌶 1/2 tsp Black pepper",
        "🍋 1 Lemon, cut into wedges",
        "🥄 1/2 cup Marinara sauce",
        "🌿 2 tbsp Fresh parsley, chopped"
      ],
      process: [
        "Clean squid by removing head, tentacles, and innards",
        "Remove the thin outer membrane and rinse thoroughly",
        "Slice squid body into 1/2-inch thick rings",
        "Pat squid rings dry with paper towels",
        "In a bowl, mix flour with salt, pepper, garlic powder, and paprika",
        "Lightly coat squid rings with the seasoned flour, shaking off excess",
        "Heat oil in a deep pan or wok to 180°C (360°F)",
        "Deep fry squid rings in batches for 1-2 minutes until golden and crispy",
        "Be careful not to overcook as squid can become tough",
        "Drain on paper towels and season with additional salt if needed",
        "Serve hot with lemon wedges and marinara sauce"
      ],
      youtubeLink: "https://youtu.be/vBUA8o00YYo?si=EqqljLnCUam83_0C",
      rating: 4.9
    },
    { 
      name: "Nachos", 
      type: "Starter",
      image: "https://www.tastyrewards.com/sites/default/files/2024-01/Ultimate%20Four%20Cheese%20Nachos.jpg",
      ingredients: [
        "🌽 1 bag Tortilla chips",
        "🧀 2 cups Cheddar cheese, shredded",
        "🥑 1 cup Guacamole",
        "🍅 1 cup Salsa",
        "🥛 1/2 cup Sour cream",
        "🌶 1/2 cup Jalapeños, sliced",
        "🧅 1/2 cup Black beans, cooked",
        "🍅 1/2 cup Diced tomatoes",
        "🌿 1/4 cup Fresh cilantro, chopped",
        "🧅 1/4 cup Red onion, diced",
        "🌶 1/4 cup Pickled jalapeños (optional)"
      ],
      process: [
        "Preheat oven to 180°C (350°F)",
        "Arrange tortilla chips in a single layer on a baking sheet",
        "Sprinkle shredded cheese evenly over the chips",
        "Bake for 5-7 minutes until cheese is melted and bubbly",
        "While nachos are baking, prepare toppings",
        "For guacamole: Mash avocados with lime juice, salt, and minced garlic",
        "For salsa: Mix diced tomatoes, onions, cilantro, jalapeños, lime juice, and salt",
        "Remove nachos from oven and top with guacamole, salsa, and sour cream",
        "Add optional toppings like jalapeños, olives, or cooked ground meat",
        "Serve immediately while chips are still crispy"
      ],
      youtubeLink: "https://youtu.be/ZKVYlS4QnEY?si=3Se1EuKHZDVoONoj",
      rating: 4.9
    },
    { 
      name: "Chicken Satay", 
      type: "Starter",
      image: "https://static01.nyt.com/images/2025/02/13/multimedia/ND-Chicken-Satay-qbkg/ND-Chicken-Satay-qbkg-mediumSquareAt3X.jpg",
      ingredients: [
        "🍗 1.5 lbs Chicken breast, cut into thin strips",
        "🥜 1/2 cup Peanut butter",
        "🧄 4 cloves Garlic, minced",
        "🌿 2 tbsp Fresh coriander, chopped",
        "🛢 3 tbsp Oil",
        "🥄 3 tbsp Soy sauce",
        "🍋 2 tbsp Lime juice",
        "🍯 2 tbsp Brown sugar",
        "🌶 1 tbsp Red chili paste",
        "🥢 10-12 Bamboo skewers, soaked in water",
        "🥒 1 Cucumber, sliced",
        "🧅 1 Red onion, thinly sliced",
        "🌿 2 tbsp Mint leaves, chopped"
      ],
      process: [
        "Cut chicken into thin strips about 1-inch wide and 3-inches long",
        "For marinade: Mix soy sauce, lime juice, brown sugar, garlic, and coriander",
        "Marinate chicken strips for at least 2 hours (or overnight for best results)",
        "Thread chicken strips onto bamboo skewers that have been soaked in water for 30 minutes",
        "For peanut sauce: In a pan, heat oil and sauté garlic until fragrant",
        "Add peanut butter, coconut milk, soy sauce, lime juice, and brown sugar",
        "Cook until smooth and slightly thickened, add water if needed to adjust consistency",
        "Grill chicken skewers on a preheated grill or grill pan for 8-10 minutes, turning occasionally",
        "Alternatively, bake in a preheated oven at 200°C (400°F) for 15-20 minutes",
        "Baste with oil during cooking to prevent drying",
        "Serve hot with peanut sauce and cucumber salad"
      ],
      youtubeLink: "https://youtu.be/OP2NXqTTMr0?si=eukHY1s1YQM1x0E-",
      rating: 4.9
    },
   
    { 
      name: "Fish Curry", 
      type: "Non-Veg",
      image: "https://vismaifood.com/storage/app/uploads/public/daa/96d/7bc/thumb__700_0_0_0_auto.jpg",
      ingredients: ["🐟 500g Fish pieces", "🥥 1 cup Coconut milk", "🧅 2 Onions", "🍅 2 Tomatoes", "🌶 1 tbsp Curry powder", "🧄 4 Garlic cloves", "🌿 Curry leaves", "🛢 2 tbsp Oil"],
      process: [
        "Clean fish pieces and pat dry, cut into 2-inch pieces",
        "Marinate fish with turmeric powder, red chili powder, and salt for 15 minutes",
        "Heat oil in a pan over medium heat",
        "Add mustard seeds and let them splutter",
        "Add curry leaves and finely chopped onions, sauté until golden brown",
        "Add ginger-garlic paste and green chilies, cook for 2 minutes",
        "Add finely chopped tomatoes and cook until soft and oil begins to separate",
        "Add red chili powder, turmeric powder, coriander powder, and salt, mix well",
        "Add 1/2 cup water and bring to a boil",
        "Reduce heat and add coconut milk, mix well",
        "Gently add marinated fish pieces and simmer for 5-7 minutes until fish is cooked through",
        "Add tamarind paste (optional) for tanginess and garam masala, mix gently",
        "Garnish with fresh coriander leaves and serve hot with steamed rice"
      ],
      youtubeLink: "https://youtu.be/qfgL2hU6_3E?si=9uH-w1240Nkgp5HA",
      rating: 4.4
    },
    { 
      name: "French Fries", 
      type: "Snack",
      image: "https://static.vecteezy.com/system/resources/thumbnails/034/904/621/small_2x/savory-french-fries-cuisine-freshly-prepared-to-perfection-generative-ai-photo.jpg",
      ingredients: ["🥔 4 large Potatoes", "🛢 Oil for frying", "🧂 Salt to taste", "🌶 1 tsp Paprika", "🍃 1 tsp Rosemary", "🧄 Garlic powder (optional)"],
      process: [
        "Peel potatoes and cut into uniform 1/4-inch thick sticks",
        "Soak potato sticks in cold water for at least 30 minutes to remove excess starch",
        "Drain and pat completely dry with paper towels",
        "Heat oil in a deep fryer or heavy-bottomed pot to 160°C (325°F)",
        "Fry potatoes in batches for 5-6 minutes until soft but not browned",
        "Remove and drain on paper towels",
        "Increase oil temperature to 190°C (375°F)",
        "Fry potatoes again in batches for 2-3 minutes until golden brown and crispy",
        "Remove and drain on paper towels",
        "Season immediately with salt and paprika while still hot",
        "Serve hot with ketchup or your favorite dipping sauce"
      ],
      youtubeLink: "https://youtu.be/CYhYSoJrOLg?si=cdO2hv_S12aAo3Nd",
      rating: 4.3
    }
  ];

  const [filteredRecipes, setFilteredRecipes] = useState(allRecipes);

  useEffect(() => {
    let result = allRecipes;
    
    if (searchQuery) {
      result = result.filter(recipe =>
        recipe.name.toLowerCase().includes(searchQuery) ||
        recipe.type.toLowerCase().includes(searchQuery)
      );
    }
    
    if (currentFilter !== "All") {
      result = result.filter(recipe => recipe.type === currentFilter);
    }
    
    setFilteredRecipes(result);
  }, [searchQuery, currentFilter]);

  const categories = ["All", "Veg", "Non-Veg", "Starter", "Mocktail", "Snack", "Desserts"];

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeRecipeDetails = () => {
    setSelectedRecipe(null);
  };

  const toggleFavorite = (recipeName) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(recipeName)) {
        return prevFavorites.filter(name => name !== recipeName);
      } else {
        return [...prevFavorites, recipeName];
      }
    });
  };

  return (
    <>
      <style>{styles}</style>
      <div className="recipes-page">
        {/* Header Navigation - Simplified with only title */}
        <header className="header-nav">
          <div className="header-container">
            <div className="nav-center">
              <h1 className="nav-title">Recipe App</h1>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="main-content">
          {selectedRecipe ? (
            // Recipe Details View - Below Navigation
            <RecipeFullPage 
              recipe={selectedRecipe} 
              onClose={closeRecipeDetails} 
              isFavorite={favorites.includes(selectedRecipe.name)} 
              onToggleFavorite={() => toggleFavorite(selectedRecipe.name)} 
            />
          ) : (
            // Recipe Grid View
            <>
              {/* Filters Section */}
              <section className="filters-section">
                <div className="container">
                  <h3 className="filters-title">Filter by Category</h3>
                  <div className="filter-buttons">
                    {categories.map(category => (
                      <button
                        key={category}
                        className={`filter-btn ${currentFilter === category ? 'active' : ''}`}
                        onClick={() => setCurrentFilter(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Search Results Info */}
              {searchQuery && (
                <section className="search-info">
                  <div className="container">
                    <p>Showing results for: <span className="search-query">"{searchQuery}"</span></p>
                    <p className="results-count">{filteredRecipes.length} recipes found</p>
                  </div>
                </section>
              )}

              {/* Recipes Grid - Side by Side */}
              <main className="recipes-main">
                <div className="container">
                  {filteredRecipes.length > 0 ? (
                    <div className="recipes-grid">
                      {filteredRecipes.map((recipe, index) => (
                        <RecipeCard 
                          key={`${recipe.name}-${index}`} 
                          recipe={recipe} 
                          onClick={() => handleRecipeClick(recipe)}
                          isFavorite={favorites.includes(recipe.name)}
                          onToggleFavorite={() => toggleFavorite(recipe.name)}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="no-recipes">
                      <div className="no-recipes-icon">🍳</div>
                      <h3>No recipes found</h3>
                      <p>Try adjusting your search or filter criteria</p>
                      <button 
                        className="reset-btn"
                        onClick={() => {
                          setCurrentFilter("All");
                          navigate('/recipes');
                        }}
                      >
                        Show All Recipes
                      </button>
                    </div>
                  )}
                </div>
              </main>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// Recipe Card Component
const RecipeCard = memo(function RecipeCard({ recipe, onClick, isFavorite, onToggleFavorite }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  return (
    <div 
      className="recipe-card" 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`View details for ${recipe.name}`}
    >
      <div className="card-image-container">
        <img src={recipe.image} alt={recipe.name} className="card-image" />
        {/* Always visible heart button */}
        <button 
          className="favorite-btn" 
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <span className={`favorite-icon ${isFavorite ? 'filled' : ''}`}>
            {isFavorite ? '❤️' : '♡'}
          </span>
        </button>
        <div className="card-rating">
          <StarRating rating={recipe.rating} interactive={false} />
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{recipe.name}</h3>
        <div className="card-type">
          <span className={`type-badge ${recipe.type === 'Veg' ? 'veg' : 'non-veg'}`}>
            {recipe.type}
          </span>
        </div>
        <div className="card-meta">
          <span className="ingredients">{recipe.ingredients.length} ingredients</span>
          <span className="steps">{recipe.process.length} steps</span>
        </div>
      </div>
    </div>
  );
});

// Star Rating Component
function StarRating({ rating, interactive = true, onRatingChange }) {
  const [hoverRating, setHoverRating] = useState(0);
  
  const handleStarClick = (starValue) => {
    if (interactive && onRatingChange) {
      onRatingChange(starValue);
    }
  };
  
  const handleStarHover = (starValue) => {
    if (interactive) {
      setHoverRating(starValue);
    }
  };
  
  const handleStarLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };
  
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (hoverRating || rating);
        return (
          <span
            key={star}
            className={`star ${filled ? 'filled' : ''}`}
            onClick={() => handleStarClick(star)}
            onMouseEnter={() => handleStarHover(star)}
            onMouseLeave={handleStarLeave}
            style={{ cursor: interactive ? 'pointer' : 'default' }}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

// Recipe Full Page Component - Now renders below navigation with smaller square image
function RecipeFullPage({ recipe, onClose, isFavorite, onToggleFavorite }) {
  const [showVideo, setShowVideo] = useState(false);
  const [rating, setRating] = useState(recipe.rating);

  // Function to detect if the link is a local MP4 file
  const isLocalVideo = (url) => {
    if (!url) return false;
    // Check if the URL ends with .mp4 or contains .mp4
    return url.toLowerCase().endsWith('.mp4') || url.toLowerCase().includes('.mp4');
  };

  // Function to get YouTube video ID
  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    
    // Handle various YouTube URL formats
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    
    // Also handle shortened URLs like youtu.be
    const shortUrlMatch = url.match(/youtu\.be\/([^?&]+)/);
    
    if (match && match[7].length === 11) {
      return match[7];
    } else if (shortUrlMatch && shortUrlMatch[1].length === 11) {
      return shortUrlMatch[1];
    }
    
    return null;
  };

  const videoId = recipe.youtubeLink ? getYouTubeVideoId(recipe.youtubeLink) : null;
  const isVideoLocal = recipe.youtubeLink ? isLocalVideo(recipe.youtubeLink) : false;
  const hasVideo = videoId || isVideoLocal;

  return (
    <div className="recipe-detail-container">
      {/* Recipe Detail Header - Simplified without favorites button */}
      <div className="recipe-detail-header">
        <button 
          className="back-to-grid-btn" 
          onClick={onClose}
          aria-label="Go back to recipes list"
        >
          ← Back to Recipes
        </button>
      </div>
      
      {/* Recipe Hero Section - Smaller square image */}
      <div className="recipe-hero-small">
        <img src={recipe.image} alt={recipe.name} className="hero-image-small" />
        <div className="hero-content-small">
          <h1 className="hero-title-small">{recipe.name}</h1>
          <div className="hero-meta-small">
            <span className={`type-badge ${recipe.type === 'Veg' ? 'veg' : 'non-veg'}`}>
              {recipe.type}
            </span>
            <div className="hero-rating-small">
              <StarRating rating={rating} onRatingChange={setRating} />
            </div>
          </div>
        </div>
      </div>

      {/* Recipe Details Content */}
      <div className="recipe-details">
        <div className="recipe-columns">
          <div className="ingredients-column">
            <h2>Ingredients</h2>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="ingredient-item">
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="instructions-column">
            <h2>Cooking Instructions</h2>
            <div className="instructions-list">
              {recipe.process.map((step, index) => (
                <div key={index} className="instruction-step">
                  <div className="step-number">{index + 1}</div>
                  <div className="step-content">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {hasVideo && (
          <div className="video-section">
            <div className="video-header">
              <h2>Video Tutorial</h2>
              <button 
                className={`video-toggle ${showVideo ? 'active' : ''}`}
                onClick={() => setShowVideo(!showVideo)}
              >
                {showVideo ? 'Hide Video' : 'Show Video Tutorial'}
              </button>
            </div>
            {showVideo && (
              <div className="video-container">
                {isVideoLocal ? (
                  // Local MP4 video player
                  <video controls width="100%" height="auto">
                    <source src={recipe.youtubeLink} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  // YouTube video embed
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title={`${recipe.name} Tutorial`}
                    allowFullScreen
                  ></iframe>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// CSS Styles - Updated for Full Screen Layout with smaller square image
const styles = `
/* Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f8f9fa;
  color: #333;
  line-height: 1.6;
}

#root {
  width: 100%;
  height: 100%;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
}

/* Base Button Styles */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  text-decoration: none;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(217, 95, 60, 0.3);
}

.btn-primary {
  background: #D95F3C;
  color: white;
}

.btn-primary:hover {
  background: #c54e2f;
}

.btn-secondary {
  background: white;
  color: #666;
  border: 2px solid #ddd;
}

.btn-secondary:hover {
  border-color: #D95F3C;
  color: #D95F3C;
}

.btn-outline {
  background: transparent;
  color: #D95F3C;
  border: 2px solid #D95F3C;
}

.btn-outline:hover {
  background: #D95F3C;
  color: white;
}

.btn-icon {
  width: 36px;
  height: 36px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.875rem;
}

.btn-lg {
  padding: 12px 24px;
  font-size: 1.125rem;
}

/* Recipes Page - Full Screen */
.recipes-page {
  width: 100vw;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Header Navigation - Simplified with only title */
.header-nav {
  position: sticky;
  top: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
  padding: 15px 0;
  width: 100%;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.nav-center {
  text-align: center;
}

.nav-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #D95F3C;
}

/* Main Content Area - Full Screen */
.main-content {
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 80px);
}

/* Recipe Detail Container - Full Screen */
.recipe-detail-container {
  background: white;
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.recipe-detail-header {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
  background: #f8f9fa;
  width: 100%;
}

.back-to-grid-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #D95F3C;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}

.back-to-grid-btn:hover {
  background: #c54e2f;
  transform: translateX(-3px);
}

/* Recipe Hero Section - Small square image for detail view */
.recipe-hero-small {
  position: relative;
  width: 300px;
  height: 300px;
  margin: 30px auto;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.hero-image-small {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-content-small {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100%);
  color: white;
  padding: 20px;
}

.hero-title-small {
  font-size: 1.8rem;
  margin-bottom: 10px;
}

.hero-meta-small {
  display: flex;
  align-items: center;
  gap: 15px;
}

.hero-rating-small {
  display: flex;
  align-items: center;
}

/* Filters Section - Full Width */
.filters-section {
  background: white;
  padding: 20px 0;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  width: 100%;
}

.filters-title {
  text-align: center;
  color: #333;
  font-size: 1.2rem;
  margin-bottom: 15px;
  font-weight: 600;
}

.filter-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  color: #555;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  font-size: 0.9rem;
}

.filter-btn:hover {
  border-color: #D95F3C;
  color: #D95F3C;
}

.filter-btn.active {
  background: #D95F3C;
  color: white;
  border-color: #D95F3C;
}

/* Search Info - Full Width */
.search-info {
  background: white;
  padding: 15px 0;
  text-align: center;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  width: 100%;
}

.search-query {
  color: #D95F3C;
  font-weight: 600;
}

.results-count {
  color: #666;
  margin-top: 5px;
  font-size: 0.9rem;
}

/* Recipes Grid - Full Screen Layout */
.recipes-main {
  flex: 1;
  padding: 10px 0 20px;
  width: 100%;
}

.recipes-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 10px 0;
  justify-content: flex-start;
  width: 100%;
}

/* Recipe Card - Side by Side */
.recipe-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  flex: 0 0 calc(33.333% - 14px);
  max-width: calc(33.333% - 14px);
}

.recipe-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

/* Recipe card images - keep rectangular for grid view */
.card-image-container {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.recipe-card:hover .card-image {
  transform: scale(1.05);
}

/* Always visible favorite button */
.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(5px);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 2;
}

.favorite-btn:hover {
  transform: scale(1.1);
  background: rgba(255, 255, 255, 0.9);
}

.favorite-icon {
  font-size: 18px;
  color: #9CA3AF;
  transition: color 0.2s ease;
}

.favorite-icon.filled {
  color: #E84B6B;
}

.card-rating {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(0, 0, 0, 0.6);
  padding: 4px 8px;
  border-radius: 20px;
  backdrop-filter: blur(5px);
}

.card-content {
  padding: 15px;
}

.card-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #333;
}

.card-type {
  margin-bottom: 10px;
}

.type-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.type-badge.veg {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.type-badge.non-veg {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: #666;
}

/* Star Rating */
.star-rating {
  display: flex;
  gap: 4px;
}

.star {
  font-size: 16px;
  color: #9CA3AF;
  transition: all 0.2s ease;
}

.star.filled {
  color: #F5A524;
}

.star:hover {
  transform: scale(1.2);
}

/* No Recipes - Full Width */
.no-recipes {
  text-align: center;
  padding: 40px 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  margin: 20px 0;
  width: 100%;
}

.no-recipes-icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.no-recipes h3 {
  font-size: 1.4rem;
  color: #333;
  margin-bottom: 10px;
}

.no-recipes p {
  color: #666;
  margin-bottom: 20px;
}

.reset-btn {
  background: #D95F3C;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.reset-btn:hover {
  background: #c54e2f;
}

/* Recipe Details - Full Width */
.recipe-details {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
}

.recipe-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.ingredients-column h2,
.instructions-column h2 {
  font-size: 1.8rem;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 3px solid #D95F3C;
}

.ingredients-list {
  list-style: none;
}

.ingredient-item {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  font-size: 1.1rem;
}

.instructions-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.instruction-step {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.step-number {
  background: #D95F3C;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  flex-shrink: 0;
  font-size: 1.1rem;
}

.step-content {
  font-size: 1.1rem;
  line-height: 1.6;
  padding-top: 5px;
}

/* Video Section - Full Width */
.video-section {
  margin-top: 40px;
  background: #f8f9fa;
  padding: 30px;
  border-radius: 12px;
  width: 100%;
}

.video-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.video-toggle {
  background: #D95F3C;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}

.video-toggle:hover {
  background: #c54e2f;
}

.video-container {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
}

.video-container iframe,
.video-container video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  border: none;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .recipe-card {
    flex: 0 0 calc(50% - 10px);
    max-width: calc(50% - 10px);
  }
}

@media (max-width: 768px) {
  .header-container {
    padding: 0 15px;
  }
  
  .nav-title {
    font-size: 1.2rem;
  }
  
  .recipe-card {
    flex: 0 0 calc(50% - 10px);
    max-width: calc(50% - 10px);
  }
  
  .recipe-columns {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .recipe-hero-small {
    width: 250px;
    height: 250px;
  }
  
  .hero-title-small {
    font-size: 1.5rem;
  }
  
  .recipe-detail-header {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
  
  .video-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }
}

@media (max-width: 480px) {
  .recipe-card {
    flex: 0 0 100%;
    max-width: 100%;
  }
  
  .filter-buttons {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 5px;
  }
  
  .filter-btn {
    white-space: nowrap;
  }
  
  .recipe-hero-small {
    width: 200px;
    height: 200px;
  }
  
  .hero-title-small {
    font-size: 1.3rem;
  }
  
  .hero-content-small {
    padding: 15px;
  }
  
  .recipe-details {
    padding: 20px;       
  }
}
`;