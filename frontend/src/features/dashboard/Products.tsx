import { Icon } from "@iconify/react";
import "./Products.css";

const Products = () => {
  return (
    <div className="content-shell" id="content-shell">
      <div className="page-header" id="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Products</h1>
          <div className="page-subtitle">
            Monitor catalog performance with stock levels, pricing, availability
            status, categories, and customer ratings.
          </div>
        </div>
        <div className="page-actions">
          <div
            className="button button-outline"
            data-media-type="banani-button"
          >
            <div className="flex items-center justify-center w-4 h-4">
              <Icon icon="lucide:filter" className="text-[16px] text-inherit" />
            </div>
            In Stock Only
          </div>
          <div
            className="button button-primary"
            data-media-type="banani-button"
          >
            <div className="flex items-center justify-center w-4 h-4">
              <Icon
                icon="lucide:download"
                className="text-[16px] text-inherit"
              />
            </div>
            Export Products
          </div>
        </div>
      </div>

      <div className="stats-grid" id="product-kpis">
        <div className="card stat-card" data-media-type="banani-button">
          <div className="stat-top">
            <span className="stat-label">Active Products</span>
            <div className="w-4 h-4 mutedForeground flex items-center justify-center">
              <Icon
                icon="lucide:package-check"
                className="text-[16px] text-inherit"
              />
            </div>
          </div>
          <div className="stat-value">428</div>
          <div className="stat-foot">
            <span className="pill pill-success">
              <span className="dot"></span>+18 new
            </span>
            <span className="muted">this month</span>
          </div>
        </div>

        <div className="card stat-card" data-media-type="banani-button">
          <div className="stat-top">
            <span className="stat-label">Low Stock Items</span>
            <div className="w-4 h-4 mutedForeground flex items-center justify-center">
              <Icon
                icon="lucide:alarm-clock-check"
                className="text-[16px] text-inherit"
              />
            </div>
          </div>
          <div className="stat-value">27</div>
          <div className="stat-foot">
            <span className="pill pill-warning">
              <span className="dot"></span>Restock soon
            </span>
            <span className="muted">12 critical SKUs</span>
          </div>
        </div>

        <div className="card stat-card" data-media-type="banani-button">
          <div className="stat-top">
            <span className="stat-label">Avg. Product Rating</span>
            <div className="w-4 h-4 mutedForeground flex items-center justify-center">
              <Icon icon="lucide:star" className="text-[16px] text-inherit" />
            </div>
          </div>
          <div className="stat-value">4.7</div>
          <div className="stat-foot">
            <span className="pill pill-success">
              <span className="dot"></span>+0.2
            </span>
            <span className="muted">vs last quarter</span>
          </div>
        </div>

        <div className="card stat-card" data-media-type="banani-button">
          <div className="stat-top">
            <span className="stat-label">Catalog Value</span>
            <div className="w-4 h-4 mutedForeground flex items-center justify-center">
              <Icon
                icon="lucide:badge-dollar-sign"
                className="text-[16px] text-inherit"
              />
            </div>
          </div>
          <div className="stat-value">$284k</div>
          <div className="stat-foot">
            <span className="pill pill-primary">
              <span className="dot"></span>86% live
            </span>
            <span className="muted">ready to sell</span>
          </div>
        </div>
      </div>

      <div className="products-layout" id="products-layout">
        <section className="card panel" id="products-list-panel">
          <div className="panel-header">
            <div className="panel-header-left">
              <div className="section-title">Product inventory</div>
              <div className="muted">
                Track stock health, pricing, category mix, and product ratings
                across the catalog.
              </div>
            </div>
            <div className="button button-outline p-[6px_12px] text-[12px]">
              Updated 1h ago
            </div>
          </div>

          <div className="toolbar" id="product-filters">
            <div className="filter-chip active" data-media-type="banani-button">
              Best sellers
            </div>
            <div className="filter-chip" data-media-type="banani-button">
              Low stock
            </div>
            <div className="filter-chip" data-media-type="banani-button">
              Electronics
            </div>
            <div className="filter-chip" data-media-type="banani-button">
              Top rated
            </div>
          </div>

          <div className="products-table" id="products-table">
            <div
              className="product-row active"
              id="product-row-smartwatch"
              data-media-type="banani-button"
            >
              <div className="product-main">
                <img
                  className="product-thumb"
                  alt="Minimalist Smartwatch"
                  data-aspect-ratio="1:1"
                  data-query="minimalist smartwatch product shot on soft blue background, clean ecommerce photography, white and blue palette, square composition"
                  src="https://storage.googleapis.com/banani-generated-images/generated-images/ab8976c0-8e48-4934-9105-d4d82c2744e5.jpg"
                />
                <div className="product-copy">
                  <div className="product-name">Minimalist Smartwatch</div>
                  <div className="product-meta">SKU MP-SW-2048 · Wearables</div>
                </div>
              </div>
              <div className="column-stack">
                <span className="column-value">58</span>
                <span className="column-label">Remaining</span>
              </div>
              <div className="column-stack">
                <span className="column-value">200</span>
                <span className="column-label">Total stock</span>
              </div>
              <div className="flex justify-start">
                <span className="pill pill-success">In stock</span>
              </div>
              <div className="column-stack">
                <span className="column-value">$199</span>
                <span className="column-label">Price</span>
              </div>
              <div className="column-stack">
                <span className="column-value">Tech</span>
                <span className="column-label">Category</span>
              </div>
              <div className="rating-wrap">
                <div className="w-3.5 h-3.5 flex items-center justify-center accent">
                  <Icon
                    icon="lucide:star"
                    className="text-[14px] text-inherit"
                  />
                </div>
                4.8
              </div>
            </div>

            <div
              className="product-row"
              id="product-row-headphones"
              data-media-type="banani-button"
            >
              <div className="product-main">
                <img
                  className="product-thumb"
                  alt="Wireless Noise-Canceling Headphones"
                  data-aspect-ratio="1:1"
                  data-query="wireless over-ear headphones product photo on light blue studio background, premium ecommerce photography, white and blue palette, square composition"
                  src="https://storage.googleapis.com/banani-generated-images/generated-images/5f3119a5-c685-452e-aaff-6b6511693fef.jpg"
                />
                <div className="product-copy">
                  <div className="product-name">
                    Wireless Noise-Canceling Headphones
                  </div>
                  <div className="product-meta">SKU MP-HP-1782 · Audio</div>
                </div>
              </div>
              <div className="column-stack">
                <span className="column-value">24</span>
                <span className="column-label">Remaining</span>
              </div>
              <div className="column-stack">
                <span className="column-value">160</span>
                <span className="column-label">Total stock</span>
              </div>
              <div className="flex justify-start">
                <span className="pill pill-warning">Low stock</span>
              </div>
              <div className="column-stack">
                <span className="column-value">$249</span>
                <span className="column-label">Price</span>
              </div>
              <div className="column-stack">
                <span className="column-value">Audio</span>
                <span className="column-label">Category</span>
              </div>
              <div className="rating-wrap">
                <div className="w-3.5 h-3.5 flex items-center justify-center accent">
                  <Icon
                    icon="lucide:star"
                    className="text-[14px] text-inherit"
                  />
                </div>
                4.9
              </div>
            </div>

            <div
              className="product-row"
              id="product-row-sneakers"
              data-media-type="banani-button"
            >
              <div className="product-main">
                <img
                  className="product-thumb"
                  alt="Running Sneakers Pro"
                  data-aspect-ratio="1:1"
                  data-query="modern running sneakers product shot on pale blue background, ecommerce catalog photography, blue and white palette, square composition"
                  src="https://storage.googleapis.com/banani-generated-images/generated-images/920b6610-3670-4a66-8301-8d9c9e0ff951.jpg"
                />
                <div className="product-copy">
                  <div className="product-name">Running Sneakers Pro</div>
                  <div className="product-meta">SKU MP-RS-1981 · Footwear</div>
                </div>
              </div>
              <div className="column-stack">
                <span className="column-value">12</span>
                <span className="column-label">Remaining</span>
              </div>
              <div className="column-stack">
                <span className="column-value">140</span>
                <span className="column-label">Total stock</span>
              </div>
              <div className="flex justify-start">
                <span className="pill pill-warning">Low stock</span>
              </div>
              <div className="column-stack">
                <span className="column-value">$145</span>
                <span className="column-label">Price</span>
              </div>
              <div className="column-stack">
                <span className="column-value">Sports</span>
                <span className="column-label">Category</span>
              </div>
              <div className="rating-wrap">
                <div className="w-3.5 h-3.5 flex items-center justify-center accent">
                  <Icon
                    icon="lucide:star"
                    className="text-[14px] text-inherit"
                  />
                </div>
                4.6
              </div>
            </div>

            <div
              className="product-row"
              id="product-row-charger"
              data-media-type="banani-button"
            >
              <div className="product-main">
                <img
                  className="product-thumb"
                  alt="Aura Wireless Charger"
                  data-aspect-ratio="1:1"
                  data-query="sleek wireless charger product image on soft blue background, modern ecommerce photography, white and blue palette, square composition"
                  src="https://storage.googleapis.com/banani-generated-images/generated-images/3f14918e-5339-48a2-af75-244e456c274d.jpg"
                />
                <div className="product-copy">
                  <div className="product-name">Aura Wireless Charger</div>
                  <div className="product-meta">
                    SKU MP-WC-1927 · Accessories
                  </div>
                </div>
              </div>
              <div className="column-stack">
                <span className="column-value">96</span>
                <span className="column-label">Remaining</span>
              </div>
              <div className="column-stack">
                <span className="column-value">220</span>
                <span className="column-label">Total stock</span>
              </div>
              <div className="flex justify-start">
                <span className="pill pill-success">In stock</span>
              </div>
              <div className="column-stack">
                <span className="column-value">$59</span>
                <span className="column-label">Price</span>
              </div>
              <div className="column-stack">
                <span className="column-value">Tech</span>
                <span className="column-label">Category</span>
              </div>
              <div className="rating-wrap">
                <div className="w-3.5 h-3.5 flex items-center justify-center accent">
                  <Icon
                    icon="lucide:star"
                    className="text-[14px] text-inherit"
                  />
                </div>
                4.7
              </div>
            </div>

            <div
              className="product-row"
              id="product-row-travelcase"
              data-media-type="banani-button"
            >
              <div className="product-main">
                <img
                  className="product-thumb"
                  alt="Leather Travel Case"
                  data-aspect-ratio="1:1"
                  data-query="premium leather travel case product shot on pale blue background, minimal ecommerce photography, blue and tan palette, square composition"
                  src="https://storage.googleapis.com/banani-generated-images/generated-images/e27ae501-fec6-4f69-88cf-79692a550fbc.jpg"
                />
                <div className="product-copy">
                  <div className="product-name">Leather Travel Case</div>
                  <div className="product-meta">SKU MP-TC-1840 · Travel</div>
                </div>
              </div>
              <div className="column-stack">
                <span className="column-value">0</span>
                <span className="column-label">Remaining</span>
              </div>
              <div className="column-stack">
                <span className="column-value">80</span>
                <span className="column-label">Total stock</span>
              </div>
              <div className="flex justify-start">
                <span className="pill pill-muted">Out of stock</span>
              </div>
              <div className="column-stack">
                <span className="column-value">$86</span>
                <span className="column-label">Price</span>
              </div>
              <div className="column-stack">
                <span className="column-value">Travel</span>
                <span className="column-label">Category</span>
              </div>
              <div className="rating-wrap">
                <div className="w-3.5 h-3.5 flex items-center justify-center accent">
                  <Icon
                    icon="lucide:star"
                    className="text-[14px] text-inherit"
                  />
                </div>
                4.4
              </div>
            </div>

            <div
              className="product-row"
              id="product-row-bottle"
              data-media-type="banani-button"
            >
              <div className="product-main">
                <img
                  className="product-thumb"
                  alt="Hydra Smart Bottle"
                  data-aspect-ratio="1:1"
                  data-query="smart water bottle product shot on soft blue studio background, clean ecommerce photography, white and blue palette, square composition"
                  src="https://storage.googleapis.com/banani-generated-images/generated-images/63752f88-b72d-4bfa-9dd7-77c7350f231a.jpg"
                />
                <div className="product-copy">
                  <div className="product-name">Hydra Smart Bottle</div>
                  <div className="product-meta">SKU MP-SB-1733 · Wellness</div>
                </div>
              </div>
              <div className="column-stack">
                <span className="column-value">71</span>
                <span className="column-label">Remaining</span>
              </div>
              <div className="column-stack">
                <span className="column-value">150</span>
                <span className="column-label">Total stock</span>
              </div>
              <div className="flex justify-start">
                <span className="pill pill-success">In stock</span>
              </div>
              <div className="column-stack">
                <span className="column-value">$72</span>
                <span className="column-label">Price</span>
              </div>
              <div className="column-stack">
                <span className="column-value">Lifestyle</span>
                <span className="column-label">Category</span>
              </div>
              <div className="rating-wrap">
                <div className="w-3.5 h-3.5 flex items-center justify-center accent">
                  <Icon
                    icon="lucide:star"
                    className="text-[14px] text-inherit"
                  />
                </div>
                4.5
              </div>
            </div>
          </div>
        </section>

        <aside className="card detail-card" id="product-detail-panel">
          <div className="panel-header">
            <div className="panel-header-left">
              <div className="section-title">Selected product</div>
              <div className="muted">
                Review stock health, pricing, category, and customer feedback
                for the chosen SKU.
              </div>
            </div>
            <div className="button button-outline p-[6px_12px] text-[12px]">
              Open product
            </div>
          </div>

          <div className="detail-hero" id="detail-hero">
            <img
              className="detail-thumb"
              alt="Minimalist Smartwatch"
              data-aspect-ratio="1:1"
              data-query="minimalist smartwatch product shot on soft blue background, clean ecommerce photography, white and blue palette, square composition"
              src="https://storage.googleapis.com/banani-generated-images/generated-images/ab8976c0-8e48-4934-9105-d4d82c2744e5.jpg"
            />
            <div>
              <div className="detail-name">Minimalist Smartwatch</div>
              <div className="detail-sub">
                Wearables · SKU MP-SW-2048 · 4.8 rating from 1,284 reviews
              </div>
            </div>
          </div>

          <div className="detail-grid" id="detail-grid">
            <div className="mini-stat">
              <div className="mini-label">Remaining stock</div>
              <div className="mini-value">58 units</div>
            </div>
            <div className="mini-stat">
              <div className="mini-label">Total stock</div>
              <div className="mini-value">200 units</div>
            </div>
            <div className="mini-stat">
              <div className="mini-label">Price</div>
              <div className="mini-value">$199.00</div>
            </div>
            <div className="mini-stat">
              <div className="mini-label">Availability</div>
              <div className="mini-value">In stock</div>
            </div>
          </div>

          <div id="inventory-breakdown-section">
            <div className="panel-header mb-1">
              <div className="panel-header-left">
                <div className="section-title">Inventory breakdown</div>
                <div className="muted">
                  Current stock position across sellable, reserved, and sold
                  units.
                </div>
              </div>
              <span className="pill pill-success">29% remaining</span>
            </div>
            <div className="inventory-bars" id="inventory-bars">
              <div className="inventory-row">
                <div className="inventory-top">
                  <span className="inventory-label">Remaining</span>
                  <span className="inventory-value">58 units</span>
                </div>
                <div className="inventory-track">
                  <div className="inventory-fill remaining"></div>
                </div>
              </div>
              <div className="inventory-row">
                <div className="inventory-top">
                  <span className="inventory-label">Reserved</span>
                  <span className="inventory-value">36 units</span>
                </div>
                <div className="inventory-track">
                  <div className="inventory-fill reserved"></div>
                </div>
              </div>
              <div className="inventory-row">
                <div className="inventory-top">
                  <span className="inventory-label">Sold</span>
                  <span className="inventory-value">106 units</span>
                </div>
                <div className="inventory-track">
                  <div className="inventory-fill sold"></div>
                </div>
              </div>
            </div>
          </div>

          <div id="product-specs-section">
            <div className="panel-header mb-1">
              <div className="panel-header-left">
                <div className="section-title">Product details</div>
                <div className="muted">
                  Essential catalog fields used by merchandising and operations.
                </div>
              </div>
            </div>
            <div className="spec-list" id="spec-list">
              <div className="spec-row">
                <span className="spec-key">Category</span>
                <span className="spec-value">Tech</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Subcategory</span>
                <span className="spec-value">Wearables</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Unit cost</span>
                <span className="spec-value">$82.00</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Gross margin</span>
                <span className="spec-value">58.8%</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Availability status</span>
                <span className="spec-value">In stock</span>
              </div>
            </div>
          </div>

          <div id="product-activity-section">
            <div className="panel-header mb-1">
              <div className="panel-header-left">
                <div className="section-title">Recent product activity</div>
                <div className="muted">
                  Latest stock and merchandising events for this SKU.
                </div>
              </div>
            </div>
            <div className="activity-list" id="activity-list">
              <div className="activity-row">
                <div className="activity-left">
                  <div className="activity-title">Inventory sync completed</div>
                  <div className="activity-sub">
                    External API sync · 18 minutes ago
                  </div>
                </div>
                <div className="activity-value">+12 units</div>
              </div>
              <div className="activity-row">
                <div className="activity-left">
                  <div className="activity-title">Pricing rule applied</div>
                  <div className="activity-sub">
                    Summer wearables campaign · Today
                  </div>
                </div>
                <div className="activity-value">$199</div>
              </div>
              <div className="activity-row">
                <div className="activity-left">
                  <div className="activity-title">Rating trend updated</div>
                  <div className="activity-sub">
                    128 new reviews ingested this week
                  </div>
                </div>
                <div className="activity-value">4.8 ★</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Products;
