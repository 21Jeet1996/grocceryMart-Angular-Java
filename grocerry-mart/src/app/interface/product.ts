import { Feedback } from "./feedback";
import { Variants } from "./variants";

export interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice: number;
    unit: String;
    brand: string;
    variants: Variants[];
    img: string;
    searchCount: number;
    feedbacks: Feedback[];
    inStock: boolean;
}