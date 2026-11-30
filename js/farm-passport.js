// ShosshoSathi AI (Krishi AI) - Digital Farm Passport & QR Generator

window.KrishiPassport = {
  /**
   * Generates a deterministic QR-code-style SVG placeholder from a string ID.
   */
  generateQrSvg(seedText = 'KR-BD-2026-0418', size = 88) {
    const cells = 11;
    const cellSize = size / cells;
    let hash = 0;
    for (let i = 0; i < seedText.length; i++) {
      hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
    }

    const isFinder = (r, c) => {
      const tl = r < 3 && c < 3;
      const tr = r < 3 && c >= cells - 3;
      const bl = r >= cells - 3 && c < 3;
      return tl || tr || bl;
    };

    let rects = '';
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        let filled = false;
        if (isFinder(r, c)) {
          const localR = r >= cells - 3 ? r - (cells - 3) : r;
          const localC = c >= cells - 3 ? c - (cells - 3) : c;
          filled = !(localR === 1 && localC === 1);
        } else {
          const bit = ((hash >> ((r * cells + c) % 24)) ^ (r * 7 + c * 13)) & 1;
          filled = bit === 1;
        }
        if (filled) {
          rects += `<rect x="${(c * cellSize).toFixed(2)}" y="${(r * cellSize).toFixed(2)}" width="${cellSize.toFixed(2)}" height="${cellSize.toFixed(2)}" fill="#174B35" rx="1"/>`;
        }
      }
    }

    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" aria-label="Farm QR Code">${rects}</svg>`;
  },

  render(container, app) {
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const p = app.state.profile;
    const farmId = p.farmId || 'KR-BD-2026-0418';
    const displayName = isBn ? p.name : (p.nameEn || p.name);
    const districtObj = window.KRISHI_DATA.districts.find((d) => d.id === p.district);
    const districtLabel = districtObj ? (isBn ? districtObj.bn : districtObj.en) : p.district;
    const varietyObj = window.KRISHI_DATA.varieties.find((v) => v.id === p.riceVariety);
    const varietyLabel = varietyObj ? (isBn ? varietyObj.bn : varietyObj.en) : p.riceVariety;

    const history = window.KRISHI_DATA.defaultPassportRecords;
    const lastScan = app.state.lastDoctorResult;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header no-print">
          <div>
            <h2>🪪 ${t('passportTitle')}</h2>
            <p>${t('passportSubtitle')}</p>
          </div>
          <button type="button" id="printPassportBtn" class="btn btn-primary">
            🖨️ ${t('passportPrint')}
          </button>
        </div>

        <div class="disclaimer-box no-print" role="note" style="background:var(--green-50); border-color:#B7D7BF; color:var(--green-900);">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:2px;"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <div>${t('passportPrivacy')}</div>
        </div>

        <!-- Digital Farm Passport ID Card -->
        <div class="id-card">
          <div class="id-card-top">
            <div style="display:flex; align-items:center; gap:12px;">
              <img src="assets/images/logo.png" alt="ShosshoSathi AI Logo" style="width:54px; height:40px; border-radius:10px; object-fit:contain; background:#fff; padding:3px;" />
              <div>
                <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.08em; color:#B8DEC4;">
                  ShosshoSathi AI · Digital Farm Passport
                </div>
                <div style="font-size:1.15rem; font-weight:700; margin-top:2px;">
                  ${isBn ? 'বাংলাদেশ কৃষি জমি পরিচয়পত্র' : 'Bangladesh Registered Farm Card'}
                </div>
              </div>
            </div>
            <span class="badge" style="background:var(--accent-yellow); color:var(--green-900);">
              ID: ${app.escapeHtml(farmId)}
            </span>
          </div>

          <div class="id-card-body">
            <div class="id-card-person">
              <div class="dp-avatar-lg">
                ${
                  p.avatarDataUrl
                    ? `<img src="${p.avatarDataUrl}" alt="${app.escapeHtml(displayName)}" />`
                    : app.escapeHtml(displayName.trim().charAt(0).toUpperCase())
                }
              </div>
              <div>
                <h3 style="margin:0 0 4px; font-size:1.3rem;">${app.escapeHtml(displayName)}</h3>
                <div style="font-size:0.88rem; color:#D2EAD9;">
                  📍 ${app.escapeHtml(p.village || 'Mirzapur')}, ${app.escapeHtml(p.upazila)}, ${app.escapeHtml(districtLabel)}
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
                  <span class="hero-pill">📐 ${p.farmSize} ${t('acresUnit')}</span>
                  <span class="hero-pill">🌾 ${app.escapeHtml(varietyLabel)}</span>
                  <span class="hero-pill">📅 ${app.escapeHtml(p.plantingDate)}</span>
                </div>
              </div>
            </div>

            <div class="qr-box">
              ${this.generateQrSvg(farmId, 86)}
              <span>${app.escapeHtml(farmId)}</span>
            </div>
          </div>
        </div>

        <!-- Quick Edit Passport Details -->
        <div class="card no-print">
          <div class="card-header">
            <h3 class="card-title">✏️ ${isBn ? 'পাসপোর্ট তথ্য হালনাগাদ' : 'Edit Passport Information'}</h3>
          </div>
          <form id="passportEditForm">
            <div class="form-row-2">
              <div class="form-group">
                <label for="ppVillage">${isBn ? 'গ্রাম / মৌজা' : 'Village'}</label>
                <input id="ppVillage" type="text" value="${app.escapeHtml(p.village || 'Mirzapur')}" required />
              </div>
              <div class="form-group">
                <label for="ppLandSize">${t('labelFarmSize')} (${t('acresUnit')})</label>
                <input id="ppLandSize" type="number" step="0.1" min="0.1" value="${p.farmSize}" required />
              </div>
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label for="ppVariety">${t('labelVariety')}</label>
                <select id="ppVariety">
                  ${window.KRISHI_DATA.varieties
                    .map(
                      (v) =>
                        `<option value="${v.id}" ${v.id === p.riceVariety ? 'selected' : ''}>${isBn ? v.bn : v.en}</option>`
                    )
                    .join('')}
                </select>
              </div>
              <div class="form-group">
                <label for="ppPlantDate">${t('labelPlantingDate')}</label>
                <input id="ppPlantDate" type="date" value="${app.escapeHtml(p.plantingDate)}" required />
              </div>
            </div>
            <button type="submit" class="btn btn-primary">${t('saveProfileBtn')}</button>
          </form>
        </div>

        <!-- Crop History, Harvest History & Crop Health Records -->
        <div class="grid-3">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🌱 ${isBn ? 'ফসলের ইতিহাস' : 'Crop History'}</h3>
            </div>
            <div class="list-clean">
              ${history.cropHistory
                .map(
                  (item) => `
                <div class="list-row">
                  <div>
                    <div class="list-row-title">${isBn ? item.seasonBn : item.seasonEn}</div>
                    <div class="list-row-sub">${item.variety} • ${item.area}</div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🌾 ${isBn ? 'ফলন ইতিহাস' : 'Harvest History'}</h3>
            </div>
            <div class="list-clean">
              ${history.harvestHistory
                .map(
                  (item) => `
                <div class="list-row">
                  <div>
                    <div class="list-row-title">${isBn ? item.seasonBn : item.seasonEn} — ${item.yieldKg}</div>
                    <div class="list-row-sub">${isBn ? item.noteBn : item.noteEn}</div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🩺 ${isBn ? 'ফসল স্বাস্থ্য রেকর্ড' : 'Crop Health Records'}</h3>
            </div>
            <div class="list-clean">
              <div class="list-row">
                <div>
                  <div class="list-row-title">
                    ${lastScan ? (isBn ? lastScan.nameBn : lastScan.nameEn) : (isBn ? 'সুস্থ ধান পাতা (বেসলাইন)' : 'Healthy Leaf (Baseline)')}
                  </div>
                  <div class="list-row-sub">
                    ${lastScan && lastScan.timestamp ? lastScan.timestamp : (isBn ? 'AI ধান ডাক্তার থেকে হালনাগাদ হবে' : 'Updates from AI Rice Doctor')}
                  </div>
                </div>
                <span class="badge ${lastScan && lastScan.id !== 'healthy' ? 'badge-yellow' : 'badge-green'}">
                  ${lastScan && lastScan.id !== 'healthy' ? (isBn ? 'সতর্কতা' : 'Alert') : (isBn ? 'স্বাভাবিক' : 'OK')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#printPassportBtn').addEventListener('click', () => {
      window.print();
    });

    container.querySelector('#passportEditForm').addEventListener('submit', (e) => {
      e.preventDefault();
      app.updateProfile({
        village: container.querySelector('#ppVillage').value.trim(),
        farmSize: parseFloat(container.querySelector('#ppLandSize').value) || 1.0,
        riceVariety: container.querySelector('#ppVariety').value,
        plantingDate: container.querySelector('#ppPlantDate').value
      });
      app.showToast(t('profileSavedToast'));
    });
  }
};
