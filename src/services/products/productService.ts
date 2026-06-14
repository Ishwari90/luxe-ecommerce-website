import { db } from '../db';
import { Product } from '../../types';

export interface ProductFilters {
  gender?: string;
  category?: string;
  brand?: string;
  size?: string;
  color?: string;
  priceRange?: [number, number];
  rating?: number;
  searchQuery?: string;
}

export type ProductSortOption = 'Newest' | 'Price Low to High' | 'Price High to Low' | 'Best Selling' | 'Highest Rated';

export const productService = {
  getProducts: async (filters?: ProductFilters, sort?: ProductSortOption): Promise<Product[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    let products = db.getProducts();

    if (filters) {
      if (filters.gender && filters.gender !== 'All') {
        products = products.filter((p) => p.gender.toLowerCase() === filters.gender?.toLowerCase());
      }
      if (filters.category && filters.category !== 'All') {
        products = products.filter((p) => p.category.toLowerCase() === filters.category?.toLowerCase());
      }
      if (filters.brand && filters.brand !== 'All') {
        products = products.filter((p) => p.brand.toLowerCase() === filters.brand?.toLowerCase());
      }
      if (filters.size && filters.size !== 'All') {
        products = products.filter((p) => p.sizes.includes(filters.size || ''));
      }
      if (filters.color && filters.color !== 'All') {
        products = products.filter((p) => p.colors.some(c => c.toLowerCase() === filters.color?.toLowerCase()));
      }
      if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        products = products.filter((p) => {
          const activePrice = p.discountPrice || p.price;
          return activePrice >= min && activePrice <= max;
        });
      }
      if (filters.rating) {
        products = products.filter((p) => p.rating >= (filters.rating || 0));
      }
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase().trim();
        products = products.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.material.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
      }
    }

    if (sort) {
      switch (sort) {
        case 'Newest':
          products = products.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
          break;
        case 'Price Low to High':
          products = products.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
          break;
        case 'Price High to Low':
          products = products.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
          break;
        case 'Best Selling':
          // Mocking best sellers based on review count
          products = products.sort((a, b) => b.reviewCount - a.reviewCount);
          break;
        case 'Highest Rated':
          products = products.sort((a, b) => b.rating - a.rating);
          break;
      }
    }

    return products;
  },

  getProductById: async (id: string): Promise<Product | null> => {
    await new Promise((resolve) => setTimeout(resolve, 150));
    const products = db.getProducts();
    const product = products.find((p) => p.productId === id) || null;

    if (product) {
      db.addAnalytics('Product View', id);
    }
    return product;
  },

  // Admin capabilities
  addProduct: async (productData: Omit<Product, 'productId' | 'rating' | 'reviewCount'>): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const products = db.getProducts();
    const newProduct: Product = {
      ...productData,
      productId: 'prod_' + Math.random().toString(36).substr(2, 9),
      rating: 5.0, // New products start with full rating
      reviewCount: 0,
    };

    products.push(newProduct);
    db.saveProducts(products);
    db.addLog('API', `Product added: ${newProduct.title}`, { productId: newProduct.productId });
    return newProduct;
  },

  editProduct: async (productId: string, updatedFields: Partial<Product>): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const products = db.getProducts();
    const index = products.findIndex((p) => p.productId === productId);

    if (index === -1) {
      throw new Error('Product not found.');
    }

    const updatedProduct = {
      ...products[index],
      ...updatedFields,
    };

    products[index] = updatedProduct;
    db.saveProducts(products);
    db.addLog('API', `Product edited: ${updatedProduct.title}`, { productId });
    return updatedProduct;
  },

  deleteProduct: async (productId: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const products = db.getProducts();
    const filtered = products.filter((p) => p.productId !== productId);

    if (products.length === filtered.length) {
      throw new Error('Product not found.');
    }

    db.saveProducts(filtered);
    db.addLog('API', `Product deleted: ${productId}`, { productId });
  },

  // Inventory adjustment
  updateStock: async (productId: string, newStock: number): Promise<void> => {
    const products = db.getProducts();
    const product = products.find((p) => p.productId === productId);

    if (product) {
      product.stock = newStock;
      db.saveProducts(products);
      db.addLog('API', `Inventory stock updated: ${product.title} to ${newStock}`, { productId, newStock });

      if (newStock <= 2) {
        db.addLog('API', `ALERT: Low stock warning for ${product.title}`, { productId, stock: newStock });
      }
    }
  },
};
