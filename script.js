
        // --- Mock Database ---
        const articles = {
            "Main_Page": {
                title: "Wikipedia",
                subtitle: "The Free Encyclopedia",
                content: `
                    <p><b>Wikipedia</b> is a free online encyclopedia, created and edited by volunteers around the world and hosted by the Wikimedia Foundation.</p>
                    <h2>History</h2>
                    <p>Wikipedia was launched on January 15, 2001, by Jimmy Wales and Larry Sanger. It was initially a complement to Nupedia, an open-content English-language encyclopedia project whose articles were written by experts and reviewed formally.</p>
                    <h2>Structure</h2>
                    <p>Wikipedia is written collaboratively by largely anonymous volunteers who write and edit articles without a formal credential. New users may edit any article; once they have gained experience, they can perform other tasks, such as protecting articles from vandalism.</p>
                `,
                infobox: {
                    title: "Wikipedia",
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Wikipedia-logo-v2.svg/200px-Wikipedia-logo-v2.svg.png",
                    rows: [
                        { label: "Founder", data: "Jimmy Wales, Larry Sanger" },
                        { label: "Launched", data: "January 15, 2001" },
                        { label: "Type", data: "Online encyclopedia" }
                    ]
                }
            },
            "JavaScript": {
                title: "JavaScript",
                subtitle: "Programming Language",
                content: `
                    <p><b>JavaScript</b>, often abbreviated as <b>JS</b>, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.</p>
                    <h2>History</h2>
                    <p>It was originally developed by Netscape as a means to add interactivity to web pages. It is a multi-paradigm, high-level, just-in-time compiled language.</p>
                    <h2>Usage</h2>
                    <p>JavaScript enables interactive web pages and is an essential part of web applications. The vast majority of websites use it, and major web browsers have a dedicated JavaScript engine to execute it.</p>
                `,
                infobox: {
                    title: "JavaScript",
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/JavaScript-logo.png/200px-JavaScript-logo.png",
                    rows: [
                        { label: "Paradigm", data: "Multi-paradigm" },
                        { label: "First appeared", data: "December 4, 1995" },
                        { label: "Developer", data: "Netscape" }
                    ]
                }
            },
            "Python": {
                title: "Python (programming language)",
                subtitle: "High-level language",
                content: `
                    <p><b>Python</b> is an interpreted, high-level and general-purpose programming language. Python's design philosophy emphasizes code readability with its use of significant indentation.</p>
                    <h2>Design</h2>
                    <p>Python is dynamically typed and garbage-collected. It supports multiple programming paradigms, including structured (e.g., procedural), object-oriented and functional programming.</p>
                    <h2>Applications</h2>
                    <p>Python is used in web development, data analysis, artificial intelligence, scientific computing, and automation.</p>
                `,
                infobox: {
                    title: "Python",
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/200px-Python-logo-notext.svg.png",
                    rows: [
                        { label: "Designer", data: "Guido van Rossum" },
                        { label: "First appeared", data: "February 20, 1991" },
                        { label: "Type system", data: "Dynamic" }
                    ]
                }
            }
        };

        // --- Functions ---

        function renderArticle(key) {
            const article = articles[key];
            if (!article) return;

            // Generate Infobox HTML
            let infoboxHtml = `
                <div class="infobox">
                    <div class="infobox-title">${article.infobox.title}</div>
                    <div class="infobox-image">
                        <img src="${article.infobox.image}" alt="${article.title}">
                    </div>
            `;
            
            article.infobox.rows.forEach(row => {
                infoboxHtml += `
                    <div class="infobox-row">
                        <div class="infobox-label">${row.label}</div>
                        <div class="infobox-data">${row.data}</div>
                    </div>
                `;
            });
            infoboxHtml += `</div>`;

            // Construct Full HTML
            const html = `
                <div class="article-header">
                    <h1 class="article-title">${article.title}</h1>
                    <div class="article-subtitle">${article.subtitle}</div>
                    <div class="tabs">
                        <span>Article</span>
                        <span>Talk</span>
                        <span>Read</span>
                        <span>Edit</span>
                        <span>View history</span>
                    </div>
                </div>
                <div class="article-body">
                    ${infoboxHtml}
                    ${article.content}
                </div>
            `;

            document.getElementById('articleContainer').innerHTML = html;
        }

        function performSearch() {
            const query = document.getElementById('searchInput').value.toLowerCase();
            
            // Simple fuzzy search logic
            const keys = Object.keys(articles);
            const foundKey = keys.find(key => key.toLowerCase().includes(query));

            if (foundKey) {
                renderArticle(foundKey);
            } else {
                document.getElementById('articleContainer').innerHTML = `
                    <h1>No results found</h1>
                    <p>Could not find an article matching "${query}". Try searching for "JavaScript", "Python", or "Main Page".</p>
                `;
            }
        }

        function loadRandom() {
            const keys = Object.keys(articles);
            const randomKey = keys[Math.floor(Math.random() * keys.length)];
            renderArticle(randomKey);
        }

        // --- Initialization ---
        document.getElementById('searchInput').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Load default page
        renderArticle('Main_Page');

  