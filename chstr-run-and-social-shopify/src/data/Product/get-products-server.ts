import { fetchProducts, type ShopifyProduct } from '@/services/shopify/products';

/**
 * Build-time read. Whatever Shopify returns is shown: free products are fine, sold-out products stay (as "Sold out"),
 * and an empty catalogue is a valid state, not an error. The shop pages render a "coming soon" message.
 * If Shopify is unreachable or the store is suspended (for example HTTP 402), the build carries on with no products
 * so the rest of the site still deploys.
 */
export async function getProductsServer(): Promise<ShopifyProduct[]> {
  let products: ShopifyProduct[];
  try {
    products = await fetchProducts();
  } catch (error) {
    console.warn(`Shopify products unavailable, building without a shop: ${error instanceof Error ? error.message : String(error)}`);
    return [];
  }
  if (products.length === 0) console.warn('Shopify returned no products. Publish products to the CHSTR Storefront app channel to fill the shop.');
  return products;
}
