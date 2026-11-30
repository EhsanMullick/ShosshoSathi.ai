// ShosshoSathi AI (Krishi AI) - Farmer Profit Calculator

window.KrishiProfit = {
  inputs: null,
  chartInstance: null,

  initInputs(app) {
    if (!this.inputs) {
      this.inputs = {
        landSize: app.state.profile.farmSize || 2.5,
        seedCost: 4200,
        fertilizerCost: 11500,
        irrigationCost: 9000,
        labourCost: 18500,
        pesticideCost: 3500,
        transportCost: 2800,
        expectedProductionKg: 4500,
        sellingPricePerKg: 34
      };
    }
  },

  calculate() {
    const i = this.inputs;
    const totalExpenses =
      (Number(i.seedCost) || 0) +
      (Number(i.fertilizerCost) || 0) +
      (Number(i.irrigationCost) || 0) +
      (Number(i.labourCost) || 0) +
      (Number(i.pesticideCost) || 0) +
      (Number(i.transportCost) || 0);

    const qty = Math.max(0, Number(i.expectedProductionKg) || 0);
    const price = Math.max(0, Number(i.sellingPricePerKg) || 0);
    const expectedRevenue = qty * price;
    const netProfit = expectedRevenue - totalExpenses;
    const costPerKg = qty > 0 ? totalExpenses / qty : 0;
    const marginPct = expectedRevenue > 0 ? (netProfit / expectedRevenue) * 100 : 0;

    return { totalExpenses, expectedRevenue, netProfit, costPerKg, marginPct };
  },

  render(container, app) {
    this.initInputs(app);
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const i = this.inputs;
    const res = this.calculate();

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>🧮 ${t('profitTitle')}</h2>
            <p>${t('profitSubtitle')}</p>
          </div>
          <span class="badge badge-beige">${isBn ? 'আনুমানিক হিসাব' : 'Estimate Tool'}</span>
        </div>

        <div class="grid-2">
          <!-- Cost & Yield Inputs -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">📋 ${isBn ? 'খরচ ও উৎপাদনের তথ্য' : 'Expenses & Expected Yield'}</h3>
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label for="pcLand">${t('labelFarmSize')} (${t('acresUnit')})</label>
                <input id="pcLand" data-pc="landSize" type="number" step="0.1" min="0.1" value="${i.landSize}" />
              </div>
              <div class="form-group">
                <label for="pcSeed">${isBn ? 'বীজের খরচ (৳)' : 'Seed Cost (৳)'}</label>
                <input id="pcSeed" data-pc="seedCost" type="number" min="0" step="100" value="${i.seedCost}" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="pcFert">${isBn ? 'সারের খরচ (৳)' : 'Fertilizer Cost (৳)'}</label>
                <input id="pcFert" data-pc="fertilizerCost" type="number" min="0" step="100" value="${i.fertilizerCost}" />
              </div>
              <div class="form-group">
                <label for="pcIrr">${isBn ? 'সেচ খরচ (৳)' : 'Irrigation Cost (৳)'}</label>
                <input id="pcIrr" data-pc="irrigationCost" type="number" min="0" step="100" value="${i.irrigationCost}" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="pcLab">${isBn ? 'শ্রমিক মজুরি (৳)' : 'Labour Cost (৳)'}</label>
                <input id="pcLab" data-pc="labourCost" type="number" min="0" step="100" value="${i.labourCost}" />
              </div>
              <div class="form-group">
                <label for="pcPest">${isBn ? 'বালাইনাশক খরচ (৳)' : 'Pesticide Cost (৳)'}</label>
                <input id="pcPest" data-pc="pesticideCost" type="number" min="0" step="100" value="${i.pesticideCost}" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="pcTrans">${isBn ? 'পরিবহন খরচ (৳)' : 'Transportation Cost (৳)'}</label>
                <input id="pcTrans" data-pc="transportCost" type="number" min="0" step="100" value="${i.transportCost}" />
              </div>
              <div class="form-group">
                <label for="pcProd">${isBn ? 'সম্ভাব্য উৎপাদন (কেজি)' : 'Expected Production (kg)'}</label>
                <input id="pcProd" data-pc="expectedProductionKg" type="number" min="0" step="50" value="${i.expectedProductionKg}" />
              </div>
            </div>

            <div class="form-group">
              <label for="pcPrice">${isBn ? 'সম্ভাব্য বিক্রয়মূল্য (টাকা/কেজি)' : 'Expected Selling Price (BDT/kg)'}</label>
              <input id="pcPrice" data-pc="sellingPricePerKg" type="number" min="0" step="0.5" value="${i.sellingPricePerKg}" />
            </div>
          </div>

          <!-- Automatic Calculation Summary -->
          <div class="stack-lg">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">💰 ${isBn ? 'আয়-ব্যয় সারসংক্ষেপ' : 'Financial Summary'}</h3>
              </div>
              <div class="metric-grid" id="profitMetrics">
                <div class="metric-box">
                  <div class="metric-label">${isBn ? 'মোট উৎপাদন খরচ' : 'Total Farming Expenses'}</div>
                  <div class="metric-value" id="pcTotalExp">৳${res.totalExpenses.toLocaleString()}</div>
                </div>
                <div class="metric-box">
                  <div class="metric-label">${isBn ? 'সম্ভাব্য মোট আয়' : 'Expected Revenue'}</div>
                  <div class="metric-value" id="pcTotalRev">৳${res.expectedRevenue.toLocaleString()}</div>
                </div>
                <div class="metric-box">
                  <div class="metric-label">${isBn ? 'আনুমানিক নিট লাভ/ক্ষতি' : 'Estimated Net Profit'}</div>
                  <div class="metric-value" id="pcNetProfit" style="color:${res.netProfit >= 0 ? 'var(--green-900)' : 'var(--danger-text)'};">
                    ৳${res.netProfit.toLocaleString()}
                  </div>
                </div>
                <div class="metric-box">
                  <div class="metric-label">${isBn ? 'প্রতি কেজি উৎপাদন খরচ' : 'Cost per kg'}</div>
                  <div class="metric-value" id="pcCostPerKg">৳${res.costPerKg.toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <h3 class="card-title">📊 ${isBn ? 'খরচ বিভাজন চার্ট' : 'Expense Breakdown'}</h3>
              </div>
              <div class="chart-container" style="height:240px;">
                <canvas id="profitChart"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-pc]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.getAttribute('data-pc');
        this.inputs[key] = parseFloat(input.value) || 0;
        this.updateOutputs(container, isBn);
      });
    });

    this.renderChart(container, isBn);
  },

  updateOutputs(container, isBn) {
    const res = this.calculate();
    container.querySelector('#pcTotalExp').textContent = `৳${res.totalExpenses.toLocaleString()}`;
    container.querySelector('#pcTotalRev').textContent = `৳${res.expectedRevenue.toLocaleString()}`;
    const netEl = container.querySelector('#pcNetProfit');
    netEl.textContent = `৳${res.netProfit.toLocaleString()}`;
    netEl.style.color = res.netProfit >= 0 ? 'var(--green-900)' : 'var(--danger-text)';
    container.querySelector('#pcCostPerKg').textContent = `৳${res.costPerKg.toFixed(2)}`;
    this.renderChart(container, isBn);
  },

  renderChart(container, isBn) {
    const canvas = container.querySelector('#profitChart');
    if (!canvas || typeof window.Chart === 'undefined') return;

    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }

    const i = this.inputs;
    this.chartInstance = new window.Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: isBn
          ? ['বীজ', 'সার', 'সেচ', 'শ্রমিক', 'বালাইনাশক', 'পরিবহন']
          : ['Seed', 'Fertilizer', 'Irrigation', 'Labour', 'Pesticide', 'Transport'],
        datasets: [
          {
            data: [i.seedCost, i.fertilizerCost, i.irrigationCost, i.labourCost, i.pesticideCost, i.transportCost],
            backgroundColor: ['#174B35', '#3A8B58', '#68B684', '#E9B949', '#D97706', '#8D9E93']
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'right' } }
      }
    });
  }
};
