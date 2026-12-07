const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Recipe = require('../models/Recipe');
const Category = require('../models/Category');
const MealPlan = require('../models/MealPlan');
const Review = require('../models/Review');

const seedDatabase = async () => {
  await Promise.all([
    User.deleteMany({}),
    Recipe.deleteMany({}),
    Category.deleteMany({}),
    MealPlan.deleteMany({}),
    Review.deleteMany({})
  ]);

  const salt = await bcrypt.genSalt(10);
  const adminPassword = await bcrypt.hash('admin', salt);
  const userPassword = await bcrypt.hash('123', salt);

  const adminUser = await User.create({
    name: 'Админ Марко',
    email: 'admin@nutri.com',
    password: adminPassword,
    role: 'admin'
  });

  const anaUser = await User.create({
    name: 'Ана Петровска',
    email: 'ana@gmail.com',
    password: userPassword,
    role: 'user'
  });

  await Category.insertMany([
    { name: 'Кето', description: 'Ниско-јаглехидратна и високо-маслена исхрана' },
    { name: 'Висок Протеин', description: 'Оброци богати со протеини' },
    { name: 'Вегански', description: '100% растителни оброци' },
    { name: 'Под 20 минути', description: 'Брзи и здрави рецепти' },
    { name: 'Ниско-јаглехидратни', description: 'Лесни оброци со малку јаглехидрати' }
  ]);

  const initialRecipes = [
    {
      title: 'Авокадо и Јајца Салата',
      category: 'Кето',
      calories: 380,
      ingredients: ['2 варени јајца', '1 зрело авокадо', '1 лажица маслиново масло', 'сок од половина лимон', 'сол и бибер'],
      instructions: 'Исечкајте ги варените јајца и авокадото на коцки. Измешајте ги нежно во длабок сад, додадете маслиново масло, лимонов сок и зачинете по вкус.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Печен Лосос со Лимон и Билки',
      category: 'Висок Протеин',
      calories: 450,
      ingredients: ['200g филе од лосос', '2 чешниња лук', 'свеж рузмарин', '1 лажица путер', 'кришки лимон', 'аспарагус'],
      instructions: 'Загрејте ја рерната на 200°C. Ставете го лососот на хартија за печење, премачкајте го со лук и путер, наредете лимон одозгора и печете 15-18 минути.',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Веганско Смути од Боровинки',
      category: 'Вегански',
      calories: 290,
      ingredients: ['150g свежи или замрзнати боровинки', '1 банана', '250ml бадемово млеко', '1 лажица чиа семе', '1 лажичка путер од бадеми'],
      instructions: 'Ставете ги сите состојки во блендер и миксајте 1 минута додека не добиете кремаста смеса. Послужете веднаш со неколку цели боровинки одозгора.',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
      author: anaUser._id
    },
    {
      title: 'Пилешко со Брокула во Тава',
      category: 'Под 20 минути',
      calories: 410,
      ingredients: ['250g пилешки гради', '200g цветови од брокула', '2 лажици соја сос', '1 лажичка сусам', '1 лажица кокосово масло'],
      instructions: 'Исечете го пилешкото на мали парчиња и пропржете го 7-8 минути. Додадете ја брокулата и соја сосот, поклопете и динстајте уште 5 минути. Наросете сусам.',
      image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Грчка Салата со Фета Сирење',
      category: 'Ниско-јаглехидратни',
      calories: 320,
      ingredients: ['2 домати', '1 краставица', '100g фета сирење', 'црни маслинки', 'црвен кромид', 'оригано', 'маслиново масло'],
      instructions: 'Исечете го зеленчукот на крупни парчиња, додадете ги маслинките и коцките фета сирење. Зачинете со оригано и квалитетно маслиново масло.',
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80',
      author: anaUser._id
    },
    {
      title: 'Протеински Овесни Палачинки',
      category: 'Висок Протеин',
      calories: 360,
      ingredients: ['80g овесни снегулки', '2 белки + 1 цело јајце', '1 доза ванила протеин', '50ml млеко', 'малку цимет'],
      instructions: 'Изблендирајте ги овесните снегулки во брашно, па додадете ги останатите состојки. Печете мали палачинки на загреана нелеплива тава по 2 минути од страна.',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Бифтек со Путер и Лук',
      category: 'Кето',
      calories: 540,
      ingredients: ['250g телешки бифтек', '2 лажици путер', '3 чешниња лук', 'свежа мајчина душица', 'морска сол и бибер'],
      instructions: 'Зачинете го месото и печете го на силно загреана тава по 3-4 минути од секоја страна. Во последната минута додадете го путерот, лукот и билките и преливајте го месото.',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Веганско Кари со Леблебија и Спанаќ',
      category: 'Вегански',
      calories: 390,
      ingredients: ['1 конзерва варена леблебија', '200ml кокосово млеко', '100g свеж спанаќ', '1 главица кромид', '2 лажички кари зачин', 'доматно пире'],
      instructions: 'Пропржете го ситно сечканиот кромид со кари зачинот. Додадете леблебија, доматно пире и кокосово млеко. Гответе 10 минути, па на крај вмешајте го спанаќот.',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      author: anaUser._id
    },
    {
      title: 'Шкампи со Лук и Магдонос',
      category: 'Под 20 минути',
      calories: 310,
      ingredients: ['250g исчистени шкампи', '3 чешниња лук', 'свеж магдонос', '2 лажици маслиново масло', 'сок од лимон', 'чили'],
      instructions: 'Во тава загрејте маслиново масло, додадете го лукот 30 секунди, па уфрлете ги шкампите. Пржете по 2 минути од секоја страна, прелијте со лимон и наросете магдонос.',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Тиквички Шпагети со Песто Сос',
      category: 'Ниско-јаглехидратни',
      calories: 270,
      ingredients: ['2 средни тиквички', '2 лажици зелено песто од босилек', '10 чери домати', '20g рендан пармезан'],
      instructions: 'Направете тенки ленти (шпагети) од тиквичките. Кратко пропржете ги 2-3 минути на тава, тргнете ги од оган и измешајте ги со пестото, чери доматите и пармезанот.',
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80',
      author: anaUser._id
    },
    {
      title: 'Омлет со Спанаќ и Сирење',
      category: 'Кето',
      calories: 350,
      ingredients: ['3 јајца', '1 рака свеж спанаќ', '50g сирење (чедар или моцарела)', '1 лажичка путер', 'сол и бибер'],
      instructions: 'Растопете го путерот, ставете го спанаќот да омекне 1 минута, па прелијте со изматените јајца. Додадете го сирењето на едната половина и преклопете.',
      image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Туна Салата со Киноа и Пченка',
      category: 'Висок Протеин',
      calories: 420,
      ingredients: ['1 конзерва туна во сопствен сок', '100g варена киноа', '2 лажици слатка пченка', 'црвен пипер', 'маслиново масло и лимон'],
      instructions: 'Исцедете ја туната и измешајте ја со изладената киноа, пченката и ситно сечканиот пипер. Зачинете со лимонов сок и маслиново масло.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
      author: anaUser._id
    },
    {
      title: 'Тост со Авокадо и Хумус',
      category: 'Вегански',
      calories: 330,
      ingredients: ['2 парчиња интегрален леб', '2 лажици хумус', 'половина авокадо', 'семки од тиква', 'црвен пипер'],
      instructions: 'Потпечете го интегралниот леб на тостер. Намачкајте дебел слој хумус, наредете тенки кришки авокадо одозгора и наросете семки од тиква.',
      image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=600&q=80',
      author: anaUser._id
    },
    {
      title: 'Тортиља Врап со Мисиркино Месо',
      category: 'Под 20 минути',
      calories: 370,
      ingredients: ['1 интегрална тортиља', '120g печени мисиркини гради', '2 лажици грчки јогурт', 'зелена салата', 'домат'],
      instructions: 'Намачкајте ја тортиљата со грчки јогурт, наредете ги листовите зелена салата, парчињата домат и мисиркиното месо. Цврсто свиткајте и пресечете на половина.',
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    },
    {
      title: 'Печен Модар Патлиџан со Домати',
      category: 'Ниско-јаглехидратни',
      calories: 260,
      ingredients: ['1 поголем модар патлиџан', '2 домати', '2 чешниња лук', '50g моцарела', 'свеж босилек', 'маслиново масло'],
      instructions: 'Исечете го модриот патлиџан на тркалца, премачкајте го со маслиново масло и печете 15 минути на 200°C. Наредете домат и моцарела одозгора и допечете уште 5 минути.',
      image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=600&q=80',
      author: adminUser._id
    }
  ];

  const createdRecipes = await Recipe.insertMany(initialRecipes);

  await MealPlan.create({
    user: anaUser._id,
    date: new Date(),
    recipes: [createdRecipes[0]._id, createdRecipes[2]._id],
    totalCalories: 670
  });

  await Review.create({
    user: anaUser._id,
    recipe: createdRecipes[0]._id,
    rating: 5,
    comment: 'Одличен и многу здрав појадок!'
  });
};

// DELETE /api/db - Бришење на сите податоци
router.delete('/', async (req, res) => {
  try {
    await Promise.all([
      User.deleteMany({}),
      Recipe.deleteMany({}),
      Category.deleteMany({}),
      MealPlan.deleteMany({}),
      Review.deleteMany({})
    ]);
    res.json({ message: 'Сите податоци се успешно избришани од базата.' });
  } catch (error) {
    res.status(500).json({ message: 'Грешка при бришење', error: error.message });
  }
});

// POST /api/db - Внесување иницијални (seed) податоци
router.post('/', async (req, res) => {
  try {
    await seedDatabase();
    res.status(201).json({ message: 'Иницијалните податоци (15 рецепти, корисници, категории, план и рецензија) се успешно внесени!' });
  } catch (error) {
    res.status(500).json({ message: 'Грешка при внесување почетни податоци', error: error.message });
  }
});

module.exports = router;
module.exports.seedDatabase = seedDatabase;