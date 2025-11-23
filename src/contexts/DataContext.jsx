import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

// Load data from localStorage or return default
const loadData = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return defaultValue;
  }
};

// Save data to localStorage
const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
  }
};

export const DataProvider = ({ children }) => {
  // Products
  const [products, setProducts] = useState(() => 
    loadData('admin_products', [])
  );

  // Blog Posts
  const [blogPosts, setBlogPosts] = useState(() => 
    loadData('admin_blog_posts', [])
  );

  // Page Content
  const [pageContent, setPageContent] = useState(() => 
    loadData('admin_page_content', {
      home: {},
      about: {},
      portfolio: {},
      blog: {}
    })
  );

  // Settings
  const [settings, setSettings] = useState(() => 
    loadData('admin_settings', {
      lineUrl: 'https://line.me/R/ti/p/@chadarakdecoration',
      facebookUrl: 'https://facebook.com/chadarakdecoration',
      instagramUrl: 'https://instagram.com/chadarakdecoration',
      address: '123 ถนนสุขุมวิท กรุงเทพมหานคร 10110',
      phone: '02-123-4567',
      email: 'info@chadarakdecoration.com'
    })
  );

  // Images
  const [images, setImages] = useState(() => 
    loadData('admin_images', {
      hero: [],
      products: [],
      portfolio: [],
      blog: [],
      general: []
    })
  );

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveData('admin_products', products);
  }, [products]);

  useEffect(() => {
    saveData('admin_blog_posts', blogPosts);
  }, [blogPosts]);

  useEffect(() => {
    saveData('admin_page_content', pageContent);
  }, [pageContent]);

  useEffect(() => {
    saveData('admin_settings', settings);
  }, [settings]);

  useEffect(() => {
    saveData('admin_images', images);
  }, [images]);

  // Products CRUD
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setProducts([...products, newProduct]);
    return newProduct;
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct, updatedAt: new Date().toISOString() } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Blog Posts CRUD
  const addBlogPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setBlogPosts([...blogPosts, newPost]);
    return newPost;
  };

  const updateBlogPost = (id, updatedPost) => {
    setBlogPosts(blogPosts.map(p => p.id === id ? { ...p, ...updatedPost, updatedAt: new Date().toISOString() } : p));
  };

  const deleteBlogPost = (id) => {
    setBlogPosts(blogPosts.filter(p => p.id !== id));
  };

  // Page Content
  const updatePageContent = (page, content) => {
    setPageContent({
      ...pageContent,
      [page]: { ...pageContent[page], ...content }
    });
  };

  // Settings
  const updateSettings = (newSettings) => {
    setSettings({ ...settings, ...newSettings });
  };

  // Images
  const addImage = (category, imageUrl) => {
    const newImage = {
      id: Date.now().toString(),
      url: imageUrl,
      category,
      createdAt: new Date().toISOString()
    };
    setImages({
      ...images,
      [category]: [...(images[category] || []), newImage]
    });
    return newImage;
  };

  const deleteImage = (category, imageId) => {
    setImages({
      ...images,
      [category]: images[category].filter(img => img.id !== imageId)
    });
  };

  return (
    <DataContext.Provider value={{
      // Products
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      // Blog Posts
      blogPosts,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      // Page Content
      pageContent,
      updatePageContent,
      // Settings
      settings,
      updateSettings,
      // Images
      images,
      addImage,
      deleteImage
    }}>
      {children}
    </DataContext.Provider>
  );
};

