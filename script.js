
   
        // ---- Navigation ----
        function showPage(pageId) {
            // Hide all sections
            document.querySelectorAll('.page-section').forEach(el => {
                el.classList.remove('active');
            });

            // Show target
            const target = document.getElementById('page-' + pageId);
            if (target) target.classList.add('active');

            // Update nav active state
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.page === pageId) {
                    link.classList.add('active');
                }
            });

            // Close mobile menu
            document.getElementById('navLinks').classList.remove('open');

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Nav link click handlers
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const page = this.dataset.page;
                if (page) showPage(page);
            });
        });

        // Hamburger toggle
        document.getElementById('hamburger').addEventListener('click', function() {
            document.getElementById('navLinks').classList.toggle('open');
        });

        // Close mobile menu on outside click
        document.addEventListener('click', function(e) {
            const nav = document.getElementById('navLinks');
            const hamburger = document.getElementById('hamburger');
            if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
                nav.classList.remove('open');
            }
        });

        // ---- Set default page ----
        // (Already 'home' is active by default)

        console.log('🏥 Fundamental Kinetics website loaded.');
        console.log('👥 Team: 9 professionals, led by Yolande Zietsman.');
    