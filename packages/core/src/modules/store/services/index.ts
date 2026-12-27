import type { StoreRepository } from "../repository";

export class StoreService {
  constructor(private storeRepository: StoreRepository) {}

  // Markets
  async listMarkets() {
    return this.storeRepository.listMarkets();
  }

  async getMarket(code: string) {
    const market = await this.storeRepository.getMarketByCode(code);
    if (!market) {
      throw new Error("Market not found");
    }
    return market;
  }

  // Merchants
  async listMerchants(marketId?: string) {
    return this.storeRepository.listMerchants(marketId);
  }

  // Categories
  async listCategories(marketId?: string) {
    return this.storeRepository.listCategories(marketId);
  }

  // Products
  async listProducts(filters?: {
    marketId?: string;
    categoryId?: string;
    merchantId?: string;
    status?: string;
    search?: string;
  }) {
    return this.storeRepository.listProducts(filters);
  }

  async getProduct(id: string) {
    const product = await this.storeRepository.getProductById(id);
    if (!product) {
      throw new Error("Product not found");
    }
    return product;
  }

  async createProduct(data: {
    marketId: string;
    merchantId: string;
    categoryId?: string;
    title: string;
    description: string;
    basePrice: number;
    currency?: string;
    sku: string;
    stock?: number;
    status?: string;
    images?: string[];
    tags?: string[];
    attributes?: Record<string, unknown>;
  }) {
    return this.storeRepository.createProduct(data);
  }

  async updateProduct(id: string, data: Partial<{
    title: string;
    description: string;
    basePrice: number;
    currency: string;
    sku: string;
    stock: number;
    status: string;
    images: string[];
    tags: string[];
    attributes: Record<string, unknown>;
  }>) {
    return this.storeRepository.updateProduct(id, data);
  }

  // Variants
  async listVariants(productId: string) {
    return this.storeRepository.listVariants(productId);
  }

  async createVariant(data: {
    productId: string;
    name: string;
    price: number;
    sku: string;
    stock?: number;
    attributes?: Record<string, unknown>;
  }) {
    return this.storeRepository.createVariant(data);
  }

  // Collections
  async listCollections(marketId?: string) {
    return this.storeRepository.listCollections(marketId);
  }

  async getCollection(id: string) {
    const collection = await this.storeRepository.getCollectionById(id);
    if (!collection) {
      throw new Error("Collection not found");
    }
    return collection;
  }
}
