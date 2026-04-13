import { Icon } from '@iconify/react';
import "./customers.css"

const Customers = () => {
  return (
      <div className="content-shell" id="content-shell">
        <div className="page-header" id="page-header">
          <div className="page-header-left">
            <h1 className="page-title">Customers</h1>
            <div className="page-subtitle">
              Track high-value customers and review the products they purchased in
              a split-view workspace.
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
              VIP Segment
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
              Export Customers
            </div>
          </div>
        </div>
  
        <div className="stats-grid" id="customer-kpis">
          <div className="card stat-card" data-media-type="banani-button">
            <div className="stat-top">
              <span className="stat-label">High-Value Customers</span>
              <div className="flex items-center justify-center mutedForeground w-4 h-4">
                <Icon icon="lucide:crown" className="text-[16px] text-inherit" />
              </div>
            </div>
            <div className="stat-value">184</div>
            <div className="stat-foot">
              <span className="pill pill-success">
                <span className="dot"></span>+12.8%
              </span>
              <span className="muted">above last month</span>
            </div>
          </div>
          <div className="card stat-card" data-media-type="banani-button">
            <div className="stat-top">
              <span className="stat-label">VIP Revenue Share</span>
              <div className="flex items-center justify-center mutedForeground w-4 h-4">
                <Icon icon="lucide:wallet" className="text-[16px] text-inherit" />
              </div>
            </div>
            <div className="stat-value">61%</div>
            <div className="stat-foot">
              <span className="pill pill-success">
                <span className="dot"></span>+$18.4k
              </span>
              <span className="muted">from repeat buyers</span>
            </div>
          </div>
          <div className="card stat-card" data-media-type="banani-button">
            <div className="stat-top">
              <span className="stat-label">Avg. Lifetime Value</span>
              <div className="flex items-center justify-center mutedForeground w-4 h-4">
                <Icon
                  icon="lucide:badge-dollar-sign"
                  className="text-[16px] text-inherit"
                />
              </div>
            </div>
            <div className="stat-value">$1,482</div>
            <div className="stat-foot">
              <span className="pill pill-success">
                <span className="dot"></span>+9.4%
              </span>
              <span className="muted">top cohort avg.</span>
            </div>
          </div>
          <div className="card stat-card" data-media-type="banani-button">
            <div className="stat-top">
              <span className="stat-label">Repeat Purchase Rate</span>
              <div className="flex items-center justify-center mutedForeground w-4 h-4">
                <Icon
                  icon="lucide:refresh-cw"
                  className="text-[16px] text-inherit"
                />
              </div>
            </div>
            <div className="stat-value">42.6%</div>
            <div className="stat-foot">
              <span className="pill pill-warning">
                <span className="dot"></span>3 segments
              </span>
              <span className="muted">need reactivation</span>
            </div>
          </div>
        </div>
  
        <div className="customers-layout" id="customers-layout">
          <section className="card panel" id="customer-list-panel">
            <div className="panel-header">
              <div className="panel-header-left">
                <div className="section-title">Top customer accounts</div>
                <div className="muted">
                  Prioritized by lifetime value and recent order frequency.
                </div>
              </div>
              <div
                className="button button-outline p-[6px_12px] text-[12px]"
                data-media-type="banani-button"
              >
                Last 90 days
              </div>
            </div>
  
            <div className="toolbar" id="customer-filters">
              <div className="filter-chip active" data-media-type="banani-button">
                Highest LTV
              </div>
              <div className="filter-chip" data-media-type="banani-button">
                Repeat buyers
              </div>
              <div className="filter-chip" data-media-type="banani-button">
                New VIPs
              </div>
              <div className="filter-chip" data-media-type="banani-button">
                Needs follow-up
              </div>
            </div>
  
            <div className="customer-list" id="customer-list">
              <div
                className="customer-row active"
                data-media-type="banani-button"
                id="customer-row-emma"
              >
                <div className="customer-main">
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F25-35%2FNorth%20American%2F4"
                    className="customer-avatar"
                    alt="Emma Wilson"
                  />
                  <div className="customer-copy">
                    <div className="customer-name">Emma Wilson</div>
                    <div className="customer-meta">
                      emma.wilson@marketpulse.co · 8 orders this quarter
                    </div>
                  </div>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">$4,820</span>
                  <span className="metric-label">Lifetime value</span>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">Jun 18</span>
                  <span className="metric-label">Last purchase</span>
                </div>
                <div className="flex justify-end">
                  <span className="pill pill-success">VIP</span>
                </div>
              </div>
  
              <div
                className="customer-row"
                data-media-type="banani-button"
                id="customer-row-daniel"
              >
                <div className="customer-main">
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar%2Fmale%2F35-50%2FEuropean%2F5"
                    className="customer-avatar"
                    alt="Daniel Moore"
                  />
                  <div className="customer-copy">
                    <div className="customer-name">Daniel Moore</div>
                    <div className="customer-meta">
                      daniel.moore@marketpulse.co · 6 orders this quarter
                    </div>
                  </div>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">$3,960</span>
                  <span className="metric-label">Lifetime value</span>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">Jun 15</span>
                  <span className="metric-label">Last purchase</span>
                </div>
                <div className="flex justify-end">
                  <span className="pill pill-success">VIP</span>
                </div>
              </div>
  
              <div
                className="customer-row"
                data-media-type="banani-button"
                id="customer-row-priya"
              >
                <div className="customer-main">
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F25-35%2FSouth%20Asian%2F2"
                    className="customer-avatar"
                    alt="Priya Kapoor"
                  />
                  <div className="customer-copy">
                    <div className="customer-name">Priya Kapoor</div>
                    <div className="customer-meta">
                      priya.kapoor@marketpulse.co · 5 orders this quarter
                    </div>
                  </div>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">$3,410</span>
                  <span className="metric-label">Lifetime value</span>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">Jun 11</span>
                  <span className="metric-label">Last purchase</span>
                </div>
                <div className="flex justify-end">
                  <span className="pill pill-muted">Loyal</span>
                </div>
              </div>
  
              <div
                className="customer-row"
                data-media-type="banani-button"
                id="customer-row-miguel"
              >
                <div className="customer-main">
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar%2Fmale%2F25-35%2FHispanic%2F3"
                    className="customer-avatar"
                    alt="Miguel Torres"
                  />
                  <div className="customer-copy">
                    <div className="customer-name">Miguel Torres</div>
                    <div className="customer-meta">
                      miguel.torres@marketpulse.co · 4 orders this quarter
                    </div>
                  </div>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">$2,980</span>
                  <span className="metric-label">Lifetime value</span>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">Jun 09</span>
                  <span className="metric-label">Last purchase</span>
                </div>
                <div className="flex justify-end">
                  <span className="pill pill-warning">At risk</span>
                </div>
              </div>
  
              <div
                className="customer-row"
                data-media-type="banani-button"
                id="customer-row-aiko"
              >
                <div className="customer-main">
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F18-25%2FEast%20Asian%2F6"
                    className="customer-avatar"
                    alt="Aiko Tanaka"
                  />
                  <div className="customer-copy">
                    <div className="customer-name">Aiko Tanaka</div>
                    <div className="customer-meta">
                      aiko.tanaka@marketpulse.co · 4 orders this quarter
                    </div>
                  </div>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">$2,745</span>
                  <span className="metric-label">Lifetime value</span>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">Jun 04</span>
                  <span className="metric-label">Last purchase</span>
                </div>
                <div className="flex justify-end">
                  <span className="pill pill-muted">Rising</span>
                </div>
              </div>
  
              <div
                className="customer-row"
                data-media-type="banani-button"
                id="customer-row-noah"
              >
                <div className="customer-main">
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar%2Fmale%2F25-35%2FNorth%20American%2F7"
                    className="customer-avatar"
                    alt="Noah Brooks"
                  />
                  <div className="customer-copy">
                    <div className="customer-name">Noah Brooks</div>
                    <div className="customer-meta">
                      noah.brooks@marketpulse.co · 3 orders this quarter
                    </div>
                  </div>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">$2,610</span>
                  <span className="metric-label">Lifetime value</span>
                </div>
                <div className="metric-stack">
                  <span className="metric-value">May 30</span>
                  <span className="metric-label">Last purchase</span>
                </div>
                <div className="flex justify-end">
                  <span className="pill pill-warning">At risk</span>
                </div>
              </div>
            </div>
          </section>
  
          <aside className="card detail-card" id="customer-detail-panel">
            <div className="panel-header">
              <div className="panel-header-left">
                <div className="section-title">Selected customer</div>
                <div className="muted">
                  Click a customer name to inspect purchase details.
                </div>
              </div>
              <div
                className="button button-outline p-[6px_12px] text-[12px]"
                data-media-type="banani-button"
              >
                Open profile
              </div>
            </div>
  
            <div className="detail-hero" id="detail-hero">
              <img
                src="https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F25-35%2FNorth%20American%2F4"
                className="detail-avatar"
                alt="Emma Wilson"
              />
              <div>
                <div className="detail-name">Emma Wilson</div>
                <div className="detail-sub">
                  VIP customer · San Francisco, CA · Last active 2h ago
                </div>
              </div>
            </div>
  
            <div className="detail-grid" id="detail-grid">
              <div className="mini-stat">
                <div className="mini-label">Total spent</div>
                <div className="mini-value">$4,820</div>
              </div>
              <div className="mini-stat">
                <div className="mini-label">Orders placed</div>
                <div className="mini-value">18</div>
              </div>
              <div className="mini-stat">
                <div className="mini-label">Average order</div>
                <div className="mini-value">$268</div>
              </div>
              <div className="mini-stat">
                <div className="mini-label">Return rate</div>
                <div className="mini-value">1.1%</div>
              </div>
            </div>
  
            <div id="purchased-items-section">
              <div className="panel-header mb-1">
                <div className="panel-header-left">
                  <div className="section-title">Purchased items</div>
                  <div className="muted">
                    Most recent products with quantity and price.
                  </div>
                </div>
                <span className="pill pill-success">5 recent items</span>
              </div>
              <div className="items-list" id="purchased-items-list">
                <div className="item-row">
                  <div>
                    <div className="item-name">Minimalist Smartwatch</div>
                    <div className="item-meta">Order #MP-2048 · Jun 18</div>
                  </div>
                  <div className="item-qty">Qty 1</div>
                  <div className="item-price">$199.00</div>
                </div>
                <div className="item-row">
                  <div>
                    <div className="item-name">
                      Wireless Noise-Canceling Headphones
                    </div>
                    <div className="item-meta">Order #MP-2048 · Jun 18</div>
                  </div>
                  <div className="item-qty">Qty 2</div>
                  <div className="item-price">$498.00</div>
                </div>
                <div className="item-row">
                  <div>
                    <div className="item-name">Running Sneakers Pro</div>
                    <div className="item-meta">Order #MP-1981 · Jun 02</div>
                  </div>
                  <div className="item-qty">Qty 1</div>
                  <div className="item-price">$145.00</div>
                </div>
                <div className="item-row">
                  <div>
                    <div className="item-name">Aura Wireless Charger</div>
                    <div className="item-meta">Order #MP-1927 · May 24</div>
                  </div>
                  <div className="item-qty">Qty 3</div>
                  <div className="item-price">$177.00</div>
                </div>
                <div className="item-row">
                  <div>
                    <div className="item-name">Leather Travel Case</div>
                    <div className="item-meta">Order #MP-1840 · May 10</div>
                  </div>
                  <div className="item-qty">Qty 1</div>
                  <div className="item-price">$86.00</div>
                </div>
              </div>
            </div>
  
            <div id="order-history-section">
              <div className="panel-header mb-1">
                <div className="panel-header-left">
                  <div className="section-title">Recent order summary</div>
                  <div className="muted">
                    Latest transactions from this customer.
                  </div>
                </div>
              </div>
              <div className="timeline" id="order-history-list">
                <div className="timeline-row">
                  <div className="timeline-left">
                    <div className="timeline-title">
                      Order #MP-2048 · Delivered
                    </div>
                    <div className="timeline-sub">3 items · Paid with Stripe</div>
                  </div>
                  <div className="timeline-value">$697.00</div>
                </div>
                <div className="timeline-row">
                  <div className="timeline-left">
                    <div className="timeline-title">
                      Order #MP-1981 · Delivered
                    </div>
                    <div className="timeline-sub">1 item · Paid with PayPal</div>
                  </div>
                  <div className="timeline-value">$145.00</div>
                </div>
                <div className="timeline-row">
                  <div className="timeline-left">
                    <div className="timeline-title">
                      Order #MP-1927 · Delivered
                    </div>
                    <div className="timeline-sub">
                      3 items · Paid with Shopify Payments
                    </div>
                  </div>
                  <div className="timeline-value">$177.00</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
}

export default Customers