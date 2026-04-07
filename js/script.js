// Simple animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // Only prevent default if href is not just "#" and has a valid target
            if (href !== '#' && href !== '' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // DEMO MODAL functionality
    const demoModal = document.getElementById('demo-modal');
    const demoTrigger = document.getElementById('demo-trigger');
    const demoClose = document.querySelector('.demo-close');
    const demoOverlay = document.querySelector('.demo-modal-overlay');

    if (demoTrigger && demoClose && demoModal) {
        demoTrigger.addEventListener('click', function() {
            demoModal.classList.add('active');
            startDemoAnimation();
        });

        demoClose.addEventListener('click', function() {
            demoModal.classList.remove('active');
            resetDemoAnimation();
        });

        demoOverlay.addEventListener('click', function() {
            demoModal.classList.remove('active');
            resetDemoAnimation();
        });
    }

    function startDemoAnimation() {
        resetDemoAnimation();
        
        // Stage 1: Listening (0-1s)
        setTimeout(() => {
            updateTimelineItem(0);
        }, 0);

        // Stage 2: Analyzing Context (1-2s)
        setTimeout(() => {
            updateTimelineItem(1);
            showContextItems();
        }, 1000);

        // Stage 3: Processing (2-3s)
        setTimeout(() => {
            updateTimelineItem(2);
        }, 2000);

        // Stage 4: Suggestions (3s+)
        setTimeout(() => {
            updateTimelineItem(3);
            showSuggestions();
        }, 3000);
    }

    function resetDemoAnimation() {
        // Reset timeline
        document.querySelectorAll('.timeline-item').forEach(item => {
            item.classList.remove('timeline-active');
        });

        // Reset context items
        document.querySelectorAll('.context-item').forEach(item => {
            item.style.opacity = '0';
            item.style.animation = 'none';
        });

        // Reset suggestions
        document.querySelectorAll('.suggestion-item').forEach(item => {
            item.classList.remove('show');
            item.style.opacity = '0';
        });
    }

    function updateTimelineItem(index) {
        const items = document.querySelectorAll('.timeline-item');
        items.forEach((item, i) => {
            if (i <= index) {
                item.classList.add('timeline-active');
            } else {
                item.classList.remove('timeline-active');
            }
        });
    }

    function showContextItems() {
        const items = document.querySelectorAll('.context-item');
        let delay = 0;
        items.forEach((item, i) => {
            setTimeout(() => {
                item.style.animation = 'none';
                setTimeout(() => {
                    item.style.animation = 'fadeInSlide 0.5s ease-out forwards';
                    item.style.opacity = '1';
                }, 10);
            }, delay);
            delay += 200;
        });
    }

    function showSuggestions() {
        const items = document.querySelectorAll('.suggestion-item');
        items.forEach((item, i) => {
            item.classList.add('show');
            item.style.animation = 'none';
            setTimeout(() => {
                item.style.animation = 'fadeInSlide 0.5s ease-out forwards';
                item.style.opacity = '1';
            }, 10 + (i * 150));
        });
    }
});
