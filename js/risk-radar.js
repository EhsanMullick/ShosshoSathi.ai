// ShosshoSathi AI (Krishi AI) - Smart Crop Risk Radar (Simulated Data)

window.KrishiRiskRadar = {
  selectedDistrict: null,
  selectedStage: 'tillering',
  chartInstance: null,

  getRiskLevel(score, isBn) {
    if (score >= 65) return { key: 'high', label: isBn ? 'উচ্চ ঝুঁকি' : 'High Risk', badge: 'badge-red' };
    if (score >= 38) return { key: 'medium', label: isBn ? 'মাঝারি ঝুঁকি' : 'Medium Risk', badge: 'badge-yellow' };
    return { key: 'low', label: isBn ? 'কম ঝুঁকি' : 'Low Risk', badge: 'badge-green' };
  },

  computeRisks(districtId, stageId) {
    const base = window.KRISHI_DATA.districtRiskProfiles[districtId] || { flood: 30, heavyRain: 40, drought: 30, pest: 45 };
    const stage = window.KRISHI_DATA.cropStages.find((s) => s.id === stageId) || window.KRISHI_DATA.cropStages[1];

    return {
      flood: Math.min(100, base.flood + Math.round(stage.floodBoost * 0.5)),
      heavyRain: Math.min(100, base.heavyRain + Math.round(stage.floodBoost * 0.4)),
      drought: base.drought,
      pest: Math.min(100, base.pest + stage.pestBoost)
    };
  },

  render(container, app) {
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    if (!this.selectedDistrict) this.selectedDistrict = app.state.profile.district || 'Bogura';

    const risks = this.computeRisks(this.selectedDistrict, this.selectedStage);
    const indicators = [
      { id: 'flood', icon: '🌊', nameBn: 'বন্যার ঝুঁকি', nameEn: 'Flood Risk', score: risks.flood },
      { id: 'heavyRain', icon: '🌧️', nameBn: 'ভারী বর্ষণ ঝুঁকি', nameEn: 'Heavy Rainfall Risk', score: risks.heavyRain },
      { id: 'drought', icon: '☀️', nameBn: 'খরা / পানিশূন্যতা ঝুঁকি', nameEn: 'Drought Risk', score: risks.drought },
      { id: 'pest', icon: '🐛', nameBn: 'পোকা ও রোগবালাই ঝুঁকি', nameEn: 'Pest & Disease Risk', score: risks.pest }
    ];

    const preventiveActions = [];
    if (risks.flood >= 50 || risks.heavyRain >= 50) {
      preventiveActions.push(
        isBn
          ? 'জমির আইল মজবুত রাখুন এবং অতিরিক্ত পানি দ্রুত নিষ্কাশনের জন্য নালা পরিষ্কার করুন।'
          : 'Strengthen field bunds and clear drainage channels ahead of heavy rainfall.'
      );
    }
    if (risks.drought >= 45) {
      preventiveActions.push(
        isBn
          ? 'AWD পাইপের মাধ্যমে মাটির আর্দ্রতা দেখে সেচ পরিকল্পনা করুন এবং আইলে পানি ধরে রাখুন।'
          : 'Use AWD tubes to schedule timely irrigation and conserve soil moisture.'
      );
    }
    if (risks.pest >= 45) {
      preventiveActions.push(
        isBn
          ? 'সপ্তাহে ২ বার সকালবেলা পাতার নিচে ও গাছের গোড়ায় মাজরা পোকা/ব্লাস্টের লক্ষণ দেখুন।'
          : 'Scout tiller bases and leaves twice weekly in the morning for stem borer or blast.'
      );
    }
    if (preventiveActions.length === 0) {
      preventiveActions.push(
        isBn
          ? 'বর্তমান ঝুঁকি কম; নিয়মিত সাপ্তাহিক মাঠ পরিদর্শন ও সুষম সার ব্যবস্থাপনা চালু রাখুন।'
          : 'Overall simulated risk is low; maintain routine weekly scouting and balanced nutrition.'
      );
    }

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>📡 ${t('radarTitle')}</h2>
            <p>${t('radarSubtitle')}</p>
          </div>
          <span class="badge badge-yellow">${t('demoBadge')}</span>
        </div>

        <div class="disclaimer-box" role="note">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:2px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          <div>${t('radarDisclaimer')}</div>
        </div>

        <!-- Controls -->
        <div class="card">
          <div class="form-row-2">
            <div class="form-group" style="margin-bottom:0;">
              <label for="radarDistrict">${t('labelDistrict')}</label>
              <select id="radarDistrict">
                ${window.KRISHI_DATA.districts
                  .map(
                    (d) =>
                      `<option value="${d.id}" ${d.id === this.selectedDistrict ? 'selected' : ''}>${isBn ? d.bn : d.en}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label for="radarStage">${t('radarStage')}</label>
              <select id="radarStage">
                ${window.KRISHI_DATA.cropStages
                  .map(
                    (s) =>
                      `<option value="${s.id}" ${s.id === this.selectedStage ? 'selected' : ''}>${isBn ? s.bn : s.en}</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>
        </div>

        <!-- Risk Cards + Radar Chart -->
        <div class="grid-2">
          <div class="grid-2" style="gap:14px;">
            ${indicators
              .map((ind) => {
                const lvl = this.getRiskLevel(ind.score, isBn);
                return `
                  <div class="card risk-card">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <span style="font-size:1.4rem;">${ind.icon}</span>
                      <span class="badge ${lvl.badge}">${lvl.label}</span>
                    </div>
                    <div style="font-weight:700; color:var(--green-900); font-size:0.95rem;">
                      ${isBn ? ind.nameBn : ind.nameEn}
                    </div>
                    <div class="risk-meter">
                      <div class="risk-fill ${lvl.key}" style="width:${ind.score}%;"></div>
                    </div>
                    <div style="font-size:0.78rem; color:var(--text-muted);">${ind.score}/100 (${t('demoBadge')})</div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🕸️ ${isBn ? 'ঝুঁকি বিশ্লেষণ চার্ট (সিমুলেটেড)' : 'Risk Visualization (Simulated)'}</h3>
            </div>
            <div class="chart-container" style="height:260px;">
              <canvas id="riskRadarChart"></canvas>
            </div>
          </div>
        </div>

        <!-- Preventive Actions, Interactive Risk Map & District Overview -->
        <div class="grid-2">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🗺️ ${isBn ? 'জেলাভিত্তিক ঝুঁকি নির্দেশক মানচিত্র (ক্লিক করুন)' : 'Interactive District Risk Indicator Map'}</h3>
              <span class="badge badge-yellow">${t('demoBadge')}</span>
            </div>
            <div class="bd-map-wrap">
              <svg class="bd-map-svg" viewBox="0 0 360 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bangladesh Risk Map">
                <!-- Stylized Bangladesh Outline -->
                <path d="M95,28 L165,24 L195,52 L245,78 L315,96 L310,145 L268,170 L282,235 L298,305 L262,302 L245,255 L205,275 L155,282 L105,268 L85,220 L70,155 L78,85 Z"
                      fill="#DCEBDD" stroke="#3A8B58" stroke-width="2.5" />
                ${window.KRISHI_DATA.districts
                  .map((d) => {
                    const coord = window.KRISHI_DATA.districtMapCoords[d.id];
                    if (!coord) return '';
                    const prof = window.KRISHI_DATA.districtRiskProfiles[d.id];
                    const maxScore = Math.max(prof.flood, prof.heavyRain, prof.drought, prof.pest);
                    const color = maxScore >= 65 ? '#DC2626' : maxScore >= 38 ? '#E9B949' : '#3A8B58';
                    const isSelected = d.id === this.selectedDistrict;
                    return `
                      <g class="map-pin" data-map-district="${d.id}" tabindex="0" role="button" aria-label="${d.en}">
                        ${isSelected ? `<circle cx="${coord.x}" cy="${coord.y}" r="15" fill="${color}" opacity="0.28"/>` : ''}
                        <circle class="pin-dot" cx="${coord.x}" cy="${coord.y}" r="${isSelected ? 9 : 7}" fill="${color}" stroke="#FFFFFF" stroke-width="2"/>
                        <text x="${coord.x}" y="${coord.y + 19}" text-anchor="middle" font-size="10" font-weight="${isSelected ? '700' : '600'}" fill="#174B35">
                          ${isBn ? d.bn : d.en}
                        </text>
                      </g>
                    `;
                  })
                  .join('')}
              </svg>
              <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:10px; font-size:0.78rem; color:var(--text-secondary);">
                <span>🟢 ${isBn ? 'কম' : 'Low'}</span>
                <span>🟡 ${isBn ? 'মাঝারি' : 'Medium'}</span>
                <span>🔴 ${isBn ? 'উচ্চ' : 'High'}</span>
              </div>
            </div>
          </div>

          <div class="stack-lg">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">🛡️ ${isBn ? 'প্রস্তাবিত প্রতিরোধমূলক পদক্ষেপ' : 'Recommended Preventive Actions'}</h3>
              </div>
              <ul style="margin:0; padding-left:20px; display:flex; flex-direction:column; gap:10px; color:var(--text-secondary); font-size:0.9rem;">
                ${preventiveActions.map((act) => `<li>${act}</li>`).join('')}
              </ul>
            </div>

            <div class="card">
              <div class="card-header">
                <h3 class="card-title">📊 ${isBn ? 'জেলাভিত্তিক ঝুঁকি সারসংক্ষেপ (ডেমো)' : 'District Risk Overview (Demo)'}</h3>
              </div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>${t('labelDistrict')}</th>
                      <th>${isBn ? 'বন্যা' : 'Flood'}</th>
                      <th>${isBn ? 'খরা' : 'Drought'}</th>
                      <th>${isBn ? 'বালাই' : 'Pest'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${window.KRISHI_DATA.districts
                      .slice(0, 5)
                      .map((d) => {
                        const p = window.KRISHI_DATA.districtRiskProfiles[d.id];
                        const fLvl = this.getRiskLevel(p.flood, isBn);
                        const drLvl = this.getRiskLevel(p.drought, isBn);
                        const peLvl = this.getRiskLevel(p.pest, isBn);
                        return `
                          <tr>
                            <td><strong>${isBn ? d.bn : d.en}</strong></td>
                            <td><span class="badge ${fLvl.badge}">${fLvl.label}</span></td>
                            <td><span class="badge ${drLvl.badge}">${drLvl.label}</span></td>
                            <td><span class="badge ${peLvl.badge}">${peLvl.label}</span></td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#radarDistrict').addEventListener('change', (e) => {
      this.selectedDistrict = e.target.value;
      this.render(container, app);
    });
    container.querySelector('#radarStage').addEventListener('change', (e) => {
      this.selectedStage = e.target.value;
      this.render(container, app);
    });
    container.querySelectorAll('[data-map-district]').forEach((pin) => {
      pin.addEventListener('click', () => {
        this.selectedDistrict = pin.getAttribute('data-map-district');
        this.render(container, app);
      });
    });

    this.renderChart(container, risks, isBn);
  },

  renderChart(container, risks, isBn) {
    const canvas = container.querySelector('#riskRadarChart');
    if (!canvas || typeof window.Chart === 'undefined') return;

    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }

    this.chartInstance = new window.Chart(canvas.getContext('2d'), {
      type: 'radar',
      data: {
        labels: isBn
          ? ['বন্যা', 'ভারী বর্ষণ', 'খরা', 'পোকা ও রোগ']
          : ['Flood', 'Heavy Rain', 'Drought', 'Pest & Disease'],
        datasets: [
          {
            label: isBn ? 'ঝুঁকি সূচক (সিমুলেটেড)' : 'Risk Index (Simulated)',
            data: [risks.flood, risks.heavyRain, risks.drought, risks.pest],
            backgroundColor: 'rgba(58, 139, 88, 0.22)',
            borderColor: '#174B35',
            pointBackgroundColor: '#E9B949',
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: { min: 0, max: 100, ticks: { stepSize: 25 } }
        }
      }
    });
  }
};
