// 1. User
export class User {
  constructor(id, name, email, role) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role || 'guest';
  }
}

// 2. Category
export class Category {
  constructor(id, name, description) {
    this.id = id;
    this.name = name;
    this.description = description;
  }
}

// 3. Recipe
export class Recipe {
  constructor(id, title, prepTime, calories, ingredients, instructions) {
    this.id = id;
    this.title = title;
    this.prepTime = prepTime;
    this.calories = calories;
    this.ingredients = ingredients || [];
    this.instructions = instructions;
  }
}

// 4. Review
export class Review {
  constructor(id, recipeId, user, rating, comment) {
    this.id = id;
    this.recipeId = recipeId;
    this.user = user;
    this.rating = rating;
    this.comment = comment;
  }
}

// 5. MealPlan
export class MealPlan {
  constructor(id, userId, dayOfWeek, recipes) {
    this.id = id;
    this.userId = userId;
    this.dayOfWeek = dayOfWeek;
    this.recipes = recipes || [];
  }
}