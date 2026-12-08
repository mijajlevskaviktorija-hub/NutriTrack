import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecipesList from './pages/RecipesList';
import Calculator from './pages/Calculator';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPanel from './pages/AdminPanel';
import AddRecipe from './pages/AddRecipe';

function App() {
  const defaultUsers = [
    { id: 1, name: 'Админ Марко', email: 'admin@nutri.com', password: 'admin', role: 'admin' },
    { id: 2, name: 'Ана Петровска', email: 'ana@gmail.com', password: '123', role: 'user' }
  ];

  // Зачувување на сите корисници (вклучително и ново-регистрираните) во localStorage
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('nutriUsersList');
    return savedUsers ? JSON.parse(savedUsers) : defaultUsers;
  });

  useEffect(() => {
    localStorage.setItem('nutriUsersList', JSON.stringify(users));
  }, [users]);

  // Почетно е одјавен (null), а ако се најави го памети корисникот во localStorage
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('nutriUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('nutriUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('nutriUser');
    }
  }, [user]);

  const defaultRecipes = [
    {
      id: 101,
      title: 'Авокадо и Јајца Салата',
      category: 'Кето',
      calories: 380,
      ingredients: '2 варени јајца, 1 зрело авокадо, 1 лажица маслиново масло, сок од половина лимон, сол и бибер.',
      description: 'Исечкајте ги варените јајца и авокадото на коцки. Измешајте ги нежно во длабок сад, додадете маслиново масло, лимонов сок и зачинете по вкус.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 102,
      title: 'Печен Лосос со Лимон и Билки',
      category: 'Висок Протеин',
      calories: 450,
      ingredients: '200g филе од лосос, 2 чешниња лук, свеж рузмарин, 1 лажица путер, кришки лимон, аспарагус.',
      description: 'Загрејте ја рерната на 200°C. Ставете го лососот на хартија за печење, премачкајте го со лук и путер, наредете лимон одозгора и печете 15-18 минути.',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 103,
      title: 'Веганско Смути од Боровинки',
      category: 'Вегански',
      calories: 290,
      ingredients: '150g свежи или замрзнати боровинки, 1 банана, 250ml бадемово млеко, 1 лажица чиа семе, 1 лажичка путер од бадеми.',
      description: 'Ставете ги сите состојки во блендер и миксајте 1 минута додека не добиете кремаста смеса. Послужете веднаш со неколку цели боровинки одозгора.',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Ана Петровска',
      userId: 2
    },
    {
      id: 104,
      title: 'Пилешко со Брокула во Тава',
      category: 'Под 20 минути',
      calories: 410,
      ingredients: '250g пилешки гради, 200g цветови од брокула, 2 лажици соја сос, 1 лажичка сусам, 1 лажица кокосово масло.',
      description: 'Исечете го пилешкото на мали парчиња и пропржете го 7-8 минути. Додадете ја брокулата и соја сосот, поклопете и динстајте уште 5 минути. Наросете сусам.',
      image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 105,
      title: 'Грчка Салата со Фета Сирење',
      category: 'Ниско-јаглехидратни',
      calories: 320,
      ingredients: '2 домати, 1 краставица, 100g фета сирење, црни маслинки, црвен кромид, оригано, маслиново масло.',
      description: 'Исечете го зеленчукот на крупни парчиња, додадете ги маслинките и коцките фета сирење. Зачинете со оригано и квалитетно маслиново масло.',
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Ана Петровска',
      userId: 2
    },
    {
      id: 106,
      title: 'Протеински Овесни Палачинки',
      category: 'Висок Протеин',
      calories: 360,
      ingredients: '80g овесни снегулки, 2 белки + 1 цело јајце, 1 доза ванила протеин, 50ml млеко, малку цимет.',
      description: 'Изблендирајте ги овесните снегулки во брашно, па додадете ги останатите состојки. Печете мали палачинки на загреана нелеплива тава по 2 минути од страна.',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 107,
      title: 'Бифтек со Путер и Лук',
      category: 'Кето',
      calories: 540,
      ingredients: '250g телешки бифтек, 2 лажици путер, 3 чешниња лук, свежа мајчина душица, морска сол и бибер.',
      description: 'Зачинете го месото и печете го на силно загреана тава по 3-4 минути од секоја страна. Во последната минута додадете го путерот, лукот и билките и преливајте го месото.',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 108,
      title: 'Веганско Кари со Леблебија и Спанаќ',
      category: 'Вегански',
      calories: 390,
      ingredients: '1 конзерва варена леблебија, 200ml кокосово млеко, 100g свеж спанаќ, 1 главица кромид, 2 лажички кари зачин, доматно пире.',
      description: 'Пропржете го ситно сечканиот кромид со кари зачинот. Додадете леблебија, доматно пире и кокосово млеко. Гответе 10 минути, па на крај вмешајте го спанаќот.',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Ана Петровска',
      userId: 2
    },
    {
      id: 109,
      title: 'Шкампи со Лук и Магдонос',
      category: 'Под 20 минути',
      calories: 310,
      ingredients: '250g исчистени шкампи, 3 чешниња лук, свеж магдонос, 2 лажици маслиново масло, сок од лимон, чили.',
      description: 'Во тава загрејте маслиново масло, додадете го лукот 30 секунди, па уфрлете ги шкампите. Пржете по 2 минути од секоја страна, прелијте со лимон и наросете магдонос.',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 110,
      title: 'Тиквички Шпагети со Песто Сос',
      category: 'Ниско-јаглехидратни',
      calories: 270,
      ingredients: '2 средни тиквички, 2 лажици зелено песто од босилек, 10 чери домати, 20g рендан пармезан.',
      description: 'Направете тенки ленти (шпагети) од тиквичките. Кратко пропржете ги 2-3 минути на тава, тргнете ги од оган и измешајте ги со пестото, чери доматите и пармезанот.',
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Ана Петровска',
      userId: 2
    },
    {
      id: 111,
      title: 'Омлет со Спанаќ и Сирење',
      category: 'Кето',
      calories: 350,
      ingredients: '3 јајца, 1 рака свеж спанаќ, 50g сирење (чедар или моцарела), 1 лажичка путер, сол и бибер.',
      description: 'Растопете го путерот, ставете го спанаќот да омекне 1 минута, па прелијте со изматените јајца. Додадете го сирењето на едната половина и преклопете.',
      image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 112,
      title: 'Туна Салата со Киноа и Пченка',
      category: 'Висок Протеин',
      calories: 420,
      ingredients: '1 конзерва туна во сопствен сок, 100g варена киноа, 2 лажици слатка пченка, црвен пипер, маслиново масло и лимон.',
      description: 'Исцедете ја туната и измешајте ја со изладената киноа, пченката и ситно сечканиот пипер. Зачинете со лимонов сок и маслиново масло.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Ана Петровска',
      userId: 2
    },
    {
      id: 113,
      title: 'Тост со Авокадо и Хумус',
      category: 'Вегански',
      calories: 330,
      ingredients: '2 парчиња интегрален леб, 2 лажици хумус, половина авокадо, семки од тиква, црвен пипер.',
      description: 'Потпечете го интегралниот леб на тостер. Намачкајте дебел слој хумус, наредете тенки кришки авокадо одозгора и наросете семки од тиква.',
      image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Ана Петровска',
      userId: 2
    },
    {
      id: 114,
      title: 'Тортиља Врап со Мисиркино Месо',
      category: 'Под 20 минути',
      calories: 370,
      ingredients: '1 интегрална тортиља, 120g печени мисиркини гради, 2 лажици грчки јогурт, зелена салата, домат.',
      description: 'Намачкајте ја тортиљата со грчки јогурт, наредете ги листовите зелена салата, парчињата домат и мисиркиното месо. Цврсто свиткајте и пресечете на половина.',
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    },
    {
      id: 115,
      title: 'Печен Модар Патлиџан со Домати',
      category: 'Ниско-јаглехидратни',
      calories: 260,
      ingredients: '1 поголем модар патлиџан, 2 домати, 2 чешниња лук, 50g моцарела, свеж босилек, маслиново масло.',
      description: 'Исечете го модриот патлиџан на тркалца, премачкајте го со маслиново масло и печете 15 минути на 200°C. Наредете домат и моцарела одозгора и допечете уште 5 минути.',
      image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=600&q=80',
      addedBy: 'Админ Марко',
      userId: 1
    }
  ];

  // Зачувување на рецептите во localStorage за да не се губат при refresh
  const [recipes, setRecipes] = useState(() => {
    const savedRecipes = localStorage.getItem('nutriRecipesList');
    return savedRecipes ? JSON.parse(savedRecipes) : defaultRecipes;
  });

  useEffect(() => {
    localStorage.setItem('nutriRecipesList', JSON.stringify(recipes));
  }, [recipes]);

  // Листа на избришани рецепти (за Админот да може да ги види и врати)
  const [deletedRecipes, setDeletedRecipes] = useState(() => {
    const savedDeleted = localStorage.getItem('nutriDeletedRecipes');
    return savedDeleted ? JSON.parse(savedDeleted) : [];
  });

  useEffect(() => {
    localStorage.setItem('nutriDeletedRecipes', JSON.stringify(deletedRecipes));
  }, [deletedRecipes]);

  // Функција за додавање нов рецепт
  const handleAddRecipe = (newRecipeData) => {
    const newRecipe = {
      id: Date.now(),
      ...newRecipeData,
      addedBy: user ? user.name : 'Корисник',
      userId: user ? user.id : null
    };
    setRecipes([newRecipe, ...recipes]);
  };

  // Функција за бришење (го префрла рецептот во deletedRecipes)
  const handleDeleteRecipe = (id) => {
    const recipeToDelete = recipes.find(r => r.id === id);
    if (recipeToDelete) {
      setDeletedRecipes([
        { ...recipeToDelete, deletedBy: user ? user.name : 'Непознат', deletedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        ...deletedRecipes
      ]);
      setRecipes(recipes.filter(r => r.id !== id));
    }
  };

  // Функција за враќање на избришан рецепт
  const handleRestoreRecipe = (id) => {
    const recipeToRestore = deletedRecipes.find(r => r.id === id);
    if (recipeToRestore) {
      const { deletedBy, deletedAt, ...cleanRecipe } = recipeToRestore;
      setRecipes([cleanRecipe, ...recipes]);
      setDeletedRecipes(deletedRecipes.filter(r => r.id !== id));
    }
  };

  // Функција за трајно бришење од корпата
  const handlePermanentDelete = (id) => {
    setDeletedRecipes(deletedRecipes.filter(r => r.id !== id));
  };

  // Функција за уредување на постоечки рецепт
  const handleUpdateRecipe = (updatedRecipe) => {
    setRecipes(recipes.map(r => (r.id === updatedRecipe.id ? updatedRecipe : r)));
  };

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home recipes={recipes} onDeleteRecipe={handleDeleteRecipe} user={user} />} />
        <Route 
          path="/recipes" 
          element={
            <RecipesList 
              recipes={recipes} 
              onDeleteRecipe={handleDeleteRecipe} 
              onUpdateRecipe={handleUpdateRecipe}
              user={user} 
            />
          } 
        />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/login" element={<Login users={users} setUser={setUser} />} />
        <Route path="/register" element={<Register users={users} setUsers={setUsers} setUser={setUser} />} />
        <Route 
          path="/admin" 
          element={
            <AdminPanel 
              users={users} 
              currentUser={user} 
              deletedRecipes={deletedRecipes} 
              onRestoreRecipe={handleRestoreRecipe}
              onPermanentDelete={handlePermanentDelete}
            />
          } 
        />
        <Route path="/add-recipe" element={<AddRecipe onAddRecipe={handleAddRecipe} user={user} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;