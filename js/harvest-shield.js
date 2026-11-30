// ShosshoSathi AI (Krishi AI) - HarvestShield (Smart Harvest Decision Assistant)

window.KrishiHarvestShield = {
  defaults: {
    quantityKg: 2500,
    currentPrice: 33,
    storageCost: 4500,
    storageDays: 60,
    storageLossPct: 4,
    transportCost: 2200,
    futurePrice: 39
  },
  inputs: null,
  chartInstance: null,

  initInputs() {
    if (!this.inputs) {
      this.inputs = { ...this.defaults };
    }
  },

  calculate() {
    const i = this.inputs;
    const qty = Math.max(0, Number(i.quantityKg) || 0);
    const currP = Math.max(0, Number(i.currentPrice) || 0);
    const storCost = Math.max(0, Number(i.storageCost) || 0);
    const lossPct = Math.min(100, Math.max(0, Number(i.storageLossPct) || 0));
    const transCost = Math.max(0, Number(i.transportCost) || 0);
    const futP = Math.max(0, Number(i.futurePrice) || 0);

    // Scenario 1: Sell Now
    const sellNowRevenue = qty * currP;
    const sellNowNet = sellNowRevenue - transCost;

    // Scenario 2: Store and Sell Later
    const qtyAfterLoss = qty * (1 - lossPct / 100);
    const storeRevenue = qtyAfterLoss * futP;
    const storeExpenses = storCost + transCost;
    const storeNet = storeRevenue - storeExpenses;

    const diff = storeNet - sellNowNet;
    const winner = diff >= 0 ? 'store' : 'now';

    return {
      qty,
      lossPct,
      sellNowRevenue,
      transCost,
      sellNowNet,
      qtyAfterLoss,
      storeRevenue,
      storCost,
      storeExpenses,
      storeNet,
      diff,
      winner
    };
  },

  render(container, app) {
    this.initInputs();
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const res = this.calculate();
    const i = this.inputs;

    const explanation =
      res.winner === 'store'
        ? isBn
          ? `আপনার অনুমান অনুযায়ী ${i.storageDays} দিন সংরক্ষণ করলে ${res.lossPct}% ক্ষতি (প্রায় ${(res.qty - res.qtyAfterLoss).toFixed(0)} কেজি) ও ৳${res.storCost.toLocaleString()} সংরক্ষণ খরচ বাদ দিয়েও ৳${Math.abs(res.diff).toLocaleString(undefined, { maximumFractionDigits: 0 })} বেশি আনুমানিক নিট আয় হতে পারে।`
          : `Based on your assumptions, storing for ${i.storageDays} days yields an estimated ৳${Math.abs(res.diff).toLocaleString(undefined, { maximumFractionDigits: 0 })} higher net income even after accounting for ${res.lossPct}% storage loss and ৳${res.storCost.toLocaleString()} storage cost.`
        : isBn
          ? `আপনার দেওয়া অনুমানে সংরক্ষণ খরচ (৳${res.storCost.toLocaleString()}) ও ${res.lossPct}% ওজন/মান ক্ষতির কারণে এখনই বিক্রি করলে ৳${Math.abs(res.diff).toLocaleString(undefined, { maximumFractionDigits: 0 })} বেশি আনুমানিক নিট আয় থাকে।`
          : `Under your entered assumptions, storage cost (৳${res.storCost.toLocaleString()}) and ${res.lossPct}% loss outweigh the hypothetical price gain, leaving Sell Now ahead by an estimated ৳${Math.abs(res.diff).toLocaleString(undefined, { maximumFractionDigits: 0 })}.`;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>🛡️ ${t('hsTitle')}</h2>
            <p>${t('hsSubtitle')}</p>
          </div>
          <span class="badge badge-green">${isBn ? 'সিগনেচার টুল (আনুমানিক)' : 'Signature Tool (Estimates)'}</span>
        </div>

        <div class="disclaimer-box" role="note">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:2px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          <div>${t('hsDisclaimer')}</div>
        </div>

        <div class="grid-2">
          <!-- Inputs Form -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">📝 ${isBn ? 'ফসল ও খরচের তথ্য দিন' : 'Enter Harvest & Cost Assumptions'}</h3>
            </div>
            <form id="hsForm">
              <div class="form-row-2">
                <div class="form-group">
                  <label for="hsQty">${t('hsQty')}</label>
                  <input id="hsQty" type="number" min="1" step="10" value="${i.quantityKg}" required />
                </div>
                <div class="form-group">
                  <label for="hsCurrPrice">${t('hsCurrPrice')}</label>
                  <input id="hsCurrPrice" type="number" min="1" step="0.5" value="${i.currentPrice}" required />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label for="hsStorageCost">${t('hsStorageCost')}</label>
                  <input id="hsStorageCost" type="number" min="0" step="100" value="${i.storageCost}" required />
                </div>
                <div class="form-group">
                  <label for="hsStorageDays">${t('hsStorageDur')}</label>
                  <input id="hsStorageDays" type="number" min="1" step="1" value="${i.storageDays}" required />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label for="hsStorageLoss">${t('hsStorageLoss')}</label>
                  <input id="hsStorageLoss" type="number" min="0" max="100" step="0.5" value="${i.storageLossPct}" required />
                </div>
                <div class="form-group">
                  <label for="hsTransportCost">${t('hsTransportCost')}</label>
                  <input id="hsTransportCost" type="number" min="0" step="100" value="${i.transportCost}" required />
                </div>
              </div>

              <div class="form-group">
                <label for="hsFuturePrice">${t('hsFuturePrice')}</label>
                <input id="hsFuturePrice" type="number" min="1" step="0.5" value="${i.futurePrice}" required />
              </div>

              <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
                <button type="submit" class="btn btn-primary" style="flex:1;">${t('hsRecalc')}</button>
                <button type="button" id="hsResetBtn" class="btn btn-outline">${t('hsReset')}</button>
              </div>
            </form>
          </div>

          <!-- Chart & Explanation -->
          <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="card-header">
                <h3 class="card-title">📊 ${isBn ? 'আর্থিক তুলনা চার্ট (আনুমানিক)' : 'Scenario Comparison Chart (Estimate)'}</h3>
              </div>
              <div class="chart-container" style="height:240px;">
                <canvas id="hsComparisonChart"></canvas>
              </div>
            </div>
            <div class="decision-action-box" style="margin-top:16px;">
              <strong>${isBn ? 'সিদ্ধান্ত ব্যাখ্যা:' : 'Why this option performs better:'}</strong>
              <p style="margin:6px 0 0; color:var(--text-secondary);">${explanation}</p>
            </div>
          </div>
        </div>

        <!-- Side-by-Side Scenario Cards -->
        <div class="grid-2">
          <div class="scenario-card ${res.winner === 'now' ? 'winner' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <div style="display:flex; align-items:center; gap:10px;">
                <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <rect width="48" height="48" rx="14" fill="#FDF5DE"/>
                  <path d="M12 22h24l-3 14H15l-3-14Z" fill="#E9B949" stroke="#174B35" stroke-width="2"/>
                  <path d="M17 22l7-10 7 10" stroke="#174B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h3 style="margin:0; color:var(--green-900);">${t('hsSellNow')}</h3>
              </div>
              ${res.winner === 'now' ? `<span class="badge badge-green">${t('hsBestBadge')}</span>` : ''}
            </div>
            <div class="scenario-row">
              <span>${isBn ? 'মোট বিক্রয় আয়' : 'Total Revenue'} (${res.qty.toLocaleString()} kg)</span>
              <strong>৳${res.sellNowRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
            </div>
            <div class="scenario-row">
              <span>${isBn ? 'পরিবহন খরচ' : 'Transportation Expenses'}</span>
              <span>- ৳${res.transCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div class="scenario-row">
              <span>${isBn ? 'আনুমানিক নিট আয়' : 'Estimated Net Income'}</span>
              <span>৳${res.sellNowNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
          </div>

          <div class="scenario-card ${res.winner === 'store' ? 'winner' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <div style="display:flex; align-items:center; gap:10px;">
                <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <rect width="48" height="48" rx="14" fill="#E8F2E9"/>
                  <path d="M10 22L24 11l14 11v15H10V22Z" fill="#3A8B58" stroke="#174B35" stroke-width="2" stroke-linejoin="round"/>
                  <rect x="19" y="26" width="10" height="11" rx="2" fill="#E9B949"/>
                </svg>
                <h3 style="margin:0; color:var(--green-900);">${t('hsStoreLater')}</h3>
              </div>
              ${res.winner === 'store' ? `<span class="badge badge-green">${t('hsBestBadge')}</span>` : ''}
            </div>
            <div class="scenario-row">
              <span>${isBn ? 'ক্ষতি বাদে অবশিষ্ট পরিমাণ' : 'Est. Quantity After Loss'}</span>
              <strong>${res.qtyAfterLoss.toLocaleString(undefined, { maximumFractionDigits: 1 })} kg</strong>
            </div>
            <div class="scenario-row">
              <span>${isBn ? 'সম্ভাব্য ভবিষ্যৎ আয়' : 'Expected Revenue (Hypothetical Price)'}</span>
              <strong>৳${res.storeRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
            </div>
            <div class="scenario-row">
              <span>${isBn ? 'সংরক্ষণ ও পরিবহন খরচ' : 'Storage + Transportation Expenses'}</span>
              <span>- ৳${res.storeExpenses.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div class="scenario-row">
              <span>${isBn ? 'আনুমানিক নিট আয়' : 'Estimated Net Income'}</span>
              <span>৳${res.storeNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container, app);
    this.renderChart(container, res, isBn);
  },

  bindEvents(container, app) {
    container.querySelector('#hsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.inputs = {
        quantityKg: parseFloat(container.querySelector('#hsQty').value) || 0,
        currentPrice: parseFloat(container.querySelector('#hsCurrPrice').value) || 0,
        storageCost: parseFloat(container.querySelector('#hsStorageCost').value) || 0,
        storageDays: parseFloat(container.querySelector('#hsStorageDays').value) || 1,
        storageLossPct: parseFloat(container.querySelector('#hsStorageLoss').value) || 0,
        transportCost: parseFloat(container.querySelector('#hsTransportCost').value) || 0,
        futurePrice: parseFloat(container.querySelector('#hsFuturePrice').value) || 0
      };
      this.render(container, app);
      app.showToast(app.state.language === 'bn' ? 'হিসাব হালনাগাদ হয়েছে' : 'Comparison recalculated');
    });

    container.querySelector('#hsResetBtn').addEventListener('click', () => {
      this.inputs = { ...this.defaults };
      this.render(container, app);
    });
  },

  renderChart(container, res, isBn) {
    const canvas = container.querySelector('#hsComparisonChart');
    if (!canvas || typeof window.Chart === 'undefined') return;

    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }

    this.chartInstance = new window.Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: isBn ? ['এখনই বিক্রি', 'সংরক্ষণ ও পরে বিক্রি'] : ['Sell Now', 'Store & Sell Later'],
        datasets: [
          {
            label: isBn ? 'মোট আয় (৳)' : 'Revenue (৳)',
            data: [Math.round(res.sellNowRevenue), Math.round(res.storeRevenue)],
            backgroundColor: '#3A8B58',
            borderRadius: 6
          },
          {
            label: isBn ? 'মোট খরচ (৳)' : 'Expenses (৳)',
            data: [Math.round(res.transCost), Math.round(res.storeExpenses)],
            backgroundColor: '#E9B949',
            borderRadius: 6
          },
          {
            label: isBn ? 'আনুমানিক নিট আয় (৳)' : 'Est. Net Income (৳)',
            data: [Math.round(res.sellNowNet), Math.round(res.storeNet)],
            backgroundColor: '#174B35',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (v) => '৳' + v.toLocaleString() }
          }
        }
      }
    });
  }
};
