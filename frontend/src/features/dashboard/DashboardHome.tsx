import { Icon } from "@iconify/react";

const DashboardHome = () => {
  return (
    <main className="main-content">
      {/* <!-- Topbar --> */}
      <header className="topbar">
        <div className="search-bar" data-media-type="banani-button">
          <div className="flex items-center justify-center w-4 h-4">
            <Icon
              icon="lucide:search"
              className="text-[16px] mutedForeground"
            />
          </div>
          <span className="search-text">
            Search orders, products, or customers...
          </span>
        </div>
        <div className="topbar-actions">
          <div className="icon-button" data-media-type="banani-button">
            <div className="flex items-center justify-center w-4.5 h-4.5">
              <Icon icon="lucide:bell" className="text-[18px] text-inherit" />
            </div>
          </div>
        </div>
      </header>

      {/* <!-- Dashboard Content --> */}
      <div className="dashboard-content">
        {/* <!-- Header row --> */}
        <div className="page-header">
          <h1 className="page-title">Overview</h1>
          <div className="page-actions">
            <div
              className="button button-outline"
              data-media-type="banani-button"
            >
              <div className="flex items-center justify-center w-4 h-4">
                <Icon
                  icon="lucide:calendar"
                  className="text-[16px] text-inherit"
                />
              </div>
              Jan 1, 2024 - Jan 31, 2024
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
              Export Report
            </div>
          </div>
        </div>

        {/* <!-- KPIs --> */}
        <div className="kpi-grid">
          <div className="card" data-media-type="banani-button">
            <div className="card-header">
              <span className="card-title">Total Revenue</span>
              <div className="card-icon flex items-center justify-center w-4 h-4">
                <Icon
                  icon="lucide:dollar-sign"
                  className="text-[16px] text-inherit"
                />
              </div>
            </div>
            <div className="card-value">$45,231.89</div>
            <div className="card-trend">
              <span className="trend-up">
                <div className="flex items-center justify-center w-3 h-3">
                  <Icon
                    icon="lucide:trending-up"
                    className="text-[12px] text-inherit"
                  />
                </div>
                20.1%
              </span>
              <span className="trend-neutral">from last month</span>
            </div>
          </div>

          <div className="card" data-media-type="banani-button">
            <div className="card-header">
              <span className="card-title">Active Users</span>
              <div className="card-icon flex items-center justify-center w-4 h-4">
                <Icon
                  icon="lucide:users"
                  className="text-[16px] text-inherit"
                />
              </div>
            </div>
            <div className="card-value">+2,350</div>
            <div className="card-trend">
              <span className="trend-up">
                <div className="flex items-center justify-center w-3 h-3">
                  <Icon
                    icon="lucide:trending-up"
                    className="text-[12px] text-inherit"
                  />
                </div>
                12.4%
              </span>
              <span className="trend-neutral">from last month</span>
            </div>
          </div>

          <div className="card" data-media-type="banani-button">
            <div className="card-header">
              <span className="card-title">Total Orders</span>
              <div className="card-icon flex items-center justify-center w-4 h-4">
                <Icon
                  icon="lucide:credit-card"
                  className="text-[16px] text-inherit"
                />
              </div>
            </div>
            <div className="card-value">12,234</div>
            <div className="card-trend">
              <span className="trend-up">
                <div className="flex items-center justify-center w-3 h-3">
                  <Icon
                    icon="lucide:trending-up"
                    className="text-[12px] text-inherit"
                  />
                </div>
                19.0%
              </span>
              <span className="trend-neutral">from last month</span>
            </div>
          </div>

          <div className="card" data-media-type="banani-button">
            <div className="card-header">
              <span className="card-title">Conversion Rate</span>
              <div className="card-icon flex items-center justify-center w-4 h-4">
                <Icon
                  icon="lucide:activity"
                  className="text-[16px] text-inherit"
                />
              </div>
            </div>
            <div className="card-value">3.24%</div>
            <div className="card-trend">
              <span className="trend-down">
                <div className="flex items-center justify-center w-3 h-3">
                  <Icon
                    icon="lucide:trending-down"
                    className="text-[12px] text-inherit"
                  />
                </div>
                -0.4%
              </span>
              <span className="trend-neutral">from last month</span>
            </div>
          </div>
        </div>

        {/* <!-- Main Charts Grid --> */}
        <div className="content-grid">
          {/* <!-- Revenue Chart --> */}
          <div className="card">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-semibold colorForeground">
                  Revenue Overview
                </h3>
                <p className="text-sm mt-1 mutedForeground">
                  Monthly recurring revenue over the year.
                </p>
              </div>
              <div className="button button-outline p-[6px_12px] text-[12px]">
                This Year
              </div>
            </div>
            <div className="chart-area">
              <div className="bar-group">
                <div className="bar opacity-60 h-[35%]"></div>
                <span className="bar-label">Jan</span>
              </div>
              <div className="bar-group">
                <div className="bar opacity-60 h-[45%]"></div>
                <span className="bar-label">Feb</span>
              </div>
              <div className="bar-group">
                <div className="bar opacity-60 h-[40%]"></div>
                <span className="bar-label">Mar</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[60%] opacity-70"></div>
                <span className="bar-label">Apr</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[55%] opacity-70"></div>
                <span className="bar-label">May</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[75%] opacity-80"></div>
                <span className="bar-label">Jun</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[80%] opacity-90"></div>
                <span className="bar-label">Jul</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[65%] opacity-80"></div>
                <span className="bar-label">Aug</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[90%] opacity-90"></div>
                <span className="bar-label">Sep</span>
              </div>
              <div className="bar-group">
                <div className="bar h-full opacity-100"></div>
                <span className="bar-label">Oct</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[85%] opacity-90"></div>
                <span className="bar-label">Nov</span>
              </div>
              <div className="bar-group">
                <div className="bar h-[95%] opacity-100"></div>
                <span className="bar-label">Dec</span>
              </div>
            </div>
          </div>

          {/* <!-- Traffic Sources --> */}
          <div className="card">
            <div>
              <h3 className="text-base font-semibold colorForeground">
                Traffic Sources
              </h3>
              <p className="text-sm mt-1 mutedForeground">
                Where your visitors are coming from.
              </p>
            </div>
            <div className="list-group mt-6">
              <div className="list-item" data-media-type="banani-button">
                <div className="list-item-left">
                  <div className="list-icon-wrap">
                    <div className="flex items-center justify-center w-5 h-5">
                      <Icon
                        icon="lucide:globe"
                        className="text-[20px] text-inherit"
                      />
                    </div>
                  </div>
                  <div className="list-text">
                    <h4>Organic Search</h4>
                    <p>45% of total traffic</p>
                  </div>
                </div>
                <span className="list-value">12.5k</span>
              </div>

              <div className="list-item" data-media-type="banani-button">
                <div className="list-item-left">
                  <div className="list-icon-wrap">
                    <div className="flex items-center justify-center w-5 h-5">
                      <Icon
                        icon="lucide:share-2"
                        className="text-[20px] text-inherit"
                      />
                    </div>
                  </div>
                  <div className="list-text">
                    <h4>Social Media</h4>
                    <p>30% of total traffic</p>
                  </div>
                </div>
                <span className="list-value">8.2k</span>
              </div>

              <div className="list-item" data-media-type="banani-button">
                <div className="list-item-left">
                  <div className="list-icon-wrap">
                    <div className="flex items-center justify-center w-5 h-5">
                      <Icon
                        icon="lucide:mail"
                        className="text-[20px] text-inherit"
                      />
                    </div>
                  </div>
                  <div className="list-text">
                    <h4>Email Marketing</h4>
                    <p>15% of total traffic</p>
                  </div>
                </div>
                <span className="list-value">4.1k</span>
              </div>

              <div className="list-item" data-media-type="banani-button">
                <div className="list-item-left">
                  <div className="list-icon-wrap">
                    <div className="flex items-center justify-center w-5 h-5">
                      <Icon
                        icon="lucide:link"
                        className="text-[20px] text-inherit"
                      />
                    </div>
                  </div>
                  <div className="list-text">
                    <h4>Referrals</h4>
                    <p>10% of total traffic</p>
                  </div>
                </div>
                <span className="list-value">2.7k</span>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Top Products Table --> */}
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-[16px] font-semibold text-card-foreground">
                Top Performing Products
              </h3>
              <p className="text-[13px] mutedForeground mt-1">
                Best selling items this month based on revenue.
              </p>
            </div>
            <div className="button button-outline p-[6px_12px] text-[12px]">
              View All
            </div>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Price</th>
                  <th>Sales</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                <tr data-media-type="banani-button">
                  <td>
                    <div className="product-cell">
                      <img
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&amp;w=200&amp;auto=format&amp;fit=crop"
                        alt="Product"
                        className="product-img"
                      />
                      <span className="font-medium">Minimalist Smartwatch</span>
                    </div>
                  </td>
                  <td className="mutedForeground">Electronics</td>
                  <td>
                    <span className="status-badge status-success">
                      In Stock
                    </span>
                  </td>
                  <td>$199.00</td>
                  <td>423</td>
                  <td className="font-semibold">$84,177.00</td>
                </tr>
                <tr data-media-type="banani-button">
                  <td>
                    <div className="product-cell">
                      <img
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&amp;w=200&amp;auto=format&amp;fit=crop"
                        alt="Product"
                        className="product-img"
                      />
                      <span className="font-medium">
                        Wireless Noise-Canceling Headphones
                      </span>
                    </div>
                  </td>
                  <td className="mutedForeground">Audio</td>
                  <td>
                    <span className="status-badge status-warning">
                      Low Stock
                    </span>
                  </td>
                  <td>$249.00</td>
                  <td>385</td>
                  <td className="font-semibold">$95,865.00</td>
                </tr>
                <tr data-media-type="banani-button">
                  <td>
                    <div className="product-cell">
                      <img
                        src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&amp;w=200&amp;auto=format&amp;fit=crop"
                        alt="Product"
                        className="product-img"
                      />
                      <span className="font-medium">
                        Polaroid Instant Camera
                      </span>
                    </div>
                  </td>
                  <td className="mutedForeground">Photography</td>
                  <td>
                    <span className="status-badge status-success">
                      In Stock
                    </span>
                  </td>
                  <td>$120.00</td>
                  <td>210</td>
                  <td className="font-semibold">$25,200.00</td>
                </tr>
                <tr data-media-type="banani-button">
                  <td>
                    <div className="product-cell">
                      <img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&amp;w=200&amp;auto=format&amp;fit=crop"
                        alt="Product"
                        className="product-img"
                      />
                      <span className="font-medium">Running Sneakers Pro</span>
                    </div>
                  </td>
                  <td className="mutedForeground">Footwear</td>
                  <td>
                    <span className="status-badge status-success">
                      In Stock
                    </span>
                  </td>
                  <td>$145.00</td>
                  <td>156</td>
                  <td className="font-semibold">$22,620.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default DashboardHome;
