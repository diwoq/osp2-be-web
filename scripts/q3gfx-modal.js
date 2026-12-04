// Q3GFX Modal functionality
(function() {
    'use strict';
    
    function openQ3GFXModal() {
        const q3gfxModal = document.getElementById('q3gfxModal');
        if (q3gfxModal) {
            q3gfxModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            // Update URL hash
            if (history.pushState) {
                history.pushState(null, null, '#q3gfx');
            } else {
                window.location.hash = '#q3gfx';
            }
            
            // Initialize Q3GFX if not already initialized
            if (!window.q3gfxInstance) {
                initializeQ3GFX();
            }
            
            // Сбросить изменения при открытии
            if (window.ChangeTracker) {
                window.ChangeTracker.resetChanges('q3gfx');
            }
        }
    }
    
    function closeQ3GFXModalFunc() {
        doCloseQ3GFXModal();
    }
    
    function doCloseQ3GFXModal() {
        const q3gfxModal = document.getElementById('q3gfxModal');
        if (q3gfxModal) {
            q3gfxModal.classList.remove('active');
            document.body.style.overflow = '';
            // Remove URL hash
            if (history.pushState) {
                history.pushState(null, null, window.location.pathname + window.location.search);
            } else {
                window.location.hash = '';
            }
            // Сбросить изменения при закрытии
            if (window.ChangeTracker) {
                window.ChangeTracker.resetChanges('q3gfx');
            }
        }
    }
    
    function initializeQ3GFX() {
        const container = document.getElementById('q3gfxContent');
        if (!container) return;
        
        const params = {
            containerId: "q3gfxContent",
            nickname: "^1A^8n^3a^2r^5k^4i"
        };
        
        window.q3gfxInstance = Q3GFX_Initialize(params);
    }
    
    document.addEventListener('DOMContentLoaded', function() {
        const openQ3GFXBtn = document.getElementById('openQ3GFXModal');
        const q3gfxModal = document.getElementById('q3gfxModal');
        const closeQ3GFXModal = document.getElementById('closeQ3GFXModal');
        
        if (openQ3GFXBtn && q3gfxModal && closeQ3GFXModal) {
            // Open modal on section click
            openQ3GFXBtn.addEventListener('click', function() {
                openQ3GFXModal();
            });
            
            // Close modal
            closeQ3GFXModal.addEventListener('click', function() {
                closeQ3GFXModalFunc();
            });
            
            // Close on background click (only if both mousedown and mouseup were outside content)
            var mouseDownOnBackground = false;
            q3gfxModal.addEventListener('mousedown', function(e) {
                mouseDownOnBackground = (e.target === q3gfxModal);
            });
            var handleMouseUp = function(e) {
                if (mouseDownOnBackground) {
                    if (e.target === q3gfxModal || !q3gfxModal.contains(e.target)) {
                        closeQ3GFXModalFunc();
                    }
                }
                mouseDownOnBackground = false;
            };
            q3gfxModal.addEventListener('mouseup', handleMouseUp);
            document.addEventListener('mouseup', handleMouseUp);
            
            // Close on Escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && q3gfxModal.classList.contains('active')) {
                    e.preventDefault();
                    if (window.ChangeTracker) {
                        window.ChangeTracker.handleEscPress('q3gfx', function() {
                            closeQ3GFXModalFunc();
                        });
                    } else {
                        closeQ3GFXModalFunc();
                    }
                }
            });
            
            // Check URL hash on page load
            if (window.location.hash === '#q3gfx') {
                openQ3GFXModal();
            }
            
            // Listen for hash changes (back/forward buttons)
            window.addEventListener('hashchange', function() {
                if (window.location.hash === '#q3gfx') {
                    openQ3GFXModal();
                } else if (q3gfxModal.classList.contains('active')) {
                    closeQ3GFXModalFunc();
                }
            });
        }
    });
})();

