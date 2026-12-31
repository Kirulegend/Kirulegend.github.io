/**
 * Kiru's Portfolio - Core Application Script
 * Clean Visitor Presentation matching original Canva design
 */

window.portfolioState = {
    data: null,
    activeTab: 'about'
};

const CANVA_CDN_BASE = 'https://kiru.my.canva.site/itiskiruhere/';

// Outline icons for the About connect links.
const outlineIcon = content => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
const REAL_ICONS = {
    instagram: outlineIcon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/>'),
    linkedin: outlineIcon('<rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="4" r="2"/><path d="M11 21V9h4v2a4 4 0 0 1 7 3v7h-4v-7a1.5 1.5 0 0 0-3 0v7z"/>'),
    github: outlineIcon('<path d="M9 22v-4c-4 1-4-2-6-3m12 7v-4a3 3 0 0 0-.8-2.2c3-.4 6.3-1.5 6.3-6.5a5 5 0 0 0-1.4-3.5A5 5 0 0 0 19 2s-1.2-.4-4 1.5a13 13 0 0 0-6 0C6.2 1.6 5 2 5 2a5 5 0 0 0-.1 3.8 5 5 0 0 0-1.4 3.5c0 5 3.3 6.1 6.3 6.5A3 3 0 0 0 9 18"/>'),
    itchio: outlineIcon('<path d="M7 7h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.5 1.5L15 15H9l-1.5 1.5A3 3 0 0 1 2 15v-3a5 5 0 0 1 5-5zM8 9.5v3M6.5 11h3"/><circle cx="16" cy="10.5" r=".6" fill="currentColor" stroke="none"/><circle cx="18" cy="12.5" r=".6" fill="currentColor" stroke="none"/>'),
    artstation: outlineIcon('<path d="m3 17 3 5h13l3-5L14 3H9l8 14H3zM3 17l4-7 4 7"/>'),
    email: outlineIcon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    phone: outlineIcon('<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7l-1.3 1.3a16 16 0 0 0 4.6 4.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2z"/>'),
    link: outlineIcon('<path d="m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>')
};

// Cache-buster timestamp per page load to ensure newly modified images reload immediately
window.__ASSET_CACHE_TIME__ = Date.now();

function resolveAssetUrl(assetPath) {
    if (!assetPath) return '';
    if (assetPath.startsWith('http://') || assetPath.startsWith('https://') || assetPath.startsWith('data:')) {
        return assetPath;
    }
    const cleanPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
    return `${cleanPath}?v=${window.__ASSET_CACHE_TIME__}`;
}

function handleAssetError(imgEl, originalPath) {
    if (!imgEl || !originalPath) return;
    if (originalPath.startsWith('_assets/')) {
        const fallbackUrl = CANVA_CDN_BASE + originalPath;
        if (imgEl.src !== fallbackUrl) {
            imgEl.src = fallbackUrl;
        }
    }
}

function refreshBrandLogo() {
    const ts = Date.now();
    const logoImgs = document.querySelectorAll('.logo-icon, #brand-logo-img');
    logoImgs.forEach(img => {
        img.src = `assets/logo.png?v=${ts}`;
    });
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) {
        favicon.href = `assets/logo.png?v=${ts}`;
    }
}

async function initApp() {
    refreshBrandLogo();
    await loadPortfolioData();
    setupNavigation();
    setupLightbox();
    renderAll();
}

async function loadPortfolioData() {
    let loadedData = null;

    try {
        const res = await fetch('/api/portfolio');
        if (res.ok) {
            loadedData = await res.json();
        }
    } catch (e) {
        // Fallback to static data/portfolio.json
    }

    if (!loadedData) {
        try {
            const res = await fetch('data/portfolio.json', { cache: 'no-store' });
            if (res.ok) {
                loadedData = await res.json();
            }
        } catch (e) {
            console.error('Failed to load portfolio data', e);
        }
    }

    window.portfolioState.data = loadedData;
}

function renderAll() {
    if (!window.portfolioState.data) return;
    const { about, projects, artworks, caseStudies, showcase } = window.portfolioState.data;

    renderAbout(about);
    renderProjects(projects);
    renderArtworks(artworks);
    renderCaseStudies(caseStudies);
    renderShowcase(showcase);
}

/**
 * Render About Me section
 * (Removed @It'sKiruHere under name, added real SVG icons)
 */
function renderAbout(about) {
    if (!about) return;
    const roleEl = document.getElementById('about-role');
    const nameEl = document.getElementById('about-name');
    const bioEl = document.getElementById('about-bio');
    const skillsList = document.getElementById('about-skills-list');
    const socialList = document.getElementById('about-social-list');

    if (roleEl) roleEl.textContent = about.role || 'Unity Gameplay Programmer | C# Developer';
    if (nameEl) nameEl.textContent = about.name || 'Kiranmouli';
    if (bioEl) bioEl.textContent = about.bio || '';
    const achievementsList = document.getElementById('about-achievements-list');
    if (achievementsList && about.achievements) {
        achievementsList.innerHTML = about.achievements.map(achievement => `
            <article class="achievement-card">
                <h3 class="achievement-title">${escapeHtml(achievement.title)}</h3>
                <p class="achievement-project">${escapeHtml(achievement.project)}</p>
                <p>${escapeHtml(achievement.contribution)}</p>
            </article>
        `).join('');
    }
    const experienceList = document.getElementById('about-experience-list');
    const experienceBlock = document.getElementById('about-experience-block');
    if (experienceList && experienceBlock) {
        const experience = about.experience || [];
        experienceBlock.hidden = experience.length === 0;
        experienceList.innerHTML = experience.map(job => `
            <article class="experience-card">
                <div class="experience-heading">
                    <h3>${escapeHtml(job.company)}</h3>
                    <span class="experience-dates">${escapeHtml(job.dates)}</span>
                </div>
                <p class="experience-role">${escapeHtml(job.role)} · ${escapeHtml(job.type)}</p>
                ${job.project && job.projectUrl ? `<a class="experience-project-link" href="${escapeHtml(job.projectUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(job.project)} ↗</a>` : ''}
                ${(job.contributions || []).length ? `<ul class="experience-contributions">${job.contributions.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
            </article>
        `).join('');
    }

    // Skills with Button/Bar Pill styling
    if (skillsList && about.skills) {
        skillsList.innerHTML = about.skills.map(skill => `
            <div class="skill-pill skill-tag">
                <span>${escapeHtml(skill.name)}</span>
            </div>
        `).join('');
    }

    // Social links with consistent outline icons
    if (socialList && about.socialLinks) {
        socialList.innerHTML = about.socialLinks.map(link => {
            const iconKey = (link.icon || link.name || '').toLowerCase().replace(/[^a-z]/g, '');
            let svgIcon = REAL_ICONS[iconKey];

            if (!svgIcon) {
                if (iconKey.includes('insta')) svgIcon = REAL_ICONS.instagram;
                else if (iconKey.includes('linkedin')) svgIcon = REAL_ICONS.linkedin;
                else if (iconKey.includes('itch')) svgIcon = REAL_ICONS.itchio;
                else if (iconKey.includes('git')) svgIcon = REAL_ICONS.github;
                else if (iconKey.includes('art')) svgIcon = REAL_ICONS.artstation;
                else if (iconKey.includes('mail') || iconKey.includes('email')) svgIcon = REAL_ICONS.email;
                else if (iconKey.includes('phone') || iconKey.includes('tel')) svgIcon = REAL_ICONS.phone;
            }

            return `
                <a href="${escapeHtml(link.url)}" ${link.download ? 'download="Kiran_Mouli_Resume.pdf"' : 'target="_blank"'} rel="noopener noreferrer" class="social-link-item social-pill">
                    <span class="social-icon-box" aria-hidden="true">${svgIcon || REAL_ICONS.link}</span>
                    <span class="social-name">${escapeHtml(link.name)}</span>
                </a>
            `;
        }).join('');
    }
}

/**
 * Render Projects
 * (No category filter bar; clicking card/thumb opens project link directly)
 */
function renderProjects(projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid || !projects) return;

    grid.innerHTML = projects.map(p => {
        const resolvedImg = resolveAssetUrl(p.image);
        const link = p.link || '#';
        const target = p.link ? '_blank' : '_self';

        return `
            <article class="project-card">
                <a href="${escapeHtml(link)}" target="${target}" rel="noopener noreferrer" class="project-thumb-wrapper" title="Open ${escapeHtml(p.title)}">
                    <img src="${resolvedImg}" alt="${escapeHtml(p.title)}" class="project-thumb" loading="lazy" onerror="handleAssetError(this, '${p.image}')">
                </a>
                <div class="project-body">
                    <h3 class="project-title">
                        <a href="${escapeHtml(link)}" target="${target}" rel="noopener noreferrer" class="project-title-link">
                            ${escapeHtml(p.title)}
                        </a>
                    </h3>
                    <div class="project-tags">
                        ${(p.tags || []).map(t => `<span class="project-tag">${escapeHtml(t)}</span>`).join('')}
                    </div>
                    <p class="project-desc">${escapeHtml(p.description || '')}</p>
                    <div class="project-footer">
                        ${p.link ? `
                            <a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
                                <span>View Project</span>
                                <span>→</span>
                            </a>
                        ` : `<span></span>`}
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

/**
 * Render 3D Art Gallery
 * (No categories, clean gallery, click opens high-res Lightbox)
 */
function renderArtworks(artworks) {
    const grid = document.getElementById('art-grid');
    if (!grid || !artworks) return;

    grid.innerHTML = artworks.map(a => {
        const resolvedImg = resolveAssetUrl(a.image);
        return `
            <div class="art-card" onclick="openMediaLightbox('${a.image}', '${escapeHtml(a.title || '3D Artwork')}')" title="Click to view full size">
                <img src="${resolvedImg}" alt="${escapeHtml(a.title)}" class="art-img" loading="lazy" onerror="handleAssetError(this, '${a.image}')">
            </div>
        `;
    }).join('');
}

/**
 * Render Projects Overview
 * (Clicking banner image opens project link directly)
 */
function renderCaseStudies(caseStudies) {
    const container = document.getElementById('overview-container');
    if (!container || !caseStudies) return;

    container.innerHTML = caseStudies.map(c => {
        const resolvedImg = resolveAssetUrl(c.image);
        const hasLink = Boolean(c.link);

        return `
            <article class="case-study-card">
                <div class="case-study-header-banner">
                    <div class="case-study-banner-img-box ${hasLink ? 'has-link' : ''}" 
                         ${hasLink ? `onclick="window.open('${escapeHtml(c.link)}', '_blank')"` : ''} 
                         title="${hasLink ? 'Click to visit project' : ''}">
                        <img src="${resolvedImg}" alt="${escapeHtml(c.title)}" class="case-study-banner-img" loading="lazy" onerror="handleAssetError(this, '${c.image}')">
                    </div>
                    <div class="case-study-banner-info">
                        <h3 class="case-study-title">
                            ${hasLink ? `<a href="${escapeHtml(c.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.title)}</a>` : escapeHtml(c.title)}
                        </h3>
                        <p class="case-study-overview">${escapeHtml(c.overview || '')}</p>
                        <div class="case-meta-grid">
                            <div class="meta-item">
                                <span class="meta-label">Role</span>
                                <span class="meta-val">${escapeHtml(c.role || 'Programmer')}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Engine</span>
                                <span class="meta-val">${escapeHtml(c.engine || 'Unity')}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Team Size</span>
                                <span class="meta-val">${escapeHtml(c.teamSize || '1')}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Tools</span>
                                <span class="meta-val">${escapeHtml(c.tools || 'Blender, Canva')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="case-study-body">
                    <div class="case-sections-list">
                        ${(c.sections || []).map(s => `
                            <div class="case-section-box">
                                <h4 class="case-section-title">${escapeHtml(s.title)}</h4>
                                <p class="case-section-desc">${escapeHtml(s.content)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

/**
 * Render Project Showcase
 * (Same as Art: all videos play directly in loop, clicking any opens in large view)
 */
function renderShowcase(showcase) {
    const grid = document.getElementById('showcase-grid');
    if (!grid || !showcase) return;

    grid.innerHTML = showcase.map(s => {
        const resolvedPoster = resolveAssetUrl(s.poster);
        const resolvedVideo = resolveAssetUrl(s.videoUrl);

        return `
            <div class="showcase-live-card" onclick="openVideoLightbox('${resolvedVideo}', '${resolvedPoster}')" title="Click to view larger">
                <video src="${resolvedVideo}" 
                       poster="${resolvedPoster}" 
                       autoplay 
                       loop 
                       muted 
                       playsinline 
                       class="showcase-live-video" 
                       preload="metadata">
                </video>
            </div>
        `;
    }).join('');
}

function setupNavigation() {
    const tabs = document.querySelectorAll('.nav-tab');
    const panes = document.querySelectorAll('.tab-pane');
    const mobileMenu = document.getElementById('mobile-menu-toggle');
    const header = document.querySelector('.site-header');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            switchTab(tabId);
            if (header) header.classList.remove('menu-open');
        });
    });

    if (mobileMenu && header) {
        mobileMenu.addEventListener('click', () => {
            header.classList.toggle('menu-open');
        });
    }

    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash) switchTab(hash);
    });

    if (window.location.hash) {
        const initialHash = window.location.hash.replace('#', '');
        switchTab(initialHash);
    }
}

function switchTab(tabId) {
    const tabs = document.querySelectorAll('.nav-tab');
    const panes = document.querySelectorAll('.tab-pane');
    let valid = false;

    tabs.forEach(tab => {
        if (tab.getAttribute('data-tab') === tabId) {
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            valid = true;
        } else {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        }
    });

    panes.forEach(pane => {
        if (pane.id === `tab-${tabId}`) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });

    if (valid) {
        window.portfolioState.activeTab = tabId;
        history.replaceState(null, null, `#${tabId}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function setupLightbox() {
    const backdrop = document.getElementById('modal-lightbox');
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
            closeModal('modal-lightbox');
        }
    });
}

function openMediaLightbox(imgUrl, caption = '') {
    const container = document.getElementById('lightbox-container');
    const capEl = document.getElementById('lightbox-caption');
    if (!container) return;

    const resolved = resolveAssetUrl(imgUrl);
    container.innerHTML = `
        <img src="${resolved}" alt="3D Artwork" style="max-width:90vw; max-height:82vh; object-fit:contain;" onerror="handleAssetError(this, '${imgUrl}')">
    `;
    if (capEl) capEl.textContent = caption || '';
    openModal('modal-lightbox');
}

function openVideoLightbox(videoUrl, posterUrl) {
    const container = document.getElementById('lightbox-container');
    const capEl = document.getElementById('lightbox-caption');
    if (!container) return;

    const resolvedVid = resolveAssetUrl(videoUrl);
    const resolvedPoster = resolveAssetUrl(posterUrl);

    container.innerHTML = `
        <video controls autoplay loop playsinline poster="${resolvedPoster}" style="max-width:90vw; max-height:82vh; border-radius:8px; background:#000;">
            <source src="${resolvedVid}" type="video/mp4">
            <source src="${CANVA_CDN_BASE + videoUrl}" type="video/mp4">
            Your browser does not support HTML5 video.
        </video>
    `;
    if (capEl) capEl.textContent = '';
    openModal('modal-lightbox');
}

function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('open');
}

function closeModal(id) {
    const m = document.getElementById(id);
    if (m) {
        m.classList.remove('open');
        const v = m.querySelector('video');
        if (v) { v.pause(); v.src = ''; }
    }
}

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', initApp);
