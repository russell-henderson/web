"use client";

import { useState } from "react";
import Link from "next/link";

type Product = {
  name: string;
  industry: string;
  ai_type: string;
  launch_year?: number;
  website_url?: string;
  pmf_evidence?: {
    traction: string;
    user_love: string;
    retention: string;
  };
  ai_role?: {
    description: string;
    is_core: boolean;
  };
  why_it_worked?: string;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="card h-full flex flex-col">
      <div className="card-header">
        <h3 className="text-xl font-bold text-white">{product.name}</h3>
        <div className="mt-2 flex flex-wrap">
          <span className="filter-badge">
            🏢 {product.industry}
          </span>
          <span className="filter-badge">
            {product.ai_type === "Agent" ? "🤖 Agent" : "🛠️ Copilot"}
          </span>
          {product.launch_year && (
            <span className="filter-badge">
              📅 {product.launch_year}
            </span>
          )}
        </div>
      </div>
      <div className="card-body flex-grow">
        {product.pmf_evidence && (
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-gray-200 mb-2">PMF Evidence</h4>
            <div className="metric-badge traction-badge">
              <span className="emoji-icon">📈</span>
              <div>
                <p className="text-sm font-medium text-gray-200">Traction</p>
                <p className="text-sm text-gray-300">{product.pmf_evidence.traction}</p>
              </div>
            </div>
            {product.pmf_evidence.user_love && (
              <div className="metric-badge user-love-badge">
                <span className="emoji-icon">🗣️</span>
                <div>
                  <p className="text-sm font-medium text-gray-200">User Love</p>
                  <p className="text-sm text-gray-300">{product.pmf_evidence.user_love}</p>
                </div>
              </div>
            )}
            {product.pmf_evidence.retention && (
              <div className="metric-badge retention-badge">
                <span className="emoji-icon">🔄</span>
                <div>
                  <p className="text-sm font-medium text-gray-200">Retention</p>
                  <p className="text-sm text-gray-300">{product.pmf_evidence.retention}</p>
                </div>
              </div>
            )}
          </div>
        )}
        
        {product.ai_role && (
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-gray-200 mb-2">AI Role</h4>
            <div className="metric-badge ai-role-badge">
              <span className="emoji-icon">{product.ai_role.is_core ? "🤖" : "🛠️"}</span>
              <div>
                <p className="text-sm font-medium text-gray-200">
                  {product.ai_role.is_core ? "Core Agent" : "Feature"}
                </p>
                <p className="text-sm text-gray-300">{product.ai_role.description}</p>
              </div>
            </div>
          </div>
        )}
        
        {product.why_it_worked && (
          <div>
            <h4 className="text-lg font-semibold text-gray-200 mb-2">Why It Worked</h4>
            <p className="text-sm text-gray-300">
              {isExpanded 
                ? product.why_it_worked 
                : `${product.why_it_worked.substring(0, 150)}${product.why_it_worked.length > 150 ? '...' : ''}`}
            </p>
            {product.why_it_worked.length > 150 && (
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-blue-400 hover:text-blue-300 text-sm mt-2"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}
      </div>
      <div className="card-body border-t border-gray-700 mt-auto">
        <div className="flex flex-col space-y-2">
          <Link href={`/products/${encodeURIComponent(product.name.toLowerCase().replace(/\s+/g, '-'))}`}>
            <button className="btn-primary w-full">View Details</button>
          </Link>
          {product.website_url && (
            <a href={product.website_url} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full text-center">
              Visit Official Website
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
