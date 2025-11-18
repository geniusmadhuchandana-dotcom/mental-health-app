// AI Chat Sidebar - Confidential, Local-Only Implementation
// Uses TensorFlow.js Universal Sentence Encoder for semantic understanding
// All conversations stored in localStorage only - never sent to external servers

class AIChatSidebar {
  constructor() {
    this.isOpen = false;
    this.messages = [];
    this.storageKey = 'mh_ai_chat_v1';
    this.settingsKey = 'mh_ai_settings_v1';
    this.sentimentHistoryKey = 'mh_sentiment_history_v1';
    this.model = null;
    this.modelLoading = false;
    this.modelLoaded = false;
    this.conversationContext = [];
    this.sentimentHistory = [];
    this.settings = this.loadSettings();
    this.responseDB = this.buildResponseDatabase();
    this.guidedPrompts = this.buildGuidedPrompts();
    this.recognition = null;
    this.isListening = false;
    this.init();
  }

  buildGuidedPrompts() {
    return [
      "How are you feeling today?",
      "What's been on your mind lately?",
      "Is there something you'd like to talk about?",
      "What's one thing that went well today?",
      "What's challenging you right now?",
      "How have you been taking care of yourself?",
      "What do you need right now?",
      "What would make today better?",
      "Is there anything weighing on you?"
    ];
  }

  loadSettings() {
    try {
      const stored = localStorage.getItem(this.settingsKey);
      return stored ? JSON.parse(stored) : {
        responseStyle: 'balanced', // warm, balanced, concise
        showSentiment: true,
        suggestActivities: true,
        contextMemory: 5, // number of previous messages to remember
        voiceInput: true,
        guidedPrompts: true,
        moodIntegration: true
      };
    } catch (e) {
      return {
        responseStyle: 'balanced',
        showSentiment: true,
        suggestActivities: true,
        contextMemory: 5,
        voiceInput: true,
        guidedPrompts: true,
        moodIntegration: true
      };
    }
  }

  saveSettings() {
    try {
      localStorage.setItem(this.settingsKey, JSON.stringify(this.settings));
    } catch (e) {
      console.warn('Failed to save settings');
    }
  }

  buildResponseDatabase() {
    // Expanded knowledge base with semantic categories (12 categories)
    return [
      // Anxiety & Stress
      {
        category: 'anxiety',
        emotion: 'anxious',
        color: '#fbbf24',
        examples: ['I feel anxious', 'I am worried', 'I feel stressed', 'I cannot stop worrying', 'I am having panic', 'I feel nervous'],
        responses: {
          warm: [
            "I can hear that anxiety is weighing on you right now. That takes courage to share. The breathing exercise is specifically designed to calm your nervous system - would you like to try it?",
            "Anxiety can feel so overwhelming, and you're not alone in experiencing it. Have you tried the progressive relaxation? It's helped many people release that physical tension."
          ],
          balanced: [
            "It sounds like you're experiencing anxiety. That's a completely valid feeling. Have you tried the breathing exercise? It can help calm your nervous system in just a few minutes.",
            "Anxiety can feel overwhelming. The progressive relaxation exercise might help release some of that tension."
          ],
          concise: [
            "Try the breathing exercise - it helps with anxiety.",
            "Progressive relaxation can reduce stress and worry."
          ]
        }
      },
      // Sadness & Depression
      {
        category: 'sadness',
        emotion: 'sad',
        color: '#60a5fa',
        examples: ['I feel sad', 'I am depressed', 'I feel down', 'I feel hopeless', 'Everything feels dark', 'I feel empty'],
        responses: {
          warm: [
            "I hear that you're going through a really difficult time, and I want you to know that your feelings are completely valid and important. Please consider reaching out to a counselor or therapist who can provide the support you deserve. In the meantime, the gratitude journal might offer a small moment of gentleness.",
            "Depression can make everything feel so heavy. Please be incredibly gentle with yourself right now. You're showing strength by being here and sharing this."
          ],
          balanced: [
            "I hear that you're going through a difficult time. Your feelings are valid. Consider trying the gratitude journal - sometimes small practices can help shift perspective, even slightly.",
            "Depression can make everything feel heavy. Please reach out to a counselor or therapist for professional support."
          ],
          concise: [
            "Your feelings matter. Consider professional support.",
            "Try the gratitude journal for a gentle practice."
          ]
        }
      },
      // Positive emotions & Gratitude
      {
        category: 'gratitude',
        emotion: 'grateful',
        color: '#6ee7b7',
        examples: ['I feel grateful', 'I am thankful', 'I feel happy', 'Today was good', 'I feel better', 'I appreciate'],
        responses: {
          warm: [
            "It's so wonderful to hear something positive from you! These moments of gratitude and joy are precious. The gratitude journal is perfect for capturing and savoring them.",
            "I'm genuinely glad you're experiencing something uplifting. Holding onto these good moments helps build resilience for the harder times."
          ],
          balanced: [
            "It's wonderful to hear something positive! Acknowledging good moments is important for wellbeing.",
            "The gratitude journal is perfect for capturing these moments."
          ],
          concise: [
            "Great to hear! Log it in the gratitude journal.",
            "Savoring positive moments builds resilience."
          ]
        }
      },
      // Sleep issues
      {
        category: 'sleep',
        emotion: 'tired',
        color: '#a78bfa',
        examples: ['I cannot sleep', 'I am tired', 'I feel exhausted', 'Insomnia', 'I need rest', 'I am drained'],
        responses: {
          warm: [
            "Sleep is absolutely crucial for mental health, and it sounds like you really need rest. The progressive relaxation exercise can help prepare your body and mind for sleep. Also, being kind to yourself about needing rest is important.",
            "Exhaustion affects everything - your mood, your thinking, your resilience. Please prioritize rest when you can. It's not a luxury, it's essential."
          ],
          balanced: [
            "Sleep is crucial for mental health. The progressive relaxation exercise can help prepare for rest.",
            "Rest is essential. Have you tried creating a calming bedtime routine?"
          ],
          concise: [
            "Try progressive relaxation before bed.",
            "Rest is essential, not optional."
          ]
        }
      },
      // Overwhelm
      {
        category: 'overwhelm',
        emotion: 'overwhelmed',
        color: '#fb923c',
        examples: ['I feel overwhelmed', 'Too much to handle', 'I cannot cope', 'Everything is too much', 'I am drowning'],
        responses: {
          warm: [
            "When everything feels like too much, remember: you don't have to handle it all at once. Can you focus on just one small, manageable thing right now? Even resting counts as doing something.",
            "Feeling overwhelmed is your mind's way of saying 'pause.' The mindful coloring activity might help you focus on something simple and calming."
          ],
          balanced: [
            "When everything feels overwhelming, try focusing on one small thing at a time. You don't have to handle everything at once.",
            "The mindful coloring activity can help you focus on something simple and calming."
          ],
          concise: [
            "Focus on one small thing at a time.",
            "Try mindful coloring to ground yourself."
          ]
        }
      },
      // Loneliness
      {
        category: 'lonely',
        emotion: 'lonely',
        color: '#c084fc',
        examples: ['I feel lonely', 'I am alone', 'Nobody understands', 'I feel isolated', 'I have no one'],
        responses: {
          warm: [
            "Loneliness is such a painful feeling, and I'm really glad you reached out, even here. While I'm just a chatbot, please know that your feelings matter deeply. Consider connecting with a support group or counselor who can provide real human connection.",
            "You're not as alone as you might feel right now. Many people experience loneliness. Is there someone you trust that you could reach out to?"
          ],
          balanced: [
            "Loneliness is difficult. Reaching out here is a brave step. Consider connecting with a support group or counselor.",
            "You're not as alone as you feel. Many experience this. Can you reach out to someone you trust?"
          ],
          concise: [
            "Reaching out is brave. Consider support groups.",
            "You're not alone in feeling this way."
          ]
        }
      },
      // Anger & Frustration
      {
        category: 'anger',
        emotion: 'angry',
        color: '#ef4444',
        examples: ['I am angry', 'I feel frustrated', 'I am furious', 'I am irritated', 'Everything annoys me'],
        responses: {
          warm: [
            "Anger is a valid emotion that often signals something important. It's okay to feel this way. The progressive relaxation might help release some of that physical tension that comes with anger.",
            "Frustration and anger need healthy outlets. Physical movement or the breathing exercise can help process these intense feelings."
          ],
          balanced: [
            "Anger is valid and often signals something important. Progressive relaxation can help release tension.",
            "Try the breathing exercise to process intense feelings."
          ],
          concise: [
            "Anger is valid. Try progressive relaxation.",
            "Breathing exercise helps process anger."
          ]
        }
      },
      // Fear & Panic
      {
        category: 'fear',
        emotion: 'afraid',
        color: '#f87171',
        examples: ['I am scared', 'I feel afraid', 'I am panicking', 'I have fear', 'I am terrified'],
        responses: {
          warm: [
            "Fear and panic can be so intense. Right now, you're safe. Try grounding yourself: name 5 things you can see around you. The breathing exercise can also help bring you back to the present moment.",
            "When panic strikes, remember that feelings pass. You've gotten through this before, and you will again. Focus on your breath."
          ],
          balanced: [
            "Fear is intense but you're safe right now. Try the 5-4-3-2-1 grounding technique or the breathing exercise.",
            "Panic feelings pass. Focus on breath and grounding."
          ],
          concise: [
            "You're safe. Try grounding: 5 things you see.",
            "Use the breathing exercise for panic."
          ]
        }
      },
      // Hope & Optimism
      {
        category: 'hope',
        emotion: 'hopeful',
        color: '#34d399',
        examples: ['I feel hopeful', 'Things might get better', 'I see light', 'I feel optimistic', 'I have hope'],
        responses: {
          warm: [
            "Hope is such a powerful feeling! Hold onto this. The positive affirmations can help reinforce this optimistic mindset.",
            "I'm so glad you're feeling hopeful. That's a beautiful sign of resilience and strength."
          ],
          balanced: [
            "Hope is powerful. The positive affirmations can help reinforce this feeling.",
            "Hopeful feelings are important to acknowledge and nurture."
          ],
          concise: [
            "Hope is powerful. Try positive affirmations.",
            "Nurture this hopeful feeling."
          ]
        }
      },
      // Guilt & Shame
      {
        category: 'guilt',
        emotion: 'guilty',
        color: '#f59e0b',
        examples: ['I feel guilty', 'I am ashamed', 'I feel bad about', 'I regret', 'I did something wrong'],
        responses: {
          warm: [
            "Guilt and shame are heavy emotions. Remember that everyone makes mistakes - it's part of being human. Can you practice self-compassion right now? What would you say to a friend feeling this way?",
            "Carrying guilt is exhausting. Consider whether this guilt is helpful or harmful. The positive affirmations might offer some gentle perspective."
          ],
          balanced: [
            "Guilt is heavy. Practice self-compassion - what would you tell a friend feeling this way?",
            "Everyone makes mistakes. Positive affirmations can offer perspective."
          ],
          concise: [
            "Practice self-compassion with guilt.",
            "Everyone makes mistakes. Be kind to yourself."
          ]
        }
      },
      // Confusion & Uncertainty
      {
        category: 'confusion',
        emotion: 'confused',
        color: '#94a3b8',
        examples: ['I feel confused', 'I do not know', 'I am uncertain', 'I am lost', 'I cannot decide'],
        responses: {
          warm: [
            "Uncertainty and confusion are uncomfortable, but they're also natural when facing complex situations. Sometimes journaling can help clarify thoughts. What feels most unclear right now?",
            "It's okay not to have all the answers. The journaling activity might help you explore and clarify what you're feeling."
          ],
          balanced: [
            "Confusion is natural with complex situations. Journaling can help clarify thoughts.",
            "It's okay not to have answers. Try journaling to explore feelings."
          ],
          concise: [
            "Try journaling to clarify confusion.",
            "Uncertainty is natural. Write it out."
          ]
        }
      },
      // General support
      {
        category: 'general',
        emotion: 'neutral',
        color: '#64748b',
        examples: ['I need help', 'I want to talk', 'Can you listen', 'I need support', 'Hello'],
        responses: {
          warm: [
            "I'm here to listen with complete privacy and no judgment. Take your time and share whatever feels right. Everything we discuss stays private on your device.",
            "Thank you for reaching out. Your feelings and experiences matter. What's on your mind today?"
          ],
          balanced: [
            "I'm here to listen. Share whatever feels right. Everything stays private on your device.",
            "Thank you for reaching out. What would be most helpful right now?"
          ],
          concise: [
            "I'm listening. What's on your mind?",
            "How can I help today?"
          ]
        }
      }
    ];
  }

  init() {
    this.loadMessages();
    this.createUI();
    this.attachEvents();
  }

  loadMessages() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      this.messages = stored ? JSON.parse(stored) : [];
    } catch (e) {
      this.messages = [];
    }
  }

  saveMessages() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.messages));
    } catch (e) {
      console.warn('Failed to save chat history');
    }
  }

  createUI() {
    // Toggle button
    const toggle = document.createElement('button');
    toggle.className = 'ai-chat-toggle';
    toggle.innerHTML = '💬';
    toggle.setAttribute('aria-label', 'Open AI chat assistant');
    this.toggleBtn = toggle;

    // Sidebar
    const sidebar = document.createElement('div');
    sidebar.className = 'ai-chat-sidebar';
    sidebar.innerHTML = `
      <div class="ai-chat-header">
        <h3>Confidential AI Chat</h3>
        <div class="ai-chat-header-controls">
          <button class="ai-chat-settings-btn" aria-label="Settings">⚙️</button>
          <button class="ai-chat-close" aria-label="Close chat">×</button>
        </div>
      </div>
      <div class="ai-chat-privacy">
        🔒 Fully private: All conversations stay on your device. Powered by TensorFlow.js running locally.
      </div>
      <div class="ai-chat-status" style="padding:8px 12px;background:#e0f2fe;color:#075985;font-size:0.85rem;display:none;">
        Loading AI model...
      </div>
      <div class="ai-chat-messages" role="log" aria-live="polite"></div>
      <div class="ai-sentiment-viz" style="display:${this.settings.showSentiment ? 'block' : 'none'}">
        <div style="font-size:0.75rem;font-weight:600;margin-bottom:4px;color:#64748b">Detected emotions:</div>
        <div id="sentiment-bars"></div>
      </div>
      <div class="ai-chat-input-area">
        <button class="ai-voice-btn" id="voice-btn" aria-label="Voice input" style="display:${this.settings.voiceInput && this.supportsVoice() ? 'block' : 'none'}">🎤</button>
        <button class="ai-prompt-btn" id="prompt-btn" aria-label="Guided prompt" style="display:${this.settings.guidedPrompts ? 'block' : 'none'}">💭</button>
        <input type="text" class="ai-chat-input" placeholder="Type your thoughts..." aria-label="Chat message" />
        <button class="ai-chat-send">Send</button>
      </div>
    `;
    
    // Settings panel
    const settingsPanel = document.createElement('div');
    settingsPanel.className = 'ai-settings-panel';
    settingsPanel.innerHTML = `
      <h4>Chat Settings</h4>
      
      <div class="setting-group">
        <label for="response-style">Response Style</label>
        <select id="response-style">
          <option value="warm" ${this.settings.responseStyle === 'warm' ? 'selected' : ''}>Warm & Supportive</option>
          <option value="balanced" ${this.settings.responseStyle === 'balanced' ? 'selected' : ''}>Balanced</option>
          <option value="concise" ${this.settings.responseStyle === 'concise' ? 'selected' : ''}>Concise</option>
        </select>
        <div class="setting-description">Choose how detailed and warm responses should be</div>
      </div>
      
      <div class="setting-group">
        <label>
          <input type="checkbox" id="show-sentiment" ${this.settings.showSentiment ? 'checked' : ''}>
          Show emotion analysis
        </label>
        <div class="setting-description">Display real-time sentiment visualization</div>
      </div>
      
      <div class="setting-group">
        <label>
          <input type="checkbox" id="suggest-activities" ${this.settings.suggestActivities ? 'checked' : ''}>
          Suggest activities
        </label>
        <div class="setting-description">Include activity recommendations in responses</div>
      </div>

      <div class="setting-group">
        <label>
          <input type="checkbox" id="voice-input" ${this.settings.voiceInput ? 'checked' : ''}>
          Enable voice input
        </label>
        <div class="setting-description">Use microphone for hands-free chatting</div>
      </div>

      <div class="setting-group">
        <label>
          <input type="checkbox" id="guided-prompts" ${this.settings.guidedPrompts ? 'checked' : ''}>
          Show guided prompts
        </label>
        <div class="setting-description">Quick conversation starters</div>
      </div>

      <div class="setting-group">
        <label>
          <input type="checkbox" id="mood-integration" ${this.settings.moodIntegration ? 'checked' : ''}>
          Integrate with mood tracker
        </label>
        <div class="setting-description">AI adapts based on recent mood logs</div>
      </div>
      
      <div class="setting-group">
        <label for="context-memory">Conversation memory: <span id="context-value">${this.settings.contextMemory}</span> messages</label>
        <input type="range" id="context-memory" min="0" max="10" value="${this.settings.contextMemory}">
        <div class="setting-description">How many previous messages to remember for context</div>
      </div>
      
      <div class="setting-group">
        <button id="export-sentiment-btn" class="btn" style="width:100%;background:#3b82f6;margin-bottom:8px">Export Sentiment Data</button>
        <button id="clear-history-btn" class="btn" style="width:100%;background:#dc2626">Clear Chat History</button>
      </div>
    `;
    
    this.sidebar = sidebar;
    this.settingsPanel = settingsPanel;

    document.body.appendChild(toggle);
    document.body.appendChild(sidebar);
    sidebar.appendChild(settingsPanel);

    this.messagesContainer = sidebar.querySelector('.ai-chat-messages');
    this.input = sidebar.querySelector('.ai-chat-input');
    this.sendBtn = sidebar.querySelector('.ai-chat-send');
    this.closeBtn = sidebar.querySelector('.ai-chat-close');
    this.statusBar = sidebar.querySelector('.ai-chat-status');
    this.settingsBtn = sidebar.querySelector('.ai-chat-settings-btn');
    this.sentimentViz = sidebar.querySelector('.ai-sentiment-viz');
    this.sentimentBars = sidebar.querySelector('#sentiment-bars');
    this.voiceBtn = sidebar.querySelector('#voice-btn');
    this.promptBtn = sidebar.querySelector('#prompt-btn');

    this.renderMessages();
    this.attachSettingsListeners();
    this.initVoiceRecognition();
  }

  supportsVoice() {
    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  }

  initVoiceRecognition() {
    if (!this.supportsVoice()) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      this.input.value = transcript;
      this.isListening = false;
      this.voiceBtn.classList.remove('listening');
      this.voiceBtn.textContent = '🎤';
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      this.isListening = false;
      this.voiceBtn.classList.remove('listening');
      this.voiceBtn.textContent = '🎤';
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.voiceBtn.classList.remove('listening');
      this.voiceBtn.textContent = '🎤';
    };
  }

  attachEvents() {
    this.toggleBtn.addEventListener('click', () => this.toggle());
    this.closeBtn.addEventListener('click', () => this.close());
    this.sendBtn.addEventListener('click', () => this.sendMessage());
    this.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });
    // Real-time sentiment analysis as user types
    this.input.addEventListener('input', () => {
      if (this.settings.showSentiment && this.input.value.trim().length > 10) {
        this.analyzeSentiment(this.input.value);
      }
    });

    // Voice input
    if (this.voiceBtn) {
      this.voiceBtn.addEventListener('click', () => this.toggleVoiceInput());
    }

    // Guided prompts
    if (this.promptBtn) {
      this.promptBtn.addEventListener('click', () => this.showGuidedPrompts());
    }
  }

  toggleVoiceInput() {
    if (!this.recognition) return;

    if (this.isListening) {
      this.recognition.stop();
      this.isListening = false;
      this.voiceBtn.classList.remove('listening');
      this.voiceBtn.textContent = '🎤';
    } else {
      try {
        this.recognition.start();
        this.isListening = true;
        this.voiceBtn.classList.add('listening');
        this.voiceBtn.textContent = '🔴';
      } catch (error) {
        console.error('Voice input error:', error);
      }
    }
  }

  showGuidedPrompts() {
    const promptText = this.guidedPrompts[Math.floor(Math.random() * this.guidedPrompts.length)];
    this.input.value = promptText;
    this.input.focus();
  }

  attachSettingsListeners() {
    this.settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.settingsPanel.classList.toggle('open');
    });

    // Close settings when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.settingsPanel.contains(e.target) && e.target !== this.settingsBtn) {
        this.settingsPanel.classList.remove('open');
      }
    });

    // Response style
    document.getElementById('response-style').addEventListener('change', (e) => {
      this.settings.responseStyle = e.target.value;
      this.saveSettings();
    });

    // Show sentiment
    document.getElementById('show-sentiment').addEventListener('change', (e) => {
      this.settings.showSentiment = e.target.checked;
      this.sentimentViz.style.display = e.target.checked ? 'block' : 'none';
      this.saveSettings();
    });

    // Suggest activities
    document.getElementById('suggest-activities').addEventListener('change', (e) => {
      this.settings.suggestActivities = e.target.checked;
      this.saveSettings();
    });

    // Context memory
    document.getElementById('context-memory').addEventListener('input', (e) => {
      this.settings.contextMemory = parseInt(e.target.value);
      document.getElementById('context-value').textContent = e.target.value;
      this.saveSettings();
    });

    // Voice input
    document.getElementById('voice-input').addEventListener('change', (e) => {
      this.settings.voiceInput = e.target.checked;
      if (this.voiceBtn) {
        this.voiceBtn.style.display = e.target.checked && this.supportsVoice() ? 'block' : 'none';
      }
      this.saveSettings();
    });

    // Guided prompts
    document.getElementById('guided-prompts').addEventListener('change', (e) => {
      this.settings.guidedPrompts = e.target.checked;
      if (this.promptBtn) {
        this.promptBtn.style.display = e.target.checked ? 'block' : 'none';
      }
      this.saveSettings();
    });

    // Mood integration
    document.getElementById('mood-integration').addEventListener('change', (e) => {
      this.settings.moodIntegration = e.target.checked;
      this.saveSettings();
    });

    // Export sentiment
    document.getElementById('export-sentiment-btn').addEventListener('click', () => {
      this.exportSentimentData();
    });

    // Clear history
    document.getElementById('clear-history-btn').addEventListener('click', () => {
      this.clearHistory();
    });
  }

  async getMoodContext() {
    if (!this.settings.moodIntegration) return null;

    try {
      const moodData = window.MHStorage ? window.MHStorage.get('mh_mood_v1', []) : [];
      if (moodData.length === 0) return null;

      // Get last 7 days of mood
      const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
      const recentMoods = moodData.filter(m => m.t > weekAgo);

      if (recentMoods.length === 0) return null;

      const avgMood = recentMoods.reduce((sum, m) => sum + m.v, 0) / recentMoods.length;
      const trend = recentMoods.length >= 2 ? 
        (recentMoods[recentMoods.length - 1].v - recentMoods[0].v) : 0;

      return { avgMood, trend, count: recentMoods.length };
    } catch (e) {
      return null;
    }
  }

  exportSentimentData() {
    const data = {
      exportDate: new Date().toISOString(),
      messages: this.messages,
      sentimentHistory: this.sentimentHistory,
      settings: this.settings
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sentiment-analysis-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.sidebar.classList.add('open');
    this.isOpen = true;
    this.input.focus();
    // Load model when first opened
    if (!this.modelLoaded && !this.modelLoading) {
      this.loadModel();
    }
  }

  close() {
    this.sidebar.classList.remove('open');
    this.isOpen = false;
  }

  renderMessages() {
    this.messagesContainer.innerHTML = '';
    if (this.messages.length === 0) {
      const welcome = document.createElement('div');
      welcome.className = 'ai-message assistant';
      welcome.textContent = "Hi, I'm here to listen. Share what's on your mind. Everything stays private on your device. I use TensorFlow.js to understand and respond empathetically.";
      this.messagesContainer.appendChild(welcome);
      return;
    }
    this.messages.forEach(msg => {
      const div = document.createElement('div');
      div.className = `ai-message ${msg.role}`;
      div.textContent = msg.content;
      this.messagesContainer.appendChild(div);
    });
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
  }

  async loadModel() {
    if (this.modelLoading || this.modelLoaded) return;
    
    this.modelLoading = true;
    this.statusBar.style.display = 'block';
    this.statusBar.textContent = 'Loading AI model (this may take a moment)...';
    
    try {
      // Load Universal Sentence Encoder (lite version, ~50MB)
      this.model = await use.load();
      this.modelLoaded = true;
      this.statusBar.textContent = '✓ AI model loaded and ready';
      setTimeout(() => {
        this.statusBar.style.display = 'none';
      }, 2000);
    } catch (error) {
      console.error('Failed to load model:', error);
      this.statusBar.textContent = '⚠ Using basic mode (model failed to load)';
      this.statusBar.style.background = '#fef3c7';
      setTimeout(() => {
        this.statusBar.style.display = 'none';
      }, 3000);
    } finally {
      this.modelLoading = false;
    }
  }

  async findBestResponse(userMessage) {
    // Update conversation context
    this.conversationContext.push(userMessage);
    if (this.conversationContext.length > this.settings.contextMemory) {
      this.conversationContext.shift();
    }

    // Check mood context for personalization
    const moodContext = await this.getMoodContext();

    if (!this.modelLoaded || !this.model) {
      // Fallback to simple pattern matching
      return this.simplePatternMatch(userMessage, moodContext);
    }

    try {
      // Build context-aware query (combine recent messages if context memory > 0)
      let queryText = userMessage;
      if (this.settings.contextMemory > 0 && this.conversationContext.length > 1) {
        // Weight recent context more heavily
        const recentContext = this.conversationContext.slice(-3).join('. ');
        queryText = recentContext;
      }

      // Encode user message
      const userEmbedding = await this.model.embed([queryText]);
      
      // Find best matching category
      let bestMatch = null;
      let bestScore = -1;
      let emotionScores = {};

      for (const category of this.responseDB) {
        // Encode all examples for this category
        const exampleEmbeddings = await this.model.embed(category.examples);
        
        // Calculate similarity scores
        const userTensor = userEmbedding.arraySync()[0];
        const exampleTensors = exampleEmbeddings.arraySync();
        
        let maxSimilarity = 0;
        for (const exampleTensor of exampleTensors) {
          const similarity = this.cosineSimilarity(userTensor, exampleTensor);
          if (similarity > maxSimilarity) {
            maxSimilarity = similarity;
          }
        }
        
        emotionScores[category.category] = maxSimilarity;
        
        if (maxSimilarity > bestScore) {
          bestScore = maxSimilarity;
          bestMatch = category;
        }
      }

      // Save sentiment to history
      this.sentimentHistory.push({
        timestamp: Date.now(),
        message: userMessage,
        scores: emotionScores,
        topEmotion: bestMatch?.category
      });

      // Update sentiment visualization
      if (this.settings.showSentiment) {
        this.renderSentiment(emotionScores);
      }

      // If we found a good match (similarity > 0.5), use it
      if (bestMatch && bestScore > 0.5) {
        const styleResponses = bestMatch.responses[this.settings.responseStyle] || bestMatch.responses.balanced;
        let response = styleResponses[Math.floor(Math.random() * styleResponses.length)];

        // Add mood context if available
        if (moodContext && this.settings.moodIntegration) {
          response += this.getMoodContextNote(moodContext);
        }

        return response;
      }

      // Otherwise use general response
      const generalCategory = this.responseDB.find(c => c.category === 'general');
      const styleResponses = generalCategory.responses[this.settings.responseStyle] || generalCategory.responses.balanced;
      return styleResponses[Math.floor(Math.random() * styleResponses.length)];

    } catch (error) {
      console.error('Error in semantic matching:', error);
      return this.simplePatternMatch(userMessage, moodContext);
    }
  }

  getMoodContextNote(moodContext) {
    if (!moodContext) return '';

    if (moodContext.avgMood >= 4) {
      return " I notice you've been logging positive moods recently - that's wonderful!";
    } else if (moodContext.avgMood <= 2) {
      return " I see your recent mood logs show you've been struggling. Please remember to be gentle with yourself and consider professional support if needed.";
    } else if (moodContext.trend > 0.5) {
      return " Your mood seems to be improving based on recent logs - that's encouraging!";
    } else if (moodContext.trend < -0.5) {
      return " I notice your mood has been declining recently. What kind of support would help right now?";
    }
    return '';
  }

  async analyzeSentiment(text) {
    if (!this.modelLoaded || !this.model || text.length < 10) return;

    try {
      const userEmbedding = await this.model.embed([text]);
      const userTensor = userEmbedding.arraySync()[0];
      
      let emotionScores = {};
      
      for (const category of this.responseDB) {
        const exampleEmbeddings = await this.model.embed(category.examples);
        const exampleTensors = exampleEmbeddings.arraySync();
        
        let maxSimilarity = 0;
        for (const exampleTensor of exampleTensors) {
          const similarity = this.cosineSimilarity(userTensor, exampleTensor);
          if (similarity > maxSimilarity) {
            maxSimilarity = similarity;
          }
        }
        emotionScores[category.category] = maxSimilarity;
      }
      
      this.renderSentiment(emotionScores);
    } catch (error) {
      console.error('Sentiment analysis error:', error);
    }
  }

  renderSentiment(scores) {
    if (!this.sentimentBars) return;

    // Sort by score and take top 3
    const sorted = Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    this.sentimentBars.innerHTML = '';
    
    sorted.forEach(([category, score]) => {
      const categoryData = this.responseDB.find(c => c.category === category);
      if (!categoryData || score < 0.3) return;

      const bar = document.createElement('div');
      bar.className = 'sentiment-bar';
      
      const label = document.createElement('div');
      label.className = 'sentiment-label';
      label.textContent = categoryData.emotion || category;
      
      const progress = document.createElement('div');
      progress.className = 'sentiment-progress';
      
      const fill = document.createElement('div');
      fill.className = 'sentiment-fill';
      fill.style.width = `${Math.min(100, score * 100)}%`;
      fill.style.background = categoryData.color || '#64748b';
      
      const scoreDisplay = document.createElement('div');
      scoreDisplay.className = 'sentiment-score';
      scoreDisplay.textContent = `${Math.round(score * 100)}%`;
      
      progress.appendChild(fill);
      bar.appendChild(label);
      bar.appendChild(progress);
      bar.appendChild(scoreDisplay);
      this.sentimentBars.appendChild(bar);
    });
  }

  cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  simplePatternMatch(userMessage) {
    // Fallback pattern matching when model isn't loaded
    const lower = userMessage.toLowerCase();
    
    for (const category of this.responseDB) {
      for (const example of category.examples) {
        const keywords = example.toLowerCase().split(' ').filter(w => w.length > 3);
        if (keywords.some(kw => lower.includes(kw))) {
          const styleResponses = category.responses[this.settings.responseStyle] || category.responses.balanced;
          return styleResponses[Math.floor(Math.random() * styleResponses.length)];
        }
      }
    }

    // Default
    const generalCategory = this.responseDB.find(c => c.category === 'general');
    const styleResponses = generalCategory.responses[this.settings.responseStyle] || generalCategory.responses.balanced;
    return styleResponses[Math.floor(Math.random() * styleResponses.length)];
  }

  renderMessages() {
    this.messagesContainer.innerHTML = '';
    if (this.messages.length === 0) {
      const welcome = document.createElement('div');
      welcome.className = 'ai-message assistant';
      welcome.innerHTML = `Hi, I'm here to listen. Share what's on your mind. Everything stays private on your device. I use TensorFlow.js to understand and respond empathetically.${this.settings.contextMemory > 0 ? '<span class="ai-context-badge">Context: ON</span>' : ''}`;
      this.messagesContainer.appendChild(welcome);
      return;
    }
    this.messages.forEach((msg, idx) => {
      const div = document.createElement('div');
      div.className = `ai-message ${msg.role}`;
      div.textContent = msg.content;
      
      // Add context indicator to assistant messages if using context
      if (msg.role === 'assistant' && this.settings.contextMemory > 0 && idx > 0) {
        const contextBadge = document.createElement('span');
        contextBadge.className = 'ai-context-badge';
        contextBadge.textContent = 'Context aware';
        contextBadge.style.display = 'block';
        contextBadge.style.marginTop = '4px';
        contextBadge.style.fontSize = '0.7rem';
        div.appendChild(contextBadge);
      }
      
      this.messagesContainer.appendChild(div);
    });
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
  }

  async sendMessage() {
    const text = this.input.value.trim();
    if (!text) return;

    // Add user message
    this.messages.push({ role: 'user', content: text });
    this.input.value = '';
    this.renderMessages();
    this.saveMessages();

    // Generate response using TensorFlow.js semantic matching
    this.sendBtn.disabled = true;
    this.sendBtn.textContent = '...';
    
    const response = await this.findBestResponse(text);
    
    this.messages.push({ role: 'assistant', content: response });
    this.renderMessages();
    this.saveMessages();
    
    this.sendBtn.disabled = false;
    this.sendBtn.textContent = 'Send';
  }

  async generateResponse(userMessage) {
    // Legacy method - now uses findBestResponse
    return await this.findBestResponse(userMessage);
  }

  clearHistory() {
    if (confirm('Clear all chat history? This cannot be undone.')) {
      this.messages = [];
      this.saveMessages();
      this.renderMessages();
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.aiChat = new AIChatSidebar();
  });
} else {
  window.aiChat = new AIChatSidebar();
}
