export interface FoodItem {
    id: number;
    name: string;
    serving_size: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}

export interface MenuData {
    date: string;
    meals: {
        [key: string]: FoodItem[];
    };
}

export interface UserSelectionItem extends FoodItem {
    quantity: number; // Number of servings
}

export interface UserSelection {
    items: UserSelectionItem[];
}
