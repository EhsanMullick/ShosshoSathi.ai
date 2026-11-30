// ShosshoSathi AI (Krishi AI) - Farmer Dashboard & Farm Decision Intelligence

window.KrishiDashboard = {
  newsFilter: 'all',
  expandedNewsId: null,
  selectedGrowthStage: null,
  /**
   * Transparent rule-based Farm Decision Intelligence engine.
   * Combines profile, AI Rice Doctor screening, calendar, weather demo, and market demo.
   */
  computeDecisionIntelligence(app) {
    const lang = app.state.language;
    const isBn = lang === 'bn';
    const profile = app.state.profile;
    const weather = window.KRISHI_DATA.weatherDemo;
    const lastScan = app.state.lastDoctorResult;
    const pendingTasks = app.state.tasks
      .filter((task) => !task.completed)
      .sort((a, b) => a.date.localeCompare(b.date));
    const nextTask = pendingTasks[0];

    // Find matching market sample for farmer's variety or fallback to first
    const marketMatch =
      window.KRISHI_DATA.marketRecords.find((m) => m.variety === profile.riceVariety) ||
      window.KRISHI_DATA.marketRecords[0];

    const recommendations = [];

    // Rule 1: Crop-Health Screening Priority
    if (lastScan && lastScan.id !== 'healthy') {
      recommendations.push({
        rank: 1,
        title: isBn
          ? `পাতা পরীক্ষার ফলাফল পর্যালোচনা করুন (${lastScan.nameBn})`
          : `Review Crop-Health Screening (${lastScan.nameEn})`,
        reason: isBn
          ? `সর্বশেষ সিমুলেটেড স্ক্রিনিংয়ে ${lastScan.confidence}% মিলসহ সম্ভাব্য লক্ষণ পাওয়া গেছে এবং আর্দ্রতা ${weather.humidity}%।`
          : `Latest simulated screening flagged possible symptoms (${lastScan.confidence}% match) with ${weather.humidity}% humidity.`,
        source: isBn ? 'AI ধান ডাক্তার + আবহাওয়া ডেমো' : 'AI Rice Doctor + Weather Demo',
        actionLabel: isBn ? 'বিস্তারিত দেখুন' : 'View Screening',
        targetScreen: 'doctor'
      });
    } else {
      recommendations.push({
        rank: 1,
        title: isBn
          ? 'নিয়মিত পাতা স্বাস্থ্য পরীক্ষা বজায় রাখুন'
          : 'Maintain Routine Leaf Health Check',
        reason: isBn
          ? `সর্বশেষ স্ক্রিনিংয়ে ফসল সুস্থ ছিল, তবে বর্তমান ${weather.humidity}% আর্দ্রতায় সপ্তাহে ২ দিন পাতা দেখা নিরাপদ।`
          : `Last screening looked healthy, and weekly scouting is advised at ${weather.humidity}% humidity.`,
        source: isBn ? 'AI ধান ডাক্তার + আবহাওয়া ডেমো' : 'AI Rice Doctor + Weather Demo',
        actionLabel: isBn ? 'পাতা স্ক্যান করুন' : 'Scan Leaf',
        targetScreen: 'doctor'
      });
    }

    // Rule 2: Calendar & Weather Combined Rule
    if (nextTask) {
      const taskTitle = isBn ? nextTask.titleBn : nextTask.titleEn;
      recommendations.push({
        rank: 2,
        title: isBn
          ? `আসন্ন কাজ যাচাই করুন: ${taskTitle}`
          : `Check Upcoming Activity: ${taskTitle}`,
        reason: isBn
          ? `তারিখ ${nextTask.date} নির্ধারিত আছে এবং আগামী ৪৮ ঘণ্টায় বৃষ্টির সম্ভাবনা ${weather.rainChance}% (নমুনা)।`
          : `Scheduled for ${nextTask.date} with ${weather.rainChance}% demo rain probability in the next 48h.`,
        source: isBn ? 'স্মার্ট ক্যালেন্ডার + আবহাওয়া' : 'Smart Calendar + Weather',
        actionLabel: isBn ? 'ক্যালেন্ডার খুলুন' : 'Open Calendar',
        targetScreen: 'calendar'
      });
    } else {
      recommendations.push({
        rank: 2,
        title: isBn
          ? 'পরবর্তী মৌসুমি কাজের পরিকল্পনা যোগ করুন'
          : 'Schedule Next Seasonal Farming Activity',
        reason: isBn
          ? 'বর্তমান তালিকার সব কাজ সম্পন্ন হয়েছে; পরবর্তী সেচ বা ফসল কাটার প্রস্তুতি যোগ করুন।'
          : 'All listed tasks are complete; add your next irrigation or harvest prep reminder.',
        source: isBn ? 'স্মার্ট ধান ক্যালেন্ডার' : 'Smart Rice Calendar',
        actionLabel: isBn ? 'কাজ যোগ করুন' : 'Add Activity',
        targetScreen: 'calendar'
      });
    }

    // Rule 3: Market & Crop Profile Rule
    const varietyName = isBn ? marketMatch.varietyBn : marketMatch.variety;
    const marketName = isBn ? marketMatch.marketBn : marketMatch.market;
    recommendations.push({
      rank: 3,
      title: isBn
        ? `${varietyName}-এর নমুনা বাজারদর পর্যালোচনা করুন`
        : `Review Sample Market Info for ${varietyName}`,
      reason: isBn
        ? `${marketName}-এ নমুনা দর ৳${marketMatch.priceMaund}/মণ (${marketMatch.changePct})। ফসলের বয়স অনুযায়ী বিক্রয় পরিকল্পনায় সহায়ক।`
        : `Sample price at ${marketName} is ৳${marketMatch.priceMaund}/maund (${marketMatch.changePct}), useful for harvest planning.`,
      source: isBn ? 'কৃষক প্রোফাইল + বাজার তথ্য (ডেমো)' : 'Farmer Profile + Market Demo',
      actionLabel: isBn ? 'বাজারদর দেখুন' : 'View Market',
      targetScreen: 'market'
    });

    return recommendations;
  },

  render(container, app) {
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const profile = app.state.profile;
    const weather = window.KRISHI_DATA.weatherDemo;
    const cropAge = app.getCropAgeDays();

    const varietyObj = window.KRISHI_DATA.varieties.find((v) => v.id === profile.riceVariety);
    const varietyLabel = varietyObj ? (isBn ? varietyObj.bn : varietyObj.en) : profile.riceVariety;
    const districtObj = window.KRISHI_DATA.districts.find((d) => d.id === profile.district);
    const districtLabel = districtObj ? (isBn ? districtObj.bn : districtObj.en) : profile.district;
    const displayName = isBn ? profile.name : (profile.nameEn || profile.name);

    const lastScan = app.state.lastDoctorResult;
    const isHealthWarn = lastScan && lastScan.id !== 'healthy';

    const upcomingTasks = app.state.tasks
      .filter((task) => !task.completed)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 3);

    const recentTasks = app.state.tasks
      .filter((task) => task.completed)
      .slice(0, 3);

    const fdiItems = this.computeDecisionIntelligence(app);

    container.innerHTML = `
      <div class="stack-lg">
        <!-- Hero Banner -->
        <div class="hero-banner">
          <img class="hero-bg" src="assets/images/rice-field-hero.svg" alt="Bangladesh Rice Field" />
          <div class="hero-content">
            <div>
              <div class="hero-greeting">${t('welcomeBack')}</div>
              <h2 class="hero-name">${app.escapeHtml(displayName)}</h2>
              <div class="hero-meta-pills">
                <span class="hero-pill">📍 ${app.escapeHtml(profile.upazila)}, ${app.escapeHtml(districtLabel)}</span>
                <span class="hero-pill">🌾 ${app.escapeHtml(varietyLabel)}</span>
                <span class="hero-pill">🌱 ${t('labelCropAge')}: ${cropAge} ${t('daysUnit')}</span>
              </div>
            </div>
            <button class="btn btn-secondary" data-jump="profile" type="button">
              ${isBn ? 'প্রোফাইল সম্পাদনা' : 'Edit Profile'}
            </button>
          </div>
        </div>

        <!-- Signature Feature: Farm Decision Intelligence -->
        <section class="fdi-panel" aria-label="${t('fdiTitle')}">
          <div class="section-header" style="margin-bottom: 6px;">
            <div>
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:4px;">
                <h2 style="margin:0;">🧠 ${t('fdiTitle')}</h2>
                <span class="badge badge-green">${t('fdiBadge')}</span>
              </div>
              <p>${t('fdiSubtitle')}</p>
            </div>
          </div>

          <div class="fdi-list">
            ${fdiItems
              .map(
                (item) => `
              <div class="fdi-item card-hover">
                <div>
                  <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                    <span class="fdi-rank">${item.rank}</span>
                    <span class="fdi-source">${t('fdiSourceLabel')} ${item.source}</span>
                  </div>
                  <h4>${item.title}</h4>
                  <p class="fdi-reason" style="margin-top:8px;">
                    <strong>${t('fdiReasonLabel')}</strong> ${item.reason}
                  </p>
                </div>
                <button class="btn btn-soft btn-sm" type="button" data-jump="${item.targetScreen}">
                  ${item.actionLabel} →
                </button>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <!-- Today's Farm Decisions (3 Cards) -->
        <section>
          <div class="section-header">
            <div>
              <h2>${t('todaysDecisionsTitle')}</h2>
              <p>${t('todaysDecisionsSub')}</p>
            </div>
          </div>
          <div class="grid-3">
            <div class="card decision-card weather-dec card-hover">
              <div class="card-header">
                <h3 class="card-title">⛅ ${t('decisionWeatherTitle')}</h3>
                <span class="badge badge-yellow">${t('demoBadge')}</span>
              </div>
              <p style="font-size:0.88rem; color:var(--text-secondary);">
                ${isBn ? weather.conditionBn : weather.conditionEn} • ${weather.tempC}°C (${t('weatherRain')}: ${weather.rainChance}%)
              </p>
              <div class="decision-action-box">
                <strong>${t('suggestedActionLabel')}</strong>
                ${isBn
                  ? 'বৃষ্টির সম্ভাবনা মাঝারি থাকায় আজ সকালে সেচ ও সার প্রয়োগের আগে জমির পানির স্তর দেখে নিন।'
                  : 'With moderate rain chance, check standing water level before irrigating or top-dressing today.'}
              </div>
            </div>

            <div class="card decision-card health-dec card-hover">
              <div class="card-header">
                <h3 class="card-title">🌿 ${t('decisionHealthTitle')}</h3>
                <span class="badge ${isHealthWarn ? 'badge-yellow' : 'badge-green'}">
                  ${isHealthWarn ? t('healthStatusWarn') : t('healthStatusGood')}
                </span>
              </div>
              <p style="font-size:0.88rem; color:var(--text-secondary);">
                ${lastScan
                  ? (isBn ? lastScan.nameBn : lastScan.nameEn)
                  : (isBn ? 'এখনও কোনো পাতা স্ক্যান করা হয়নি।' : 'No leaf screening recorded yet.')}
              </p>
              <div class="decision-action-box">
                <strong>${t('suggestedActionLabel')}</strong>
                ${isHealthWarn
                  ? (isBn ? 'আক্রান্ত পাতা আলাদা করে পর্যবেক্ষণ করুন এবং কৃষি কর্মকর্তার পরামর্শ নিন।' : 'Inspect affected leaves closely and consult your local agriculture officer.')
                  : (isBn ? 'সাপ্তাহিক নিয়মিত পাতা পরীক্ষা ও পরিষ্কার আইল বজায় রাখুন।' : 'Continue weekly leaf scouting and keep field bunds clean.')}
              </div>
            </div>

            <div class="card decision-card card-hover">
              <div class="card-header">
                <h3 class="card-title">📅 ${t('decisionCalendarTitle')}</h3>
                <span class="badge badge-beige">${upcomingTasks.length} ${isBn ? 'বাকি' : 'pending'}</span>
              </div>
              <p style="font-size:0.88rem; color:var(--text-secondary);">
                ${upcomingTasks[0]
                  ? `${isBn ? upcomingTasks[0].titleBn : upcomingTasks[0].titleEn} (${upcomingTasks[0].date})`
                  : (isBn ? 'সব নির্ধারিত কাজ সম্পন্ন হয়েছে।' : 'All scheduled tasks are complete.')}
              </p>
              <div class="decision-action-box">
                <strong>${t('suggestedActionLabel')}</strong>
                ${upcomingTasks[0]
                  ? (isBn ? upcomingTasks[0].noteBn : upcomingTasks[0].noteEn)
                  : (isBn ? 'ক্যালেন্ডারে নতুন মৌসুমি কাজ যোগ করুন।' : 'Add your next seasonal activity in the calendar.')}
              </div>
            </div>
          </div>
        </section>

        <!-- Quick Actions -->
        <section>
          <div class="section-header">
            <h2>${t('quickActionsTitle')}</h2>
          </div>
          <div class="quick-actions-grid">
            <button class="qa-btn" type="button" data-jump="doctor">
              <span>🔬</span> <span>${t('qaScanLeaf')}</span>
            </button>
            <button class="qa-btn" type="button" data-jump="calendar">
              <span>📅</span> <span>${t('qaAddTask')}</span>
            </button>
            <button class="qa-btn" type="button" data-jump="market">
              <span>📈</span> <span>${t('qaCheckMarket')}</span>
            </button>
            <button class="qa-btn" type="button" data-jump="assistant">
              <span>💬</span> <span>${t('qaAskAssistant')}</span>
            </button>
          </div>
        </section>

        <!-- Interactive Rice Growth Stage Explorer -->
        ${this.renderGrowthExplorer(cropAge, isBn)}

        <!-- Crop Overview + Weather + Health Status -->
        <div class="grid-3">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🌾 ${t('cropOverviewTitle')}</h3>
            </div>
            <div class="metric-grid">
              <div class="metric-box">
                <div class="metric-label">${t('labelVariety')}</div>
                <div class="metric-value">${app.escapeHtml(varietyLabel)}</div>
              </div>
              <div class="metric-box">
                <div class="metric-label">${t('labelPlantingDate')}</div>
                <div class="metric-value">${app.escapeHtml(profile.plantingDate)}</div>
              </div>
              <div class="metric-box">
                <div class="metric-label">${t('labelFarmSize')}</div>
                <div class="metric-value">${profile.farmSize} ${t('acresUnit')}</div>
              </div>
              <div class="metric-box">
                <div class="metric-label">${t('labelCropAge')}</div>
                <div class="metric-value">${cropAge} ${t('daysUnit')}</div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🌤️ ${t('weatherTitle')}</h3>
              <span class="badge badge-yellow">${t('demoBadge')}</span>
            </div>
            <div class="weather-main">
              <div>
                <div class="weather-temp">${weather.tempC}°C</div>
                <div class="weather-desc">${isBn ? weather.conditionBn : weather.conditionEn}</div>
              </div>
              <div style="font-size:2.4rem;">⛅</div>
            </div>
            <div class="weather-stats">
              <div class="weather-stat">${t('weatherHumidity')}<strong>${weather.humidity}%</strong></div>
              <div class="weather-stat">${t('weatherRain')}<strong>${weather.rainChance}%</strong></div>
              <div class="weather-stat">${t('weatherWind')}<strong>${weather.windKmh} km/h</strong></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🩺 ${t('healthCardTitle')}</h3>
              <span class="badge ${isHealthWarn ? 'badge-yellow' : 'badge-green'}">
                ${isHealthWarn ? t('healthStatusWarn') : t('healthStatusGood')}
              </span>
            </div>
            <p style="font-size:0.9rem; font-weight:600; margin-bottom:6px;">
              ${lastScan ? (isBn ? lastScan.nameBn : lastScan.nameEn) : (isBn ? 'সুস্থ ধান পাতা (ডিফল্ট)' : 'Healthy Rice Leaf (Default)')}
            </p>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:14px;">
              ${t('healthLastCheck')} ${lastScan && lastScan.timestamp ? lastScan.timestamp : (isBn ? 'নমুনা তথ্য' : 'Sample baseline')}
            </p>
            <button class="btn btn-outline btn-sm" type="button" data-jump="doctor" style="width:100%;">
              ${t('quickScanBtn')}
            </button>
          </div>
        </div>

        <!-- Upcoming & Recent History -->
        <div class="grid-2">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">📌 ${t('upcomingTitle')}</h3>
              <button class="btn btn-soft btn-sm" type="button" data-jump="calendar">${isBn ? 'সব দেখুন' : 'View All'}</button>
            </div>
            <div class="list-clean">
              ${upcomingTasks.length
                ? upcomingTasks
                    .map(
                      (task) => `
                  <div class="list-row">
                    <div>
                      <div class="list-row-title">${app.escapeHtml(isBn ? task.titleBn : task.titleEn)}</div>
                      <div class="list-row-sub">${task.date} • ${app.getCategoryLabel(task.category)}</div>
                    </div>
                    <span class="badge badge-beige">${task.date}</span>
                  </div>
                `
                    )
                    .join('')
                : `<div class="empty-state">${t('calendarEmpty')}</div>`}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">✅ ${t('recentHistoryTitle')}</h3>
            </div>
            <div class="list-clean">
              ${recentTasks.length
                ? recentTasks
                    .map(
                      (task) => `
                  <div class="list-row">
                    <div>
                      <div class="list-row-title">${app.escapeHtml(isBn ? task.titleBn : task.titleEn)}</div>
                      <div class="list-row-sub">${task.date} • ${app.getCategoryLabel(task.category)}</div>
                    </div>
                    <span class="badge badge-green">${isBn ? 'সম্পন্ন' : 'Done'}</span>
                  </div>
                `
                    )
                    .join('')
                : `<div class="empty-state">${isBn ? 'এখনও কোনো সম্পন্ন কাজ নেই।' : 'No completed activities yet.'}</div>`}
            </div>
          </div>
        </div>

        <!-- BD Agri News Portal & Interactive Field Gallery -->
        <section class="card">
          <div class="section-header" style="margin-bottom:14px;">
            <div>
              <h2>📰 ${t('newsTitle')}</h2>
              <p>${t('newsSubtitle')}</p>
            </div>
            <div class="view-tabs">
              <button type="button" class="view-tab ${this.newsFilter === 'all' ? 'active' : ''}" data-news-cat="all">${t('newsAll')}</button>
              <button type="button" class="view-tab ${this.newsFilter === 'research' ? 'active' : ''}" data-news-cat="research">${isBn ? 'গবেষণা' : 'Research'}</button>
              <button type="button" class="view-tab ${this.newsFilter === 'advisory' ? 'active' : ''}" data-news-cat="advisory">${isBn ? 'পরামর্শ' : 'Advisory'}</button>
              <button type="button" class="view-tab ${this.newsFilter === 'market' ? 'active' : ''}" data-news-cat="market">${isBn ? 'বাজার' : 'Market'}</button>
            </div>
          </div>

          <div class="grid-3">
            ${window.KRISHI_DATA.bdAgriNews
              .filter((n) => this.newsFilter === 'all' || n.category === this.newsFilter)
              .map((item) => {
                const isExpanded = this.expandedNewsId === item.id;
                return `
                  <article class="card news-card card-hover">
                    <div class="news-img-wrap">
                      <img src="${item.image}" alt="${app.escapeHtml(isBn ? item.titleBn : item.titleEn)}" />
                    </div>
                    <div class="news-body">
                      <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                          <span class="badge badge-green">${isBn ? item.catBn : item.catEn}</span>
                          <span style="font-size:0.75rem; color:var(--text-muted);">${item.date}</span>
                        </div>
                        <h4 style="margin:0 0 6px; font-size:0.96rem; color:var(--green-900);">
                          ${app.escapeHtml(isBn ? item.titleBn : item.titleEn)}
                        </h4>
                        <p style="margin:0; font-size:0.84rem; color:var(--text-secondary);">
                          ${app.escapeHtml(isExpanded ? (isBn ? item.bodyBn : item.bodyEn) : (isBn ? item.summaryBn : item.summaryEn))}
                        </p>
                      </div>
                      <button type="button" class="btn btn-soft btn-sm" data-news-toggle="${item.id}">
                        ${isExpanded ? (isBn ? 'সংক্ষেপ করুন' : 'Show Less') : t('newsReadMore')}
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </section>
      </div>
    `;

    // Bind quick navigation buttons inside dashboard
    container.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        app.navigateTo(btn.getAttribute('data-jump'));
      });
    });

    // Bind BD Agri News category & expand toggles
    container.querySelectorAll('[data-news-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.newsFilter = btn.getAttribute('data-news-cat');
        this.render(container, app);
      });
    });

    container.querySelectorAll('[data-news-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-news-toggle');
        this.expandedNewsId = this.expandedNewsId === id ? null : id;
        this.render(container, app);
      });
    });

    container.querySelectorAll('[data-growth-id]').forEach((card) => {
      card.addEventListener('click', () => {
        this.selectedGrowthStage = card.getAttribute('data-growth-id');
        this.render(container, app);
      });
    });
  },

  renderGrowthExplorer(cropAge, isBn) {
    const stages = [
      {
        id: 'seedling',
        days: '1–20',
        titleBn: 'চারা পর্যায়',
        titleEn: 'Seedling Stage',
        tipBn: 'চারা রোপণের পর জমিতে হালকা (১–২ ইঞ্চি) পানি রাখুন এবং পাতা খেয়ে ফেলা পোকার দিকে নজর রাখুন।',
        tipEn: 'Keep shallow 1–2 inch water after transplanting and watch for early leaf-eating pests.',
        svg: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="54" rx="22" ry="5" fill="#D4E6D8"/><path d="M32 52V32" stroke="#3A8B58" stroke-width="3" stroke-linecap="round"/><path d="M32 42C25 38 22 30 22 24C28 26 32 33 32 42Z" fill="#68B684"/><path d="M32 39C39 35 42 27 42 21C36 23 32 30 32 39Z" fill="#3A8B58"/></svg>`
      },
      {
        id: 'tillering',
        days: '21–55',
        titleBn: 'কুশি পর্যায়',
        titleEn: 'Tillering Stage',
        tipBn: 'সক্রিয় কুশি বের হওয়ার সময় ইউরিয়া উপরি প্রয়োগ ও আগাছা পরিষ্কার রাখলে শীষের সংখ্যা বাড়ে।',
        tipEn: 'Top-dress split urea and keep weeds clear during active tillering to maximize panicle count.',
        svg: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="54" rx="24" ry="5" fill="#D4E6D8"/><path d="M32 52V20M32 52C26 40 22 30 18 20M32 52C38 40 42 30 46 20M26 52C20 44 15 36 12 28M38 52C44 44 49 36 52 28" stroke="#174B35" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="18" r="3" fill="#3A8B58"/></svg>`
      },
      {
        id: 'panicle',
        days: '56–95',
        titleBn: 'থোড় ও ফুল পর্যায়',
        titleEn: 'Panicle & Flowering',
        tipBn: 'এই সংবেদনশীল সময়ে জমিতে ২–৩ ইঞ্চি পরিষ্কার পানি ধরে রাখুন এবং ব্লাস্ট রোগের লক্ষণ পরীক্ষা করুন।',
        tipEn: 'Maintain 2–3 inches of standing water during booting and flowering, and scout for blast.',
        svg: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="54" rx="24" ry="5" fill="#D4E6D8"/><path d="M32 52V18M32 52C26 42 21 32 19 22M32 52C38 42 43 32 45 22" stroke="#174B35" stroke-width="2.6" stroke-linecap="round"/><path d="M32 18C32 11 38 9 41 13C38 18 35 20 32 18Z" fill="#86EFAC"/><circle cx="30" cy="15" r="2.2" fill="#E9B949"/><circle cx="35" cy="13" r="2.2" fill="#E9B949"/></svg>`
      },
      {
        id: 'harvest',
        days: '96–140+',
        titleBn: 'পাকা ও কাটার পর্যায়',
        titleEn: 'Ripening & Harvest',
        tipBn: 'শীষের ৮০% ধান সোনালি রঙ হলে কাটার ১০–১২ দিন আগে জমির পানি শুকিয়ে নিন।',
        tipEn: 'Drain water 10–12 days before harvest; cut when 80% of grains turn golden yellow.',
        svg: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="54" rx="24" ry="5" fill="#EFE4C4"/><path d="M32 52V24Q32 14 44 18M24 52Q22 30 16 22" stroke="#2B6E47" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="43" cy="18" rx="4" ry="7" transform="rotate(30 43 18)" fill="#E9B949"/><ellipse cx="47" cy="23" rx="3.5" ry="6" transform="rotate(42 47 23)" fill="#D99B26"/><ellipse cx="16" cy="21" rx="3.5" ry="6" transform="rotate(-25 16 21)" fill="#E9B949"/></svg>`
      }
    ];

    const autoStage = cropAge <= 20 ? 'seedling' : cropAge <= 55 ? 'tillering' : cropAge <= 95 ? 'panicle' : 'harvest';
    const activeId = this.selectedGrowthStage || autoStage;
    const activeStage = stages.find((s) => s.id === activeId) || stages[1];

    return `
      <section class="card">
        <div class="section-header" style="margin-bottom:14px;">
          <div>
            <h2>🌾 ${isBn ? 'ধানের বৃদ্ধি পর্যায় নির্দেশিকা (ক্লিক করুন)' : 'Interactive Rice Growth Stage Explorer'}</h2>
            <p>${isBn ? `আপনার ফসলের বয়স ${cropAge} দিন — যেকোনো পর্যায়ে ক্লিক করে করণীয় দেখুন` : `Your crop is ${cropAge} days old — click any stage to inspect care tips`}</p>
          </div>
          <span class="badge badge-green">${isBn ? activeStage.titleBn : activeStage.titleEn}</span>
        </div>

        <div class="growth-stage-grid">
          ${stages
            .map(
              (st) => `
            <div class="growth-stage-card ${st.id === activeId ? 'active' : ''}" data-growth-id="${st.id}" role="button" tabindex="0">
              ${st.svg}
              <div style="font-weight:700; font-size:0.9rem; color:var(--green-900);">
                ${isBn ? st.titleBn : st.titleEn}
              </div>
              <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">
                ${isBn ? `দিন ${st.days}` : `Days ${st.days}`}
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="decision-action-box" style="margin-top:14px;">
          <strong>${isBn ? `${activeStage.titleBn} পরামর্শ:` : `${activeStage.titleEn} Tip:`}</strong>
          <span>${isBn ? activeStage.tipBn : activeStage.tipEn}</span>
        </div>
      </section>
    `;
  }
};
