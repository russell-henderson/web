'use client';

import React, { useState, useMemo } from 'react';
import { Product } from '@shared/types';
import ProductCard from '../../components/ProductCard';
import Filter from '../../components/Filter';

// Import product data
import productsData from '../../../data/products/products.json';
import enhancedProductsData from '../../../data/products/enhanced_products.json';

// Use enhanced products if available, otherwise fall back to regular products
const products: Product[] = enhancedProductsData.length > 0 ? enhancedProductsData : productsData;

export default function CatalogPage() {
  const [filters, setFilters] = useState({
    industry: [] as string[],
    aiType: [] as string[],
    yearRange: { min: 2020, max: 2024 },
    search: '',
    tags: [] as string[]
  });

  const [sortBy, setSortBy] = useState<{ field: keyof Product; direction: 'asc' | 'desc' }>({
    field: 'name',
    direction: 'asc'
  });

  // Get unique values for filters
  const industries = useMemo(() => {
    const unique = [...new Set(products.map(p => p.industry))].sort();
    return unique;
  }, []);

  const aiTypes = useMemo(() => {
    const unique = [...new Set(products.map(p => p.ai_type))].sort();
    return unique;
  }, []);

  const years = useMemo(() => {
    const unique = [...new Set(products.map(p => p.year))].sort((a, b) => b - a);
    return unique;
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Industry filter
      if (filters.industry.length > 0 && !filters.industry.includes(product.industry)) {
        return false;
      }

      // AI Type filter
      if (filters.aiType.length > 0 && !filters.aiType.includes(product.ai_type)) {
        return false;
      }

      // Year range filter
      if (product.year < filters.yearRange.min || product.year > filters.yearRange.max) {
        return false;
      }

      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower) ||
          product.industry.toLowerCase().includes(searchLower) ||
          product.ai_type.toLowerCase().includes(searchLower);

        if (!matchesSearch) return false;
      }

      // Tags filter
      if (filters.tags.length > 0) {
        const productTags = product.tags || [];
        const hasMatchingTag = filters.tags.some(tag =>
          productTags.some(productTag =>
            productTag.toLowerCase().includes(tag.toLowerCase())
          )
        );
        if (!hasMatchingTag) return false;
      }

      return true;
    });

    // Sort products
    filtered.sort((a, b) => {
      const aValue = a[sortBy.field];
      const bValue = b[sortBy.field];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortBy.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortBy.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    return filtered;
  }, [filters, sortBy]);

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleSortChange = (field: keyof Product) => {
    setSortBy(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Product Catalog
          </h1>
          <p className="text-gray-600">
            Discover and explore AI products across different industries
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Filter
              industries={industries}
              aiTypes={aiTypes}
              years={years}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Search and Sort Controls */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange({ search: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Sort */}
                <div className="flex gap-2">
                  <select
                    value={sortBy.field}
                    onChange={(e) => handleSortChange(e.target.value as keyof Product)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="name">Name</option>
                    <option value="year">Year</option>
                    <option value="industry">Industry</option>
                    <option value="ai_type">AI Type</option>
                  </select>
                  <button
                    onClick={() => setSortBy(prev => ({ ...prev, direction: prev.direction === 'asc' ? 'desc' : 'asc' }))}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {sortBy.direction === 'asc' ? '↑' : '↓'}
                  </button>
                </div>
              </div>

              {/* Results count */}
              <div className="mt-4 text-sm text-gray-600">
                Showing {filteredProducts.length} of {products.length} products
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
