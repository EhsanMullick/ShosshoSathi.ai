// ShosshoSathi AI (Krishi AI) - Bangla Krishi Assistant (Predefined Educational Knowledge Base)

window.KrishiAssistant = {
  messages: [],
  isTyping: false,

  initGreeting(app) {
    if (this.messages.length === 0) {
      const isBn = app.state.language === 'bn';
      this.messages.push({
        role: 'assistant',
        textBn: 'আসসালামু আলাইকুম! আমি শস্যসাথী বাংলা কৃষি সহায়ক। ধান চাষ, সার প্রয়োগ, সেচ বা রোগবালাই নিয়ে নিচের প্রশ্নগুলো থেকে বেছে নিন অথবা আপনার প্রশ্ন লিখুন।',
        textEn: 'Hello! I am ShosshoSathi Krishi Assistant. Choose a suggested question below or type your rice farming question in Bangla or English.'
      });
    }
  },

  findResponse(query, appLang) {
    const q = query.trim().toLowerCase();
    const kb = window.KRISHI_DATA.assistantKnowledge;
    const isInputBn = /[\u0980-\u09FF]/.test(query);
    const useBn = isInputBn || appLang === 'bn';

    let bestMatch = null;
    let bestScore = 0;

    kb.forEach((entry) => {
      let score = 0;
      entry.keywords.forEach((kw) => {
        if (q.includes(kw.toLowerCase())) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        bestMatch = entry;
      }
    });

    if (bestMatch) {
      return useBn ? bestMatch.answerBn : bestMatch.answerEn;
    }

    return useBn
      ? 'ধন্যবাদ আপনার প্রশ্নের জন্য! বর্তমানে আমি ধান চাষের সার, সেচ (AWD), পাতার রোগ (ব্লাস্ট/হলুদ দাগ), ফসল পর্যবেক্ষণ এবং ধান কাটার সময় সম্পর্কে পূর্বনির্ধারিত তথ্য দিতে পারি। বিস্তারিত মাঠপর্যায়ের পরামর্শের জন্য কৃষি কল সেন্টার **১৬১২৩** নম্বরে যোগাযোগ করুন।'
      : 'Thank you for your question! Currently this educational demo covers fertilizer timing, AWD irrigation, leaf spots/yellowing, crop health monitoring, and rice harvest timing. For field-specific advice, please consult your local agriculture officer or call 16123.';
  },

  render(container, app) {
    this.initGreeting(app);
    const t = app.t.bind(app);
    const isBn = app.state.language === 'bn';
    const kb = window.KRISHI_DATA.assistantKnowledge;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="section-header">
          <div>
            <h2>💬 ${t('assistantTitle')}</h2>
            <p>${t('assistantSubtitle')}</p>
          </div>
          <button type="button" id="clearChatBtn" class="btn btn-outline btn-sm">${t('clearChatBtn')}</button>
        </div>

        <div class="disclaimer-box" role="note">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:2px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          <div>${t('assistantNotice')}</div>
        </div>

        <!-- Suggested Questions -->
        <div>
          <div style="font-size:0.84rem; font-weight:600; color:var(--text-secondary); margin-bottom:8px;">
            ${t('suggestedQuestionsTitle')}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${kb
              .slice(0, 4)
              .map((item, idx) => {
                // Keep the 4th question bilingual / English example as requested in prompt
                const label = idx === 3 && !isBn ? item.questionEn : idx === 3 ? item.questionEn : isBn ? item.questionBn : item.questionEn;
                const displayQ = idx === 3 ? 'How can I monitor rice crop health?' : (isBn ? item.questionBn : item.questionEn);
                return `
                  <button type="button" class="btn btn-soft btn-sm" data-suggested-q="${app.escapeHtml(displayQ)}">
                    ${app.escapeHtml(displayQ)}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- Chat Interface -->
        <div class="chat-shell">
          <div id="chatMessages" class="chat-messages">
            ${this.messages
              .map((msg) => {
                const text = msg.text !== undefined ? msg.text : (isBn ? msg.textBn : msg.textEn);
                return `<div class="chat-bubble ${msg.role}">${app.escapeHtml(text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>`;
              })
              .join('')}
            ${
              this.isTyping
                ? `
              <div class="chat-bubble assistant">
                <div class="typing-dots" aria-label="Typing"><span></span><span></span><span></span></div>
              </div>
            `
                : ''
            }
          </div>

          <form id="chatForm" class="chat-input-bar">
            <input id="chatInput" type="text" placeholder="${t('chatPlaceholder')}" autocomplete="off" required />
            <button type="submit" class="btn btn-primary" ${this.isTyping ? 'disabled' : ''}>${t('sendBtn')}</button>
          </form>
        </div>
      </div>
    `;

    const msgBox = container.querySelector('#chatMessages');
    msgBox.scrollTop = msgBox.scrollHeight;

    this.bindEvents(container, app);
  },

  sendMessage(text, container, app) {
    const clean = text.trim();
    if (!clean || this.isTyping) return;

    this.messages.push({ role: 'user', text: clean });
    this.isTyping = true;
    this.render(container, app);

    setTimeout(() => {
      const reply = this.findResponse(clean, app.state.language);
      this.isTyping = false;
      this.messages.push({ role: 'assistant', text: reply });
      this.render(container, app);
    }, 650);
  },

  bindEvents(container, app) {
    const form = container.querySelector('#chatForm');
    const input = container.querySelector('#chatInput');
    const clearBtn = container.querySelector('#clearChatBtn');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.sendMessage(input.value, container, app);
    });

    container.querySelectorAll('[data-suggested-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sendMessage(btn.getAttribute('data-suggested-q'), container, app);
      });
    });

    clearBtn.addEventListener('click', () => {
      this.messages = [];
      this.isTyping = false;
      this.render(container, app);
    });
  }
};
