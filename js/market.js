// ShosshoSathi AI (Krishi AI) - Market Intelligence (Demonstration Data)

window.KrishiMarket = {
  filters: {
    variety: 'all',
    district: 'all',
    market: 'all',
    range: '30d'
  },
  chartInstance: null,

  render(container, app) {
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const records = window.KRISHI_DATA.marketRecords;

    const varieties = [...new Set(records.map((r) => r.variety))];
    const districts = [...new Set(records.map((r) => r.district))];
    const markets = [...new Set(
      records
        .filter((r) => this.filters.district === 'all' || r.district === this.filters.district)
        .map((r) => r.market)
    )];

    const filtered = records.filter((r) => {
      if (this.filters.variety !== 'all' && r.variety !== this.filters.variety) return false;
      if (this.filters.district !== 'all' && r.district !== this.filters.district) return false;
      if (this.filters.market !== 'all' && r.market !== this.filters.market) return false;
      return true;
    });

    const topCards = filtered.slice(0, 3);

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>📈 ${t('marketTitle')}</h2>
            <p>${t('marketSubtitle')}</p>
          </div>
          <span class="badge badge-yellow">${t('demoBadge')}</span>
        </div>

        <div class="disclaimer-box" role="note">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:2px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          <div>${t('marketDemoWarning')}</div>
        </div>

        <!-- Filters -->
        <div class="card">
          <div class="filters-bar">
            <div class="form-group" style="margin-bottom:0;">
              <label for="mktVarietyFilter">${t('filterVariety')}</label>
              <select id="mktVarietyFilter">
                <option value="all">${t('allOption')}</option>
                ${varieties
                  .map((v) => {
                    const rec = records.find((r) => r.variety === v);
                    return `<option value="${v}" ${this.filters.variety === v ? 'selected' : ''}>${isBn ? rec.varietyBn : v}</option>`;
                  })
                  .join('')}
              </select>
            </div>

            <div class="form-group" style="margin-bottom:0;">
              <label for="mktDistrictFilter">${t('filterDistrict')}</label>
              <select id="mktDistrictFilter">
                <option value="all">${t('allOption')}</option>
                ${districts
                  .map((d) => {
                    const rec = records.find((r) => r.district === d);
                    return `<option value="${d}" ${this.filters.district === d ? 'selected' : ''}>${isBn ? rec.districtBn : d}</option>`;
                  })
                  .join('')}
              </select>
            </div>

            <div class="form-group" style="margin-bottom:0;">
              <label for="mktMarketFilter">${t('filterMarket')}</label>
              <select id="mktMarketFilter">
                <option value="all">${t('allOption')}</option>
                ${markets
                  .map((m) => {
                    const rec = records.find((r) => r.market === m);
                    return `<option value="${m}" ${this.filters.market === m ? 'selected' : ''}>${isBn ? rec.marketBn : m}</option>`;
                  })
                  .join('')}
              </select>
            </div>

            <div class="form-group" style="margin-bottom:0;">
              <label for="mktRangeFilter">${t('filterRange')}</label>
              <select id="mktRangeFilter">
                <option value="7d" ${this.filters.range === '7d' ? 'selected' : ''}>${t('range7d')}</option>
                <option value="30d" ${this.filters.range === '30d' ? 'selected' : ''}>${t('range30d')}</option>
                <option value="90d" ${this.filters.range === '90d' ? 'selected' : ''}>${t('range90d')}</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Sample Price Cards -->
        ${
          topCards.length
            ? `
          <div class="grid-3">
            ${topCards
              .map((item) => {
                const perKg = (item.priceMaund / 40).toFixed(1);
                const trendBadge =
                  item.trend === 'up'
                    ? `<span class="badge badge-green">▲ ${item.changePct}</span>`
                    : item.trend === 'down'
                      ? `<span class="badge badge-red">▼ ${item.changePct}</span>`
                      : `<span class="badge badge-beige">● ${item.changePct}</span>`;
                return `
                  <div class="card card-hover">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                      <div>
                        <div style="font-size:0.78rem; color:var(--text-muted);">${isBn ? item.districtBn : item.district} • ${isBn ? item.marketBn : item.market}</div>
                        <h3 style="margin:4px 0 0; font-size:1.05rem; color:var(--green-900);">${isBn ? item.varietyBn : item.variety}</h3>
                      </div>
                      ${trendBadge}
                    </div>
                    <div style="margin-top:14px; display:flex; align-items:baseline; gap:8px;">
                      <span style="font-size:1.65rem; font-weight:700; color:var(--green-900);">৳${item.priceMaund}</span>
                      <span style="font-size:0.82rem; color:var(--text-muted);">/ ${isBn ? 'মণ (৪০ কেজি)' : 'maund (40kg)'}</span>
                    </div>
                    <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">
                      ≈ ৳${perKg} / ${isBn ? 'কেজি' : 'kg'} (${t('demoBadge')})
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `
            : ''
        }

        <!-- Chart.js Price Trend Chart -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📊 ${t('chartTitle')}</h3>
            <span class="badge badge-beige">${t('demoBadge')}</span>
          </div>
          <div class="chart-container">
            <canvas id="marketPriceChart"></canvas>
          </div>
        </div>

        <!-- Comparison Table -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📋 ${t('tableTitle')}</h3>
          </div>
          ${
            filtered.length
              ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>${t('thVariety')}</th>
                    <th>${t('thDistrict')}</th>
                    <th>${t('thMarket')}</th>
                    <th>${t('thPriceMaund')}</th>
                    <th>${t('thPriceKg')}</th>
                    <th>${t('thTrend')}</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map((item) => {
                      const perKg = (item.priceMaund / 40).toFixed(1);
                      const trendText =
                        item.trend === 'up'
                          ? `<span class="badge badge-green">▲ ${item.changePct}</span>`
                          : item.trend === 'down'
                            ? `<span class="badge badge-red">▼ ${item.changePct}</span>`
                            : `<span class="badge badge-beige">● ${item.changePct}</span>`;
                      return `
                        <tr>
                          <td><strong>${isBn ? item.varietyBn : item.variety}</strong></td>
                          <td>${isBn ? item.districtBn : item.district}</td>
                          <td>${isBn ? item.marketBn : item.market}</td>
                          <td>৳${item.priceMaund}</td>
                          <td>৳${perKg}</td>
                          <td>${trendText}</td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>
          `
              : `<div class="empty-state">${t('marketEmpty')}</div>`
          }
        </div>
      </div>
    `;

    this.bindEvents(container, app);
    this.renderChart(container, filtered, isBn);
  },

  bindEvents(container, app) {
    container.querySelector('#mktVarietyFilter').addEventListener('change', (e) => {
      this.filters.variety = e.target.value;
      this.render(container, app);
    });
    container.querySelector('#mktDistrictFilter').addEventListener('change', (e) => {
      this.filters.district = e.target.value;
      this.filters.market = 'all';
      this.render(container, app);
    });
    container.querySelector('#mktMarketFilter').addEventListener('change', (e) => {
      this.filters.market = e.target.value;
      this.render(container, app);
    });
    container.querySelector('#mktRangeFilter').addEventListener('change', (e) => {
      this.filters.range = e.target.value;
      this.render(container, app);
    });
  },

  renderChart(container, filtered, isBn) {
    const canvas = container.querySelector('#marketPriceChart');
    if (!canvas) return;

    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }

    if (typeof window.Chart === 'undefined') {
      canvas.parentElement.innerHTML = `<div class="empty-state">${
        isBn ? 'অফলাইনে চার্ট লাইব্রেরি লোড হয়নি, তবে উপরের সারণীতে নমুনা মূল্য দেখা যাচ্ছে।' : 'Chart library unavailable offline; see the sample price table below.'
      }</div>`;
      return;
    }

    const rangeKey =
      this.filters.range === '7d' ? 'history7d' : this.filters.range === '90d' ? 'history90d' : 'history30d';

    const labels =
      this.filters.range === '7d'
        ? ['D-6', 'D-5', 'D-4', 'D-3', 'D-2', 'D-1', 'Today']
        : this.filters.range === '90d'
          ? ['W1', 'W3', 'W5', 'W7', 'W9', 'W11', 'Now']
          : ['D-25', 'D-20', 'D-15', 'D-10', 'D-5', 'D-2', 'Today'];

    const palette = ['#174B35', '#3A8B58', '#E9B949', '#2E7D6B'];
    const series = (filtered.length ? filtered : window.KRISHI_DATA.marketRecords).slice(0, 4);

    this.chartInstance = new window.Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: series.map((item, idx) => ({
          label: `${isBn ? item.varietyBn : item.variety} (${isBn ? item.districtBn : item.district})`,
          data: item[rangeKey],
          borderColor: palette[idx % palette.length],
          backgroundColor: palette[idx % palette.length] + '22',
          borderWidth: 2.5,
          tension: 0.32,
          pointRadius: 4
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' }
        },
        scales: {
          y: {
            beginAtZero: false,
            ticks: {
              callback: (val) => '৳' + val
            }
          }
        }
      }
    });
  }
};
