import React, { useState, useEffect, useCallback } from 'react';
import layout from './data/layout.json';
import allPages from './data/pages/all_pages.json';
import VerificationPage from './components/VerificationPage';

// Normalize path to match allPages keys
function resolvePagePath(path) {
  if (!path || path === '/' || path === '') return '/en/';
  
  // Clean query strings or hashes
  const cleanPath = path.split('?')[0].split('#')[0];
  
  if (allPages[cleanPath]) return cleanPath;
  if (allPages[cleanPath + '/']) return cleanPath + '/';
  if (cleanPath.endsWith('/') && allPages[cleanPath.slice(0, -1)]) return cleanPath.slice(0, -1);
  
  // Try /en + path if needed
  if (!cleanPath.startsWith('/en')) {
    const withEn = `/en${cleanPath.startsWith('/') ? '' : '/'}${cleanPath}`;
    if (allPages[withEn]) return withEn;
    if (allPages[withEn + '/']) return withEn + '/';
  }
  
  return '/en/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    return resolvePagePath(window.location.pathname);
  });

  const pageData = allPages[currentPath] || allPages['/en/'];

  // Handle browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(resolvePagePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title, attributes, and dispatch domupdated on route change
  useEffect(() => {
    if (pageData?.title) {
      document.title = pageData.title.includes('NMDC') ? pageData.title : `${pageData.title} | NMDC Group`;
    }

    // Determine page and section attributes from pageData
    const dataPage = pageData?.dataPage || (currentPath === '/en/' ? 'home' : '');
    if (dataPage) {
      document.body.setAttribute('data-page', dataPage);
    } else {
      document.body.removeAttribute('data-page');
    }

    const dataSection = pageData?.dataSection || (currentPath.includes('/investor-relations') ? 'investor-relations' : '');
    if (dataSection) {
      document.body.setAttribute('data-section', dataSection);
    } else {
      document.body.removeAttribute('data-section');
    }

    // Scroll to top
    window.scrollTo(0, 0);

    // Close navigation drawer
    const drawer = document.getElementById('navigation-drawer');
    if (drawer) {
      drawer.setAttribute('data-state', 'closed');
    }
    document.documentElement.classList.remove('no-scroll');
    document.body.classList.remove('no-scroll');

    // Notify scripts
    setTimeout(() => {
      document.body.dispatchEvent(new Event('domupdated'));
    }, 60);
  }, [currentPath, pageData]);

  // Load index.js once
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/assets/js/index.js';
    script.type = 'module';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // Global click delegator for React SPA navigation, drawer toggle, tabs, and dropdowns
  const handleContainerClick = useCallback((e) => {
    // 1. Navigation drawer toggle button
    const drawerToggle = e.target.closest('[aria-controls="navigation-drawer"]');
    if (drawerToggle) {
      e.preventDefault();
      const targetState = drawerToggle.getAttribute('data-set');
      const drawer = document.getElementById('navigation-drawer');
      if (drawer) {
        const nextState = targetState || (drawer.getAttribute('data-state') === 'opened' ? 'closed' : 'opened');
        drawer.setAttribute('data-state', nextState);
        if (nextState === 'opened') {
          document.documentElement.classList.add('no-scroll');
          document.body.classList.add('no-scroll');
        } else {
          document.documentElement.classList.remove('no-scroll');
          document.body.classList.remove('no-scroll');
        }
      }
      return;
    }

    // 2. Search box toggle
    const searchToggle = e.target.closest('[data-search-box-toggle]');
    if (searchToggle) {
      e.preventDefault();
      const searchBox = document.querySelector('.search-box');
      if (searchBox) {
        searchBox.classList.toggle('active');
        const input = searchBox.querySelector('input');
        if (input && searchBox.classList.contains('active')) input.focus();
      }
      return;
    }

    // 3. Dropdown toggles inside navigation drawer sitemap
    const dropdownToggle = e.target.closest('.dropdown-toggle');
    if (dropdownToggle) {
      e.preventDefault();
      const parentLi = dropdownToggle.closest('li[data-dropdown]');
      if (parentLi) {
        const currentState = parentLi.getAttribute('data-dropdown');
        parentLi.setAttribute('data-dropdown', currentState === 'opened' ? 'closed' : 'opened');
      }
      return;
    }

    // 4. Tab switching (e.g. Business Units: Dredging & Marine, Energy, Infra, LTS, Engineering)
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      const tabName = tabBtn.getAttribute('data-tab');
      const tabContainer = tabBtn.closest('[data-tabs]') || tabBtn.closest('.hero-section') || tabBtn.closest('.content-section') || document;
      
      // Update tab buttons
      const allTabs = tabContainer.querySelectorAll('[data-tab]');
      allTabs.forEach(t => t.classList.remove('active'));
      tabBtn.classList.add('active');

      // Update tab content
      const allContents = document.querySelectorAll(`[data-tabcontent]`);
      allContents.forEach(c => {
        if (c.getAttribute('data-tabcontent') === tabName) {
          c.classList.add('active');
        } else {
          c.classList.remove('active');
        }
      });
      return;
    }

    // 5. Internal link navigation
    const link = e.target.closest('a');
    if (link && link.href) {
      const hrefAttr = link.getAttribute('href');
      // If target is external, anchor, or a downloadable document (like PDF)
      if (!hrefAttr || hrefAttr.startsWith('http') || hrefAttr.startsWith('#') || hrefAttr.startsWith('mailto:') || hrefAttr.startsWith('tel:') || link.target === '_blank' || hrefAttr.toLowerCase().includes('.pdf')) {
        return;
      }

      // Handle browser back button
      if (hrefAttr === 'javascript:history.back()' || hrefAttr.startsWith('javascript:')) {
        e.preventDefault();
        window.history.back();
        return;
      }

      // Check if it's an internal route
      const resolved = resolvePagePath(hrefAttr);
      if (resolved) {
        e.preventDefault();
        window.history.pushState(null, '', resolved);
        setCurrentPath(resolved);
      }
    }
  }, []);

  const isVerificationPage = currentPath === '/en/verification' || currentPath === '/en/verification/';

  if (isVerificationPage) {
    return (
      <div className="site-wrapper" onClick={handleContainerClick}>
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: `${layout.ticker}\n${layout.header}` }} />
        <VerificationPage />
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: layout.footer }} />
      </div>
    );
  }

  // Full composite markup: direct children of .site-wrapper
  const fullHtml = `${layout.ticker}\n${layout.header}\n${pageData?.body || ''}\n${layout.footer}`;

  return (
    <div 
      className="site-wrapper" 
      onClick={handleContainerClick}
      dangerouslySetInnerHTML={{ __html: fullHtml }} 
    />
  );
}

export default App;
