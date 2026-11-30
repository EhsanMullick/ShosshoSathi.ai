// ShosshoSathi AI (Krishi AI) - Smart Rice Calendar

window.KrishiCalendar = {
  viewMode: 'weekly', // 'weekly' | 'monthly'

  render(container, app) {
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const profile = app.state.profile;
    const tasks = [...app.state.tasks].sort((a, b) => a.date.localeCompare(b.date));

    const completedCount = tasks.filter((item) => item.completed).length;
    const totalCount = tasks.length;
    const progressPct = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

    // Filter tasks for weekly (next/recent 10 days around reference) vs monthly (all)
    const visibleTasks =
      this.viewMode === 'weekly'
        ? tasks.filter((task) => {
            const diff = Math.abs(new Date(task.date) - new Date('2026-11-30')) / (1000 * 60 * 60 * 24);
            return diff <= 10;
          })
        : tasks;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>📅 ${t('calendarTitle')}</h2>
            <p>${t('calendarSubtitle')}</p>
          </div>
          <button type="button" id="openAddTaskBtn" class="btn btn-primary">
            ${t('addActivityBtn')}
          </button>
        </div>

        <!-- Variety, Planting Date & Progress Controls -->
        <div class="grid-3">
          <div class="card">
            <div class="form-group" style="margin-bottom:0;">
              <label for="calVarietySelect">${t('labelVariety')}</label>
              <select id="calVarietySelect">
                ${window.KRISHI_DATA.varieties
                  .map(
                    (v) =>
                      `<option value="${v.id}" ${v.id === profile.riceVariety ? 'selected' : ''}>${isBn ? v.bn : v.en}</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>

          <div class="card">
            <div class="form-group" style="margin-bottom:0;">
              <label for="calPlantingDate">${t('labelPlantingDate')}</label>
              <input id="calPlantingDate" type="date" value="${app.escapeHtml(profile.plantingDate)}" />
            </div>
          </div>

          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.88rem; font-weight:600;">
              <span>${t('progressLabel')}</span>
              <span style="color:var(--green-900);">${completedCount}/${totalCount} (${progressPct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${progressPct}%;"></div>
            </div>
          </div>
        </div>

        <!-- View Switcher & Task List -->
        <div class="card">
          <div class="card-header" style="flex-wrap:wrap;">
            <div class="view-tabs" role="tablist">
              <button type="button" class="view-tab ${this.viewMode === 'weekly' ? 'active' : ''}" data-cal-view="weekly">
                ${t('viewWeekly')}
              </button>
              <button type="button" class="view-tab ${this.viewMode === 'monthly' ? 'active' : ''}" data-cal-view="monthly">
                ${t('viewMonthly')}
              </button>
            </div>
            <div style="font-size:0.82rem; color:var(--text-muted);">
              ${isBn ? 'সম্পন্ন করতে বক্সে টিক দিন' : 'Check off tasks as you complete them'}
            </div>
          </div>

          <div class="list-clean">
            ${
              visibleTasks.length
                ? visibleTasks
                    .map((task) => {
                      const title = isBn ? task.titleBn : task.titleEn;
                      const note = isBn ? task.noteBn : task.noteEn;
                      return `
                        <div class="task-item ${task.completed ? 'completed' : ''}">
                          <input
                            type="checkbox"
                            class="task-checkbox"
                            data-toggle-task="${task.id}"
                            ${task.completed ? 'checked' : ''}
                            aria-label="${app.escapeHtml(title)}"
                          />
                          <div style="flex:1; min-width:0;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                              <span class="task-title" style="font-weight:600; font-size:0.95rem;">
                                ${app.escapeHtml(title)}
                              </span>
                              <div style="display:flex; gap:6px; align-items:center;">
                                <span class="badge badge-green">${app.getCategoryLabel(task.category)}</span>
                                <span class="badge badge-beige">${task.date}</span>
                              </div>
                            </div>
                            ${note ? `<p style="margin:6px 0 0; font-size:0.84rem; color:var(--text-secondary);">${app.escapeHtml(note)}</p>` : ''}
                          </div>
                        </div>
                      `;
                    })
                    .join('')
                : `<div class="empty-state">${t('calendarEmpty')}</div>`
            }
          </div>
        </div>
      </div>
    `;

    // Bind events
    container.querySelector('#openAddTaskBtn').addEventListener('click', () => app.openTaskModal());

    container.querySelector('#calVarietySelect').addEventListener('change', (e) => {
      app.updateProfile({ riceVariety: e.target.value });
      app.showToast(isBn ? 'ধানের জাত হালনাগাদ হয়েছে' : 'Rice variety updated');
    });

    container.querySelector('#calPlantingDate').addEventListener('change', (e) => {
      if (e.target.value) {
        app.updateProfile({ plantingDate: e.target.value });
        app.showToast(isBn ? 'রোপণের তারিখ সংরক্ষিত হয়েছে' : 'Planting date saved');
      }
    });

    container.querySelectorAll('[data-cal-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.viewMode = btn.getAttribute('data-cal-view');
        this.render(container, app);
      });
    });

    container.querySelectorAll('[data-toggle-task]').forEach((checkbox) => {
      checkbox.addEventListener('change', () => {
        app.toggleTask(checkbox.getAttribute('data-toggle-task'));
      });
    });
  }
};
