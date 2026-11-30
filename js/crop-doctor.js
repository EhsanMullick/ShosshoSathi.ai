// ShosshoSathi AI (Krishi AI) - AI Rice Doctor (Simulated Crop-Health Screening)

window.KrishiDoctor = {
  currentImageSrc: null,
  currentPresetKey: 'blast',
  isScanning: false,
  currentResult: null,

  render(container, app) {
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';

    // Restore last result if none active in session
    if (!this.currentResult && app.state.lastDoctorResult) {
      this.currentResult = app.state.lastDoctorResult;
    }

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>🔬 ${t('doctorTitle')}</h2>
            <p>${t('doctorSubtitle')}</p>
          </div>
          <span class="badge badge-yellow">${t('demoBadge')}</span>
        </div>

        <div class="disclaimer-box" role="alert">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:2px;"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <div>
            <strong>${t('doctorDisclaimerTitle')}</strong>
            <span>${t('doctorDisclaimerText')}</span>
          </div>
        </div>

        <div class="grid-2">
          <!-- Left: Upload & Preview Panel -->
          <div class="card">
            <input type="file" id="leafFileInput" accept="image/*" hidden />

            ${
              !this.currentImageSrc
                ? `
              <div id="leafDropzone" class="dropzone" tabindex="0" role="button">
                <div class="dropzone-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                </div>
                <h3 style="margin-bottom:6px; font-size:1rem;">${t('uploadDropTitle')}</h3>
                <p style="color:var(--text-muted); font-size:0.84rem; margin-bottom:16px;">${t('uploadDropSub')}</p>
                <button type="button" id="chooseLeafBtn" class="btn btn-primary">${t('uploadBtn')}</button>
              </div>
            `
                : `
              <div class="preview-box">
                <img src="${this.currentImageSrc}" alt="Rice leaf preview" />
                ${
                  this.isScanning
                    ? `
                  <div class="scan-overlay">
                    <div class="scan-line"></div>
                    <p style="margin:0; background:rgba(0,0,0,0.55); padding:8px 14px; border-radius:8px;">
                      ${t('scanningText')}
                    </p>
                  </div>
                `
                    : ''
                }
              </div>

              <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
                <button type="button" id="analyzeLeafBtn" class="btn btn-primary" style="flex:1;" ${this.isScanning ? 'disabled' : ''}>
                  ${this.isScanning ? (isBn ? 'বিশ্লেষণ চলছে...' : 'Scanning...') : t('analyzeBtn')}
                </button>
                <button type="button" id="replaceLeafBtn" class="btn btn-outline" ${this.isScanning ? 'disabled' : ''}>
                  ${t('replaceBtn')}
                </button>
                <button type="button" id="removeLeafBtn" class="btn btn-danger-soft" ${this.isScanning ? 'disabled' : ''}>
                  ${t('removeBtn')}
                </button>
              </div>
            `
            }

            <div style="margin-top:18px; padding-top:14px; border-top:1px solid var(--border-color);">
              <div style="font-size:0.84rem; font-weight:600; color:var(--text-secondary);">
                ${t('samplePresetTitle')}
              </div>
              <div class="sample-presets">
                <button type="button" class="btn btn-soft btn-sm" data-sample="blast" data-src="assets/images/sample-leaf-spot.svg">
                  🍂 ${t('sampleSpotBtn')}
                </button>
                <button type="button" class="btn btn-soft btn-sm" data-sample="nitrogen_def" data-src="assets/images/sample-leaf-yellow.svg">
                  🌾 ${t('sampleYellowBtn')}
                </button>
                <button type="button" class="btn btn-soft btn-sm" data-sample="healthy" data-src="assets/images/sample-leaf-healthy.svg">
                  🌿 ${t('sampleHealthyBtn')}
                </button>
              </div>
            </div>
          </div>

          <!-- Right: Analysis Result Panel -->
          <div class="card">
            ${this.renderResultPanel(app)}
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container, app);
  },

  renderResultPanel(app) {
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const res = this.currentResult;

    if (!res) {
      return `
        <div class="empty-state" style="padding:44px 20px;">
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" style="margin:0 auto 14px; display:block;" aria-hidden="true">
            <circle cx="48" cy="48" r="42" fill="#E8F2E9"/>
            <path d="M26 68C36 42 56 26 70 22C66 44 50 62 26 68Z" fill="#3A8B58"/>
            <path d="M28 66L66 26" stroke="#A5E0B4" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="52" cy="44" r="15" fill="#FFFFFF" fill-opacity="0.72" stroke="#174B35" stroke-width="3"/>
            <line x1="63" y1="55" x2="75" y2="67" stroke="#174B35" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <h4>${t('resultEmptyTitle')}</h4>
          <p style="font-size:0.88rem; max-width:340px; margin:0 auto;">${t('resultEmptySub')}</p>
        </div>
      `;
    }

    const badgeClass =
      res.severity === 'good' ? 'badge-green' : res.severity === 'caution' ? 'badge-yellow' : 'badge-red';
    const symptoms = isBn ? res.symptomsBn : res.symptomsEn;
    const steps = isBn ? res.stepsBn : res.stepsEn;

    return `
      <div class="stack-lg" style="gap:16px;">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
          <div>
            <div style="font-size:0.78rem; color:var(--text-muted); font-weight:600; text-transform:uppercase;">
              ${t('resultIssueLabel')}
            </div>
            <h3 style="margin:4px 0 0; font-size:1.2rem; color:var(--green-900);">
              ${isBn ? res.nameBn : res.nameEn}
            </h3>
          </div>
          <span class="badge ${badgeClass}">${t('demoBadge')}</span>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:600;">
            <span>${t('resultConfidenceLabel')}</span>
            <span>${res.confidence}%</span>
          </div>
          <div class="confidence-bar">
            <div class="confidence-fill" style="width:${res.confidence}%;"></div>
          </div>
        </div>

        <div>
          <h4 style="font-size:0.94rem; margin-bottom:8px; color:var(--green-900);">🔍 ${t('resultSymptomsTitle')}</h4>
          <ul style="margin:0; padding-left:20px; font-size:0.88rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:5px;">
            ${symptoms.map((s) => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        <div>
          <h4 style="font-size:0.94rem; margin-bottom:8px; color:var(--green-900);">✅ ${t('resultStepsTitle')}</h4>
          <ul style="margin:0; padding-left:20px; font-size:0.88rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:5px;">
            ${steps.map((s) => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        <div style="background:var(--green-50); border:1px solid #C5DFCC; border-radius:10px; padding:12px 14px; font-size:0.85rem;">
          <strong style="color:var(--green-900); display:block; margin-bottom:4px;">👨‍🌾 ${t('resultExpertTitle')}</strong>
          <span style="color:var(--text-secondary);">${isBn ? res.expertBn : res.expertEn}</span>
        </div>
      </div>
    `;
  },

  bindEvents(container, app) {
    const fileInput = container.querySelector('#leafFileInput');
    const dropzone = container.querySelector('#leafDropzone');
    const chooseBtn = container.querySelector('#chooseLeafBtn');
    const replaceBtn = container.querySelector('#replaceLeafBtn');
    const removeBtn = container.querySelector('#removeLeafBtn');
    const analyzeBtn = container.querySelector('#analyzeLeafBtn');

    const handleFile = (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.currentImageSrc = e.target.result;
        const nameLower = file.name.toLowerCase();
        if (nameLower.includes('healthy') || nameLower.includes('green')) {
          this.currentPresetKey = 'healthy';
        } else if (nameLower.includes('yellow') || nameLower.includes('def')) {
          this.currentPresetKey = 'nitrogen_def';
        } else {
          this.currentPresetKey = 'blast';
        }
        this.render(container, app);
      };
      reader.readAsDataURL(file);
    };

    if (chooseBtn) chooseBtn.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
    if (replaceBtn) replaceBtn.addEventListener('click', () => fileInput.click());
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        this.currentImageSrc = null;
        this.isScanning = false;
        this.render(container, app);
      });
    }

    if (dropzone) {
      dropzone.addEventListener('click', () => fileInput.click());
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files[0]) handleFile(e.target.files[0]);
      });
    }

    container.querySelectorAll('[data-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.currentPresetKey = btn.getAttribute('data-sample');
        this.currentImageSrc = btn.getAttribute('data-src');
        this.render(container, app);
      });
    });

    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', () => {
        this.isScanning = true;
        this.render(container, app);

        setTimeout(() => {
          this.isScanning = false;
          const preset = window.KRISHI_DATA.doctorPresets[this.currentPresetKey] || window.KRISHI_DATA.doctorPresets.blast;
          const nowStr = new Date().toLocaleDateString(app.state.language === 'bn' ? 'bn-BD' : 'en-US');
          this.currentResult = { ...preset, timestamp: nowStr };
          app.saveDoctorResult(this.currentResult);
          app.showToast(app.t('resultSavedToast'));
          this.render(container, app);
        }, 1600);
      });
    }
  }
};
