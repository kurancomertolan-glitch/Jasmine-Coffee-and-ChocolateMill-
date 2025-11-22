
export interface Product {
  id: number;
  name: string;
  nameAr: string;
  price: number;
  category: 'coffee' | 'chocolate' | 'supplies';
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum ViewState {
  LANDING = 'LANDING',
  STORE = 'STORE',
  EDITOR = 'EDITOR',
  VIDEO = 'VIDEO',
}

export interface ImageEditConfig {
  base64Image: string;
  prompt: string;
  mimeType: string;
}

export interface VideoGenConfig {
  base64Image: string;
  prompt?: string;
  aspectRatio: '16:9' | '9:16';
}
