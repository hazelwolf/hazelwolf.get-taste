(() => {
  const state = {
    themes: [],
    models: [],
    ollamaOnline: false,
    activeTheme: localStorage.getItem('hw_theme') || 'alpine-alpenglow',
    activeModel: '',
    sessionId: '',
    filter: 'all',
    search: '',
    gallery: [],
    pinnedIds: [],
    currentPreviewItem: null,
    currentPreviewCode: '',
    mobilePreview: false,
    busy: false,
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function showToast(msg, ms = 2800) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), ms);
  }

  // Safe markdown subset renderer (always escapes raw HTML first).
  function renderMarkdown(raw) {
    const text = String(raw ?? '');
    const segments = [];
    const codeFence = /```([\w-]*)\n([\s\S]*?)```/g;
    let last = 0;
    let m = codeFence.exec(text);
    while (m !== null) {
      if (m.index > last) segments.push({ type: 'md', text: text.slice(last, m.index) });
      segments.push({ type: 'code', lang: m[1] || '', text: m[2] });
      last = codeFence.lastIndex;
      m = codeFence.exec(text);
    }
    if (last < text.length) segments.push({ type: 'md', text: text.slice(last) });

    return segments
      .map((seg) => {
        if (seg.type === 'code') {
          return `<pre><code>${escapeHtml(seg.text)}</code></pre>`;
        }
        const blocks = seg.text.trim().split(/\n{2,}/);
        return blocks
          .map((block) => {
            const lines = block.split('\n');
            if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
              const items = lines.map((l) => `<li>${inlineMd(l.replace(/^\s*[-*]\s+/, ''))}</li>`).join('');
              return `<ul>${items}</ul>`;
            }
            if (lines.length === 1 && /^#{1,3}\s+/.test(lines[0])) {
              const clean = lines[0].replace(/^#{1,3}\s+/, '');
              return `<h3>${inlineMd(clean)}</h3>`;
            }
            return `<p>${lines.map(inlineMd).join('<br>')}</p>`;
          })
          .join('');
      })
      .join('');
  }

  function inlineMd(line) {
    let s = escapeHtml(line);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return s;
  }

  function applyTheme(slug) {
    state.activeTheme = slug;
    document.documentElement.setAttribute('data-theme', slug);
    localStorage.setItem('hw_theme', slug);
    const sel = $('themeSelect');
    if (sel.value !== slug) sel.value = slug;
  }

  function populateThemeSelects() {
    const opts = state.themes
      .map((t) => `<option value="${escapeHtml(t.slug)}">${escapeHtml(t.name)} (${escapeHtml(t.mode)})</option>`)
      .join('');
    $('themeSelect').innerHTML = opts;
    const withBlank = `<option value="">None</option>${opts}`;
    $('webTheme').innerHTML = withBlank;
    $('upTheme').innerHTML = withBlank;
    $('editTheme').innerHTML = withBlank;

    const valid = state.themes.some((t) => t.slug === state.activeTheme);
    applyTheme(valid ? state.activeTheme : state.themes[0]?.slug || 'alpine-alpenglow');
    $('webTheme').value = state.activeTheme;
    $('upTheme').value = state.activeTheme;
  }

  function getSelectedModelMeta() {
    return state.models.find((m) => m.name === state.activeModel) || null;
  }

  function renderModelStatus() {
    const dot = $('ollamaDot');
    const caps = $('modelCaps');
    const banner = $('offlineBanner');
    dot.classList.toggle('online', state.ollamaOnline);
    dot.classList.toggle('offline', !state.ollamaOnline);

    if (!state.ollamaOnline) {
      caps.innerHTML = '';
      banner.textContent = 'Ollama is offline. Start Ollama (http://localhost:11434) and reload to chat.';
      banner.classList.remove('hidden');
      $('chatSub').textContent = 'Ollama disconnected';
      updatePinnedBar();
      return;
    }

    banner.classList.add('hidden');
    const meta = getSelectedModelMeta();
    if (meta) {
      const badges = [];
      if (meta.capabilities.includes('vision')) badges.push('<span class="cap-badge vision">Vision</span>');
      if (meta.capabilities.includes('tools')) badges.push('<span class="cap-badge">Tools</span>');
      caps.innerHTML = badges.join('');
      $('chatSub').textContent = `ADK ollama_chat/${meta.name} · ${meta.size_gb} GB`;
    }
    updatePinnedBar();
  }

  async function loadInitialData() {
    try {
      const [themesRes, modelsRes] = await Promise.all([
        fetch('/api/themes').then((r) => r.json()),
        fetch('/api/models').then((r) => r.json()),
      ]);
      state.themes = themesRes.themes || [];
      populateThemeSelects();

      state.ollamaOnline = Boolean(modelsRes.online);
      state.models = modelsRes.models || [];
      const modelSel = $('modelSelect');
      if (state.models.length > 0) {
        modelSel.innerHTML = state.models
          .map((m) => `<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)} (${m.size_gb} GB)</option>`)
          .join('');
        state.activeModel = modelsRes.default_model || state.models[0].name;
        modelSel.value = state.activeModel;
      } else {
        modelSel.innerHTML = '<option value="">No models</option>';
      }
      renderModelStatus();
      await loadGallery();
    } catch (err) {
      showToast(`Failed to load studio data: ${err.message}`, 4500);
    }
  }

  async function loadGallery() {
    const res = await fetch('/api/gallery').then((r) => r.json());
    state.gallery = res.items || [];
    $('galleryCountBadge').textContent = `${state.gallery.length} saved`;
    renderGallery();
    updatePinnedBar();
  }

  function allGalleryCards() {
    const themeCards = state.themes.map((t) => ({
      id: t.id,
      kind: 'theme',
      title: t.name,
      notes: t.mood,
      theme_slug: t.slug,
      url: '',
      tags: [t.mode, t.pair_name ? `pair: ${t.pair_name}` : ''].filter(Boolean),
      palette: [],
      image_url: t.dashboard_url,
      color_flow_url: t.color_flow_url,
      has_image: true,
      has_prototype: false,
      builtin: true,
    }));
    return [...state.gallery, ...themeCards];
  }

  function findCardById(id) {
    return allGalleryCards().find((c) => c.id === id) || null;
  }

  function renderGallery() {
    const grid = $('galleryGrid');
    const q = state.search.trim().toLowerCase();
    const cards = allGalleryCards().filter((item) => {
      if (state.filter !== 'all' && item.kind !== state.filter) return false;
      if (q) {
        const hay = [item.title, item.notes, item.url, item.theme_slug, ...(item.tags || [])].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!cards.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="font-weight:500;color:var(--text);margin-bottom:6px">No matching items</p>
          <p>Save a website URL, upload a design image, or ask Qwen to generate a prototype.</p>
        </div>`;
      return;
    }

    grid.innerHTML = cards
      .map((item) => {
        const pinned = state.pinnedIds.includes(item.id);
        const kindLabel = item.kind === 'theme' ? 'Theme' : item.kind;
        let thumbHtml = '';
        if (item.has_image && item.image_url) {
          thumbHtml = `<img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(item.title)}" loading="lazy">`;
        } else if (item.palette && item.palette.length) {
          const swatches = item.palette
            .slice(0, 6)
            .map((c) => `<span class="swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
            .join('');
          thumbHtml = `<div class="thumb-placeholder"><div class="palette-strip">${swatches}</div><span>Design Reference</span></div>`;
        } else {
          thumbHtml = `<div class="thumb-placeholder"><span>${escapeHtml(kindLabel.toUpperCase())}</span></div>`;
        }

        const tagsHtml = (item.tags || [])
          .slice(0, 4)
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join('');

        const ownerActions = item.builtin
          ? ''
          : `
            <button class="btn btn-sm" type="button" data-action="edit" data-id="${escapeHtml(item.id)}">Edit</button>
            <button class="btn btn-sm btn-danger" type="button" data-action="delete" data-id="${escapeHtml(item.id)}">Delete</button>
          `;

        return `
          <article class="gallery-card ${pinned ? 'pinned' : ''}">
            <div class="card-thumb" data-action="preview" data-id="${escapeHtml(item.id)}">
              ${thumbHtml}
              <span class="kind-badge">${escapeHtml(kindLabel)}</span>
            </div>
            <div class="card-body">
              <div class="card-head">
                <div class="card-title">${escapeHtml(item.title)}</div>
                ${item.theme_slug ? `<span class="theme-chip">${escapeHtml(item.theme_slug)}</span>` : ''}
              </div>
              <div class="card-notes">${escapeHtml(item.notes || item.url || '')}</div>
              ${tagsHtml ? `<div class="tag-row">${tagsHtml}</div>` : ''}
              <div class="card-actions">
                <button class="btn btn-sm btn-primary" type="button" data-action="preview" data-id="${escapeHtml(item.id)}">Preview</button>
                <button class="btn btn-sm" type="button" data-action="pin" data-id="${escapeHtml(item.id)}">${pinned ? 'Pinned ✓' : 'Work On Top'}</button>
                ${ownerActions}
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  function togglePin(id) {
    const idx = state.pinnedIds.indexOf(id);
    if (idx >= 0) {
      state.pinnedIds.splice(idx, 1);
    } else {
      if (state.pinnedIds.length >= 5) {
        showToast('You can pin up to 5 references at once.');
        return;
      }
      state.pinnedIds.push(id);
    }
    renderGallery();
    updatePinnedBar();
  }

  function updatePinnedBar() {
    const bar = $('pinnedBar');
    const chips = $('pinnedChips');
    const hint = $('visionHint');
    if (!state.pinnedIds.length) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    chips.innerHTML = state.pinnedIds
      .map((id) => {
        const card = findCardById(id);
        const label = card ? card.title : id;
        return `<span class="pinned-chip">${escapeHtml(label)} <button type="button" data-unpin="${escapeHtml(id)}" aria-label="Remove pin">×</button></span>`;
      })
      .join('');

    const meta = getSelectedModelMeta();
    const hasVision = Boolean(meta && meta.capabilities.includes('vision'));
    if (!meta) {
      hint.textContent = '';
      hint.className = 'vision-hint';
    } else if (hasVision) {
      hint.textContent = `${meta.name} supports vision — reference screenshots will be attached.`;
      hint.className = 'vision-hint';
    } else {
      hint.textContent = `${meta.name} is text-only — metadata & prototype HTML will be sent without images.`;
      hint.className = 'vision-hint warn';
    }
  }

  // Preview Modal
  async function openPreview(id) {
    const item = findCardById(id);
    if (!item) return;
    state.currentPreviewItem = item;
    state.currentPreviewCode = '';
    state.mobilePreview = false;

    $('previewTitle').textContent = item.title;
    $('previewMeta').textContent = `${item.kind.toUpperCase()}${item.theme_slug ? ' · ' + item.theme_slug : ''}`;
    $('previewPinBtn').textContent = state.pinnedIds.includes(item.id) ? 'Pinned ✓' : 'Work On Top';

    const toolbar = $('previewToolbar');
    const stage = $('previewStage');
    const codeEl = $('previewCode');
    const details = $('previewDetails');

    stage.classList.remove('hidden');
    codeEl.classList.add('hidden');
    $('viewLiveBtn').classList.add('active');
    $('viewCodeBtn').classList.remove('active');
    $('toggleMobileBtn').textContent = 'Desktop';

    if (item.has_prototype && item.preview_url) {
      toolbar.classList.remove('hidden');
      stage.innerHTML = `<iframe class="preview-iframe" sandbox="allow-scripts" src="${escapeHtml(item.preview_url)}" title="${escapeHtml(item.title)}"></iframe>`;
      fetch(`/api/prototypes/${encodeURIComponent(item.id)}/source`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && data.html_code) {
            state.currentPreviewCode = data.html_code;
            codeEl.textContent = data.html_code;
          }
        })
        .catch(() => {});
    } else {
      toolbar.classList.add('hidden');
      if (item.has_image && item.image_url) {
        const extraImg = item.color_flow_url
          ? `<div style="display:flex;flex-direction:column;gap:12px;width:100%;padding:12px"><img class="preview-image" src="${escapeHtml(item.image_url)}" alt="${escapeHtml(item.title)}"><img class="preview-image" src="${escapeHtml(item.color_flow_url)}" alt="${escapeHtml(item.title)} Color Flow"></div>`
          : `<img class="preview-image" src="${escapeHtml(item.image_url)}" alt="${escapeHtml(item.title)}">`;
        stage.innerHTML = extraImg;
      } else {
        const swatches = (item.palette || [])
          .map(
            (c) =>
              `<div style="display:flex;align-items:center;gap:6px"><span class="swatch" style="background:${escapeHtml(c)}"></span><span style="font-family:'Space Mono',monospace;font-size:11px">${escapeHtml(c)}</span></div>`,
          )
          .join('');
        stage.innerHTML = `<div class="thumb-placeholder" style="min-height:240px">${swatches || 'No image captured'}</div>`;
      }
    }

    const parts = [];
    if (item.notes) parts.push(`<p style="margin-bottom:6px">${escapeHtml(item.notes)}</p>`);
    if (item.url)
      parts.push(
        `<p>URL: <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">${escapeHtml(item.url)}</a></p>`,
      );
    if (item.based_on_id) parts.push(`<p>Based on: <code>${escapeHtml(item.based_on_id)}</code></p>`);
    if (item.palette && item.palette.length) {
      parts.push(
        `<div class="palette-strip" style="justify-content:flex-start;margin-top:6px">${item.palette.map((c) => `<span class="swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`).join('')}</div>`,
      );
    }
    details.innerHTML = parts.join('');
    $('previewModal').classList.remove('hidden');
  }

  function openEdit(id) {
    const item = state.gallery.find((x) => x.id === id);
    if (!item) return;
    $('editId').value = item.id;
    $('editTitle').value = item.title || '';
    $('editNotes').value = item.notes || '';
    $('editTags').value = (item.tags || []).join(', ');
    $('editTheme').value = item.theme_slug || '';
    $('editModal').classList.remove('hidden');
  }

  async function deleteGalleryItem(id) {
    if (!confirm('Delete this saved reference from the gallery?')) return;
    const res = await fetch(`/api/gallery/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!res.ok) {
      showToast('Failed to delete item.');
      return;
    }
    state.pinnedIds = state.pinnedIds.filter((pid) => pid !== id);
    showToast('Deleted from gallery.');
    await loadGallery();
  }

  // Chat UI
  function appendMessage(role, contentHtml, extras = {}) {
    const wrap = $('chatMessages');
    const div = document.createElement('div');
    div.className = `msg ${role}`;

    let detailsHtml = '';
    if (extras.toolEvents && extras.toolEvents.length) {
      const items = extras.toolEvents
        .map((ev) => {
          const payload = ev.type === 'call' ? ev.args : ev.result;
          const short = JSON.stringify(payload ?? {});
          const trimmed = short.length > 260 ? short.slice(0, 260) + '…' : short;
          return `<div class="tool-item"><strong>${ev.type.toUpperCase()} ${escapeHtml(ev.name)}</strong>\n${escapeHtml(trimmed)}</div>`;
        })
        .join('');
      detailsHtml += `<details class="msg-details"><summary>Tools used (${extras.toolEvents.filter((e) => e.type === 'call').length})</summary><div class="tool-list">${items}</div></details>`;
    }

    if (extras.thinking) {
      detailsHtml += `<details class="msg-details"><summary>Reasoning</summary><div class="thinking-body">${escapeHtml(extras.thinking)}</div></details>`;
    }

    let createdHtml = '';
    if (extras.createdItems && extras.createdItems.length) {
      const btns = extras.createdItems
        .map(
          (it) =>
            `<button class="btn btn-sm btn-primary" type="button" data-open-preview="${escapeHtml(it.id)}">Open "${escapeHtml(it.title)}"</button>`,
        )
        .join('');
      createdHtml = `<div class="created-actions">${btns}</div>`;
    }

    const metaLine = extras.meta ? `<div class="msg-meta">${escapeHtml(extras.meta)}</div>` : '';
    div.innerHTML = `<div class="msg-bubble">${contentHtml}</div>${createdHtml}${detailsHtml}${metaLine}`;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
    return div;
  }

  async function sendChat(text) {
    const message = text.trim();
    if (!message || state.busy) return;
    if (!state.ollamaOnline) {
      showToast('Ollama is offline. Start Ollama first.');
      return;
    }

    state.busy = true;
    $('sendBtn').disabled = true;
    $('chatInput').value = '';
    $('chatInput').style.height = 'auto';

    appendMessage('user', `<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`);
    const pendingEl = appendMessage('assistant', '<p style="color:var(--text-dim)">Thinking with ADK + Ollama…</p>');

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: state.sessionId || null,
          message,
          model: state.activeModel,
          theme_slug: state.activeTheme,
          reference_ids: state.pinnedIds,
        }),
      });
      const data = await resp.json();
      pendingEl.remove();

      if (!resp.ok) {
        appendMessage('assistant', `<p style="color:var(--danger)">${escapeHtml(data.detail || 'Request failed')}</p>`);
      } else {
        state.sessionId = data.session_id || state.sessionId;
        const metaBits = [data.model];
        if (data.vision_used) metaBits.push('vision attached');
        appendMessage('assistant', renderMarkdown(data.reply), {
          toolEvents: data.tool_events,
          thinking: data.thinking,
          createdItems: data.created_items,
          meta: metaBits.join(' · '),
        });
        if (data.gallery_updated) {
          await loadGallery();
          if (data.created_items && data.created_items.length) {
            showToast(`Saved ${data.created_items.length} item(s) to gallery.`);
          }
        }
      }
    } catch (err) {
      pendingEl.remove();
      appendMessage('assistant', `<p style="color:var(--danger)">Network error: ${escapeHtml(err.message)}</p>`);
    } finally {
      state.busy = false;
      $('sendBtn').disabled = false;
      $('chatInput').focus();
    }
  }

  // Event Wiring
  $('themeSelect').addEventListener('change', (e) => applyTheme(e.target.value));
  $('modelSelect').addEventListener('change', (e) => {
    state.activeModel = e.target.value;
    renderModelStatus();
  });

  $('filterPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    for (const b of document.querySelectorAll('#filterPills .pill-btn')) {
      b.classList.toggle('active', b === btn);
    }
    renderGallery();
  });

  $('searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderGallery();
  });

  $('galleryGrid').addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const { action, id } = el.dataset;
    if (action === 'preview') openPreview(id);
    if (action === 'pin') togglePin(id);
    if (action === 'edit') openEdit(id);
    if (action === 'delete') deleteGalleryItem(id);
  });

  $('pinnedChips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-unpin]');
    if (!btn) return;
    togglePin(btn.dataset.unpin);
  });

  $('chatMessages').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-preview]');
    if (btn) openPreview(btn.dataset.openPreview);
  });

  document.querySelectorAll('.prompt-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $('chatInput').value = chip.dataset.prompt;
      $('chatInput').focus();
    });
  });

  $('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    sendChat($('chatInput').value);
  });

  $('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChat($('chatInput').value);
    }
  });

  $('chatInput').addEventListener('input', (e) => {
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 130) + 'px';
  });

  $('newChatBtn').addEventListener('click', async () => {
    const res = await fetch('/api/sessions/reset', { method: 'POST' }).then((r) => r.json());
    state.sessionId = res.session_id || '';
    $('chatMessages').innerHTML = `
      <div class="msg assistant">
        <div class="msg-bubble"><p>Started a new session. Ready for your next prototype or reference.</p></div>
      </div>`;
    showToast('New chat session started.');
  });

  // Save Reference Modal
  $('openSaveBtn').addEventListener('click', () => {
    $('webTheme').value = state.activeTheme;
    $('upTheme').value = state.activeTheme;
    $('saveModal').classList.remove('hidden');
  });

  document.querySelectorAll('[data-savetab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.savetab;
      for (const b of document.querySelectorAll('[data-savetab]')) {
        b.classList.toggle('active', b === btn);
      }
      $('websiteForm').classList.toggle('hidden', tab !== 'website');
      $('uploadForm').classList.toggle('hidden', tab !== 'upload');
    });
  });

  $('websiteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('webSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Capturing…';
    try {
      const resp = await fetch('/api/gallery/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: $('webUrl').value.trim(),
          title: $('webTitle').value.trim(),
          notes: $('webNotes').value.trim(),
          tags: $('webTags').value.trim(),
          theme_slug: $('webTheme').value,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.detail || 'Save failed');
      $('websiteForm').reset();
      $('saveModal').classList.add('hidden');
      showToast(`Saved "${data.item.title}" to gallery.`);
      await loadGallery();
    } catch (err) {
      showToast(err.message, 4500);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Capture & Save';
    }
  });

  // Drag & drop upload
  const dropZone = $('dropZone');
  const uploadFile = $('uploadFile');
  dropZone.addEventListener('click', () => uploadFile.click());
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile.files = e.dataTransfer.files;
      $('dropLabel').textContent = e.dataTransfer.files[0].name;
    }
  });
  uploadFile.addEventListener('change', () => {
    if (uploadFile.files && uploadFile.files[0]) {
      $('dropLabel').textContent = uploadFile.files[0].name;
    }
  });

  $('uploadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const file = uploadFile.files && uploadFile.files[0];
    if (!file) {
      showToast('Please select an image file first.');
      return;
    }
    const btn = $('upSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Uploading…';
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('title', $('upTitle').value.trim());
      fd.append('source_url', $('upSource').value.trim());
      fd.append('notes', $('upNotes').value.trim());
      fd.append('tags', $('upTags').value.trim());
      fd.append('theme_slug', $('upTheme').value);

      const resp = await fetch('/api/gallery/upload', { method: 'POST', body: fd });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.detail || 'Upload failed');
      $('uploadForm').reset();
      $('dropLabel').textContent = 'Drop a PNG, JPG, WebP, GIF, or SVG here, or click to choose.';
      $('saveModal').classList.add('hidden');
      showToast(`Uploaded "${data.item.title}" to gallery.`);
      await loadGallery();
    } catch (err) {
      showToast(err.message, 4500);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Upload & Save';
    }
  });

  // Edit Form
  $('editForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = $('editId').value;
    const resp = await fetch(`/api/gallery/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: $('editTitle').value.trim(),
        notes: $('editNotes').value.trim(),
        tags: $('editTags').value.trim(),
        theme_slug: $('editTheme').value,
      }),
    });
    if (!resp.ok) {
      showToast('Failed to update item.');
      return;
    }
    $('editModal').classList.add('hidden');
    showToast('Updated gallery item.');
    await loadGallery();
  });

  // Preview modal controls
  $('previewPinBtn').addEventListener('click', () => {
    if (!state.currentPreviewItem) return;
    togglePin(state.currentPreviewItem.id);
    $('previewPinBtn').textContent = state.pinnedIds.includes(state.currentPreviewItem.id) ? 'Pinned ✓' : 'Work On Top';
  });

  $('viewLiveBtn').addEventListener('click', () => {
    $('viewLiveBtn').classList.add('active');
    $('viewCodeBtn').classList.remove('active');
    $('previewStage').classList.remove('hidden');
    $('previewCode').classList.add('hidden');
  });

  $('viewCodeBtn').addEventListener('click', () => {
    $('viewCodeBtn').classList.add('active');
    $('viewLiveBtn').classList.remove('active');
    $('previewStage').classList.add('hidden');
    $('previewCode').classList.remove('hidden');
  });

  $('toggleMobileBtn').addEventListener('click', () => {
    state.mobilePreview = !state.mobilePreview;
    $('toggleMobileBtn').textContent = state.mobilePreview ? 'Mobile (390px)' : 'Desktop';
    const iframe = $('previewStage').querySelector('iframe');
    if (iframe) iframe.classList.toggle('mobile', state.mobilePreview);
  });

  $('copyCodeBtn').addEventListener('click', async () => {
    if (!state.currentPreviewCode) return;
    await navigator.clipboard.writeText(state.currentPreviewCode);
    showToast('Copied prototype HTML.');
  });

  $('downloadCodeBtn').addEventListener('click', () => {
    if (!state.currentPreviewCode || !state.currentPreviewItem) return;
    const blob = new Blob([state.currentPreviewCode], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${state.currentPreviewItem.id}.html`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Modal close triggers
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => $(btn.dataset.close).classList.add('hidden'));
  });
  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.classList.add('hidden');
    });
  });

  loadInitialData();
})();
