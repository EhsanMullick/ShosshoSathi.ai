// ShosshoSathi AI (Krishi AI) - Main Application Controller, Routing, Profile & LocalStorage

window.KrishiApp = {
  STORAGE_KEYS: {
    profile: 'krishi_ai_profile_v1',
    tasks: 'krishi_ai_tasks_v1',
    lastScan: 'krishi_ai_last_scan_v1'
  },

  state: {
    currentScreen: 'dashboard',
    language: 'bn',
    profile: null,
    tasks: [],
    lastDoctorResult: null
  },

  init() {
    this.loadState();
    this.bindGlobalEvents();
    this.applyLanguage();
    this.updateSidebarProfile();
    this.navigateTo('dashboard');
    this.runIntroSplash();
  },

  runIntroSplash() {
    const splash = document.getElementById('introSplash');
    if (!splash) return;
    setTimeout(() => {
      splash.classList.add('hide');
      setTimeout(() => splash.remove(), 600);
    }, 1350);
  },

  loadState() {
    try {
      const savedProfile = localStorage.getItem(this.STORAGE_KEYS.profile);
      this.state.profile = savedProfile
        ? JSON.parse(savedProfile)
        : { ...window.KRISHI_DATA.defaultProfile };

      const savedTasks = localStorage.getItem(this.STORAGE_KEYS.tasks);
      this.state.tasks = savedTasks
        ? JSON.parse(savedTasks)
        : JSON.parse(JSON.stringify(window.KRISHI_DATA.defaultCalendarTasks));

      const savedScan = localStorage.getItem(this.STORAGE_KEYS.lastScan);
      this.state.lastDoctorResult = savedScan ? JSON.parse(savedScan) : null;

      this.state.language = this.state.profile.language || 'bn';
    } catch (err) {
      console.warn('LocalStorage read failed, using defaults:', err);
      this.state.profile = { ...window.KRISHI_DATA.defaultProfile };
      this.state.tasks = JSON.parse(JSON.stringify(window.KRISHI_DATA.defaultCalendarTasks));
      this.state.language = 'bn';
    }
  },

  saveProfileToStorage() {
    try {
      localStorage.setItem(this.STORAGE_KEYS.profile, JSON.stringify(this.state.profile));
    } catch (err) {
      console.warn('Unable to save profile to LocalStorage:', err);
    }
  },

  saveTasksToStorage() {
    try {
      localStorage.setItem(this.STORAGE_KEYS.tasks, JSON.stringify(this.state.tasks));
    } catch (err) {
      console.warn('Unable to save tasks to LocalStorage:', err);
    }
  },

  saveDoctorResult(result) {
    this.state.lastDoctorResult = result;
    try {
      localStorage.setItem(this.STORAGE_KEYS.lastScan, JSON.stringify(result));
    } catch (err) {
      console.warn('Unable to save scan result:', err);
    }
  },

  t(key) {
    const dict = window.KRISHI_TRANSLATIONS[this.state.language] || window.KRISHI_TRANSLATIONS.bn;
    return dict[key] || key;
  },

  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  getCropAgeDays() {
    const start = new Date(this.state.profile.plantingDate || '2026-10-15');
    const now = new Date('2026-11-30');
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  },

  getCategoryLabel(cat) {
    const map = {
      fertilizer: this.t('catFertilizer'),
      irrigation: this.t('catIrrigation'),
      weed: this.t('catWeed'),
      harvest: this.t('catHarvest'),
      inspection: this.t('catInspection')
    };
    return map[cat] || cat;
  },

  applyLanguage() {
    document.documentElement.lang = this.state.language;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    this.updateTopbarTitle();
    this.updateSidebarProfile();
  },

  updateTopbarTitle() {
    const titleMap = {
      dashboard: 'navDashboard',
      doctor: 'navDoctor',
      calendar: 'navCalendar',
      market: 'navMarket',
      harvest: 'navHarvest',
      radar: 'navRadar',
      profit: 'navProfit',
      passport: 'navPassport',
      assistant: 'navAssistant',
      profile: 'navProfile'
    };
    const titleEl = document.getElementById('topbarTitle');
    if (titleEl) {
      titleEl.textContent = this.t(titleMap[this.state.currentScreen] || 'navDashboard');
    }
  },

  updateSidebarProfile() {
    const p = this.state.profile;
    const isBn = this.state.language === 'bn';
    const districtObj = window.KRISHI_DATA.districts.find((d) => d.id === p.district);
    const districtLabel = districtObj ? (isBn ? districtObj.bn : districtObj.en) : p.district;
    const displayName = isBn ? p.name : (p.nameEn || p.name);

    const nameEl = document.getElementById('sidebarFarmerName');
    const locEl = document.getElementById('sidebarFarmerLoc');
    const avatarEl = document.getElementById('sidebarAvatar');

    if (nameEl) nameEl.textContent = displayName;
    if (locEl) locEl.textContent = `${p.upazila}, ${districtLabel}`;
    if (avatarEl) {
      if (p.avatarDataUrl) {
        avatarEl.innerHTML = `<img src="${p.avatarDataUrl}" alt="${this.escapeHtml(displayName)}" />`;
      } else {
        avatarEl.textContent = displayName.trim().charAt(0).toUpperCase();
      }
    }
  },

  navigateTo(screen) {
    this.state.currentScreen = screen;

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-screen') === screen);
    });

    document.querySelectorAll('.screen').forEach((sec) => {
      const isMatch = sec.id === `screen-${screen}`;
      sec.hidden = !isMatch;
      sec.classList.toggle('active', isMatch);
    });

    this.updateTopbarTitle();
    this.renderActiveScreen();
    this.closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderActiveScreen() {
    const screen = this.state.currentScreen;
    const container = document.getElementById(`screen-${screen}`);
    if (!container) return;

    if (screen === 'dashboard') window.KrishiDashboard.render(container, this);
    else if (screen === 'doctor') window.KrishiDoctor.render(container, this);
    else if (screen === 'calendar') window.KrishiCalendar.render(container, this);
    else if (screen === 'market') window.KrishiMarket.render(container, this);
    else if (screen === 'harvest') window.KrishiHarvestShield.render(container, this);
    else if (screen === 'radar') window.KrishiRiskRadar.render(container, this);
    else if (screen === 'profit') window.KrishiProfit.render(container, this);
    else if (screen === 'passport') window.KrishiPassport.render(container, this);
    else if (screen === 'assistant') window.KrishiAssistant.render(container, this);
    else if (screen === 'profile') this.renderProfileScreen(container);
  },

  updateProfile(patch) {
    this.state.profile = { ...this.state.profile, ...patch };
    if (patch.language) {
      this.state.language = patch.language;
      this.applyLanguage();
    }
    this.saveProfileToStorage();
    this.updateSidebarProfile();
    this.renderActiveScreen();
  },

  toggleTask(taskId) {
    this.state.tasks = this.state.tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    this.saveTasksToStorage();
    this.renderActiveScreen();
  },

  openTaskModal() {
    const modal = document.getElementById('taskModal');
    const dateInput = document.getElementById('taskDateInput');
    if (dateInput && !dateInput.value) dateInput.value = '2026-12-04';
    modal.hidden = false;
  },

  closeTaskModal() {
    document.getElementById('taskModal').hidden = true;
    document.getElementById('addTaskForm').reset();
  },

  renderProfileScreen(container) {
    const t = this.t.bind(this);
    const isBn = this.state.language === 'bn';
    const p = this.state.profile;
    const farmId = p.farmId || 'KR-BD-2026-0418';
    const displayName = isBn ? p.name : (p.nameEn || p.name);
    const selectedDistrict =
      window.KRISHI_DATA.districts.find((d) => d.id === p.district) || window.KRISHI_DATA.districts[0];
    const districtLabel = isBn ? selectedDistrict.bn : selectedDistrict.en;
    const varietyObj = window.KRISHI_DATA.varieties.find((v) => v.id === p.riceVariety);
    const varietyLabel = varietyObj ? (isBn ? varietyObj.bn : varietyObj.en) : p.riceVariety;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>👤 ${t('profileTitle')}</h2>
            <p>${t('profileSubtitle')}</p>
          </div>
          <button type="button" id="resetDemoBtn" class="btn btn-outline btn-sm">${t('resetDemoBtn')}</button>
        </div>

        <!-- Card-Type Farmer Profile UI with DP, Farm ID & QR Code -->
        <div class="id-card">
          <div class="id-card-top">
            <div style="display:flex; align-items:center; gap:12px;">
              <img src="assets/images/logo.png" alt="ShosshoSathi AI Logo" style="width:54px; height:40px; border-radius:10px; object-fit:contain; background:#fff; padding:3px;" />
              <div>
                <div style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:#B8DEC4;">
                  ShosshoSathi AI · Farmer Identity Card
                </div>
                <div style="font-size:1.1rem; font-weight:700; margin-top:2px;">
                  ${isBn ? 'বাংলাদেশ কৃষক পরিচয়পত্র কার্ড' : 'Bangladesh Verified Farmer Card'}
                </div>
              </div>
            </div>
            <span class="badge" style="background:var(--accent-yellow); color:var(--green-900);">
              ID: ${this.escapeHtml(farmId)}
            </span>
          </div>

          <div class="id-card-body">
            <div class="id-card-person">
              <div class="dp-avatar-lg">
                ${
                  p.avatarDataUrl
                    ? `<img src="${p.avatarDataUrl}" alt="${this.escapeHtml(displayName)}" />`
                    : this.escapeHtml(displayName.trim().charAt(0).toUpperCase())
                }
              </div>
              <div>
                <h3 style="margin:0 0 4px; font-size:1.25rem;">${this.escapeHtml(displayName)}</h3>
                <div style="font-size:0.86rem; color:#D2EAD9;">
                  📍 ${this.escapeHtml(p.village || 'Mirzapur')}, ${this.escapeHtml(p.upazila)}, ${this.escapeHtml(districtLabel)}
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
                  <span class="hero-pill">🌾 ${this.escapeHtml(varietyLabel)}</span>
                  <span class="hero-pill">📐 ${p.farmSize} ${t('acresUnit')}</span>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;">
                  <input type="file" id="dpFileInput" accept="image/*" hidden />
                  <button type="button" id="uploadDpBtn" class="btn btn-secondary btn-sm">📷 ${t('uploadDpBtn')}</button>
                  ${
                    p.avatarDataUrl
                      ? `<button type="button" id="removeDpBtn" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.28);">${t('removeDpBtn')}</button>`
                      : ''
                  }
                </div>
              </div>
            </div>

            <div class="qr-box">
              ${window.KrishiPassport.generateQrSvg(farmId, 88)}
              <span>${this.escapeHtml(farmId)}</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📝 ${isBn ? 'ব্যক্তিগত ও খামারের তথ্য সম্পাদনা' : 'Edit Personal & Farm Details'}</h3>
          </div>
          <form id="profileForm">
            <div class="form-row-2">
              <div class="form-group">
                <label for="profNameInput">${t('labelFarmerName')}</label>
                <input id="profNameInput" type="text" value="${this.escapeHtml(displayName)}" required />
              </div>
              <div class="form-group">
                <label for="profLangSelect">${t('labelPrefLang')}</label>
                <select id="profLangSelect">
                  <option value="bn" ${p.language === 'bn' ? 'selected' : ''}>বাংলা (Bangla)</option>
                  <option value="en" ${p.language === 'en' ? 'selected' : ''}>English</option>
                </select>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="profDistrictSelect">${t('labelDistrict')}</label>
                <select id="profDistrictSelect">
                  ${window.KRISHI_DATA.districts
                    .map(
                      (d) =>
                        `<option value="${d.id}" ${d.id === p.district ? 'selected' : ''}>${isBn ? d.bn : d.en}</option>`
                    )
                    .join('')}
                </select>
              </div>
              <div class="form-group">
                <label for="profUpazilaSelect">${t('labelUpazila')}</label>
                <select id="profUpazilaSelect">
                  ${selectedDistrict.upazilas
                    .map(
                      (u) => `<option value="${u}" ${u === p.upazila ? 'selected' : ''}>${u}</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="profVillageInput">${isBn ? 'গ্রাম / এলাকা' : 'Village'}</label>
                <input id="profVillageInput" type="text" value="${this.escapeHtml(p.village || 'Mirzapur')}" required />
              </div>
              <div class="form-group">
                <label for="profFarmSize">${t('labelFarmSize')} (${t('acresUnit')})</label>
                <input id="profFarmSize" type="number" step="0.1" min="0.1" value="${p.farmSize}" required />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="profVarietySelect">${t('labelVariety')}</label>
                <select id="profVarietySelect">
                  ${window.KRISHI_DATA.varieties
                    .map(
                      (v) =>
                        `<option value="${v.id}" ${v.id === p.riceVariety ? 'selected' : ''}>${isBn ? v.bn : v.en}</option>`
                    )
                    .join('')}
                </select>
              </div>
              <div class="form-group">
                <label for="profPlantingDate">${t('labelPlantingDate')}</label>
                <input id="profPlantingDate" type="date" value="${this.escapeHtml(p.plantingDate)}" required />
              </div>
            </div>

            <div style="margin-top:18px; display:flex; gap:10px;">
              <button type="submit" class="btn btn-primary">${t('saveProfileBtn')}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    // DP upload & remove
    const dpInput = container.querySelector('#dpFileInput');
    container.querySelector('#uploadDpBtn').addEventListener('click', () => dpInput.click());
    dpInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        this.updateProfile({ avatarDataUrl: ev.target.result });
        this.showToast(isBn ? 'প্রোফাইল ছবি সংরক্ষিত হয়েছে' : 'Profile photo updated');
      };
      reader.readAsDataURL(file);
    });

    const removeDpBtn = container.querySelector('#removeDpBtn');
    if (removeDpBtn) {
      removeDpBtn.addEventListener('click', () => {
        this.updateProfile({ avatarDataUrl: '' });
        this.showToast(isBn ? 'প্রোফাইল ছবি সরানো হয়েছে' : 'Profile photo removed');
      });
    }

    // Cascade upazilas when district changes
    const distSelect = container.querySelector('#profDistrictSelect');
    const upaSelect = container.querySelector('#profUpazilaSelect');
    distSelect.addEventListener('change', () => {
      const dist = window.KRISHI_DATA.districts.find((d) => d.id === distSelect.value);
      if (dist) {
        upaSelect.innerHTML = dist.upazilas
          .map((u) => `<option value="${u}">${u}</option>`)
          .join('');
      }
    });

    container.querySelector('#profileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const enteredName = container.querySelector('#profNameInput').value.trim();
      const newLang = container.querySelector('#profLangSelect').value;
      const patch = {
        district: distSelect.value,
        upazila: upaSelect.value,
        village: container.querySelector('#profVillageInput').value.trim(),
        riceVariety: container.querySelector('#profVarietySelect').value,
        farmSize: parseFloat(container.querySelector('#profFarmSize').value) || 1.0,
        plantingDate: container.querySelector('#profPlantingDate').value,
        language: newLang
      };
      if (isBn) patch.name = enteredName;
      else patch.nameEn = enteredName;

      this.updateProfile(patch);
      this.showToast(this.t('profileSavedToast'));
    });

    container.querySelector('#resetDemoBtn').addEventListener('click', () => {
      localStorage.removeItem(this.STORAGE_KEYS.profile);
      localStorage.removeItem(this.STORAGE_KEYS.tasks);
      localStorage.removeItem(this.STORAGE_KEYS.lastScan);
      this.loadState();
      this.applyLanguage();
      this.renderActiveScreen();
      this.showToast(this.t('profileResetToast'));
    });
  },

  showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  },

  openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('open');
  },

  closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  },

  bindGlobalEvents() {
    document.querySelectorAll('.nav-item[data-screen]').forEach((btn) => {
      btn.addEventListener('click', () => this.navigateTo(btn.getAttribute('data-screen')));
    });

    document.querySelector('.brand[data-nav]')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.navigateTo('dashboard');
    });

    document.getElementById('langToggleBtn').addEventListener('click', () => {
      const nextLang = this.state.language === 'bn' ? 'en' : 'bn';
      this.updateProfile({ language: nextLang });
    });

    document.getElementById('topbarScanBtn').addEventListener('click', () => {
      this.navigateTo('doctor');
    });

    // Mobile sidebar controls
    document.getElementById('openSidebarBtn').addEventListener('click', () => this.openMobileSidebar());
    document.getElementById('closeSidebarBtn').addEventListener('click', () => this.closeMobileSidebar());
    document.getElementById('sidebarBackdrop').addEventListener('click', () => this.closeMobileSidebar());

    // Task Modal controls
    document.getElementById('closeTaskModalBtn').addEventListener('click', () => this.closeTaskModal());
    document.getElementById('cancelTaskModalBtn').addEventListener('click', () => this.closeTaskModal());
    document.getElementById('taskModalBackdrop').addEventListener('click', () => this.closeTaskModal());

    document.getElementById('addTaskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('taskTitleInput').value.trim();
      const category = document.getElementById('taskCategoryInput').value;
      const date = document.getElementById('taskDateInput').value;
      const note = document.getElementById('taskNoteInput').value.trim();

      if (!title || !date) return;

      this.state.tasks.push({
        id: 't_' + Date.now(),
        titleBn: title,
        titleEn: title,
        category,
        date,
        completed: false,
        noteBn: note,
        noteEn: note
      });

      this.saveTasksToStorage();
      this.closeTaskModal();
      this.renderActiveScreen();
      this.showToast(this.state.language === 'bn' ? 'নতুন কাজ যোগ করা হয়েছে' : 'Activity added to calendar');
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.KrishiApp.init();
});
