const ENDPOINTS = {
  'do-boi': 'https://api.myjson.online/v1/records/5f714714-dfee-4ed8-b4f4-5b957fc4b328',
  'giam-gia': 'https://api.myjson.online/v1/records/9354b907-0162-42b6-8ee5-706fdc7583fa',
  'phu-kien': 'https://api.myjson.online/v1/records/83cd4cfb-bceb-4212-9d2f-fedfbcf5e7f3'
};

/**
 * Normalizes and sanitizes product data from API response.
 * - Extracts products from safe wrapper hierarchy: res.data.products, res.data, res.products, or res.
 * - Resolves image paths by converting "../../imgs/" or "../../" relative paths to absolute domain paths.
 * - Ensures every product has a unique, string-based ID by prepending the category name.
 */
const sanitizeProducts = (res, category) => {
  let products = [];
  
  if (res) {
    if (res.data && Array.isArray(res.data.products)) {
      products = res.data.products;
    } else if (res.data && Array.isArray(res.data)) {
      products = res.data;
    } else if (Array.isArray(res.products)) {
      products = res.products;
    } else if (Array.isArray(res)) {
      products = res;
    }
  }

  return products.map(product => {
    // Generate unique, consistent string ID
    const originalId = product.id !== undefined ? String(product.id) : '';
    const newId = `${category}-${originalId}`;
    
    // Normalize image paths
    let imgPath = product.image || '';
    if (imgPath.startsWith('../../imgs/')) {
      imgPath = imgPath.replace('../../imgs/', '/imgs/');
    } else if (imgPath.startsWith('../../')) {
      imgPath = imgPath.replace('../../', '/');
    }

    return {
      ...product,
      id: newId,
      categorySource: category, // keep track of raw category source
      image: imgPath
    };
  });
};

/**
 * Fetches all products across all categories (do-boi, giam-gia, phu-kien).
 * Uses Promise.allSettled to prevent failures in one API from crashing the application.
 */
export const fetchAllProducts = async () => {
  const promises = Object.entries(ENDPOINTS).map(async ([category, url]) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      return sanitizeProducts(data, category);
    } catch (error) {
      console.warn(`Failed to fetch products for category ${category}:`, error);
      throw error; // Let Promise.allSettled catch and flag as rejected
    }
  });

  const results = await Promise.allSettled(promises);
  let allProducts = [];

  results.forEach((result, index) => {
    const category = Object.keys(ENDPOINTS)[index];
    if (result.status === 'fulfilled') {
      allProducts = [...allProducts, ...result.value];
    } else {
      console.warn(`Fallback: Continuing without products from category '${category}' due to API failure.`);
    }
  });

  // Remove duplicates by name and ID combination
  return Array.from(new Map(allProducts.map(p => [p.name + p.id, p])).values());
};

/**
 * Fetches products for a specific category (do-boi, phu-kien, giam-gia).
 * Fallback to combining do-boi and phu-kien if category is not one of the three (e.g. 'all' or empty).
 */
export const fetchProductsByCategory = async (category) => {
  if (category === 'do-boi' || category === 'phu-kien' || category === 'giam-gia') {
    const url = ENDPOINTS[category];
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      return sanitizeProducts(data, category);
    } catch (error) {
      console.warn(`Failed to fetch products for category ${category}:`, error);
      return [];
    }
  } else {
    // Default or 'all' products case: fetch both 'do-boi' and 'phu-kien' (excluding 'giam-gia' by default matching legacy code)
    const categoriesToFetch = ['do-boi', 'phu-kien'];
    const promises = categoriesToFetch.map(async (cat) => {
      try {
        const response = await fetch(ENDPOINTS[cat]);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return sanitizeProducts(data, cat);
      } catch (error) {
        console.warn(`Failed to fetch products for category ${cat}:`, error);
        return [];
      }
    });

    const results = await Promise.allSettled(promises);
    let combined = [];

    results.forEach((result, index) => {
      const cat = categoriesToFetch[index];
      if (result.status === 'fulfilled') {
        combined = [...combined, ...result.value];
      } else {
        console.warn(`Fallback: Continuing without products from category '${cat}' due to API failure.`);
      }
    });

    return combined;
  }
};

/**
 * Fetches a single product by its unique, structured ID (e.g. 'do-boi-1').
 * Optimized to fetch only the needed category endpoint using the ID prefix.
 */
export const fetchProductById = async (id) => {
  const idStr = String(id);
  const parts = idStr.split('-');
  
  if (parts.length >= 2) {
    const category = parts.slice(0, -1).join('-');
    if (ENDPOINTS[category]) {
      const products = await fetchProductsByCategory(category);
      const found = products.find(p => p.id === idStr);
      if (found) return found;
    }
  }
  
  // Fallback: search all products if prefix doesn't match
  const allProducts = await fetchAllProducts();
  return allProducts.find(p => String(p.id) === idStr) || null;
};
