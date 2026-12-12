
const CACHE_KEY = "github-repos-cache";
const CACHE_DURATION = 60 * 60 * 1000;

class GitHubRepos extends HTMLElement {
    static get observedAttributes() {
        return ["language"];
    }

    constructor() {
        super();
        this.repos = null;
        this.snapshot = null;
    }

    connectedCallback() {
        if (this.initialized) return;
        this.initialized = true;

        this.status = document.createElement("p");
        this.resultCount = document.createElement("p");
        this.repoList = document.createElement("ul");
        this.retryButton = document.createElement("button");

        this.status.setAttribute("role", "status");
        this.resultCount.setAttribute("role", "status");
        this.repoList.className = "github-repo-list";

        this.retryButton.type = "button";
        this.retryButton.textContent = "Refresh repositories";
        this.retryButton.addEventListener("click", () => this.fetchRepos());

        this.append(this.status, this.resultCount, this.repoList, this.retryButton);

        const cached = this.loadCache();

        if (cached) {
            this.snapshot = cached;
            this.repos = cached.repos;
            this.status.textContent = `Showing cached data from ${new Date(cached.timestamp).toLocaleString()}.`;
            this.publishLanguages();
            this.renderRepos();
        } else {
            this.fetchRepos();
        }
    }

    loadCache(allowExpired = false) {
        try {
            const cached = JSON.parse(localStorage.getItem(CACHE_KEY));

            if (cached && Array.isArray(cached.repos) && Number.isFinite(cached.timestamp) && (allowExpired || Date.now() - cached.timestamp < CACHE_DURATION)) {
                return cached;
            }
        } catch (error) {
            console.warn("Unable to read cache:", error);
        }

        return null;
    }

    saveCache() {
        this.snapshot = {
            timestamp: Date.now(),
            repos: this.repos
        };

        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(this.snapshot));
        } catch (error) {
            console.warn("Unable to save cache:", error);
        }
    }

    async fetchRepos() {
        if (this.retryButton.disabled) return;

        this.status.textContent = "Loading repositories...";
        this.retryButton.disabled = true;

        this.repos = null;
        this.repoList.replaceChildren();
        this.resultCount.textContent = "";

        this.dispatchEvent(new CustomEvent("languages-loading"));

        try {
            // const response = await fetch("https://api.github.com/users/tristinxie/repos?per_page=10&sort=pushed&direction=desc");
            const response = await fetch("/mock/repos.json");

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error("Invalid API response");
            }

            const repos = data.filter(repo => !repo.fork);
            const results = [];

            this.status.textContent = "Loading languages...";

            for (const repo of repos) {
                results.push({
                    ...repo,
                    languages: await this.fetchLanguages(repo)
                });
            }

            this.repos = results;
            this.saveCache();

            this.status.textContent = `Successfully retrieved GitHub data at ${new Date(this.snapshot.timestamp).toLocaleString()}.`;

            this.publishLanguages();
            this.renderRepos();

            this.retryButton.textContent = "Refresh repositories";

        } catch (error) {
            console.error(error);

            const cached = this.loadCache(true) || this.snapshot;

            if (cached) {
                this.snapshot = cached;
                this.repos = cached.repos;

                this.status.textContent = `Unable to fetch live data. Showing cached results from ${new Date(cached.timestamp).toLocaleString()}.`;

                this.publishLanguages();
                this.renderRepos();
            } else {
                this.repos = null;
                this.repoList.replaceChildren();
                this.resultCount.textContent = "";
                this.status.textContent = "Unable to load repositories. Please try again later.";
            }

            this.retryButton.textContent = "Retry";

        } finally {
            this.retryButton.disabled = false;
        }
    }

    async fetchLanguages(repo) {
        // const response = await fetch(`https://api.github.com/repos/tristinxie/${encodeURIComponent(repo.name)}/languages`);
        const response = await fetch(`/mock/${encodeURIComponent(repo.name)}.json`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const languages = await response.json();

        if (!languages || typeof languages !== "object" || Array.isArray(languages)) {
            throw new Error("Invalid language response");
        }

        return Object.entries(languages).sort((a, b) => b[1] - a[1]).map(([language]) => language);
    }

    getAvailableLanguages() {
        if (this.repos === null) return null;

        return [...new Set(this.repos.flatMap(repo => repo.languages))].sort();
    }

    publishLanguages() {
        this.dispatchEvent(new CustomEvent("languages-loaded", { detail: this.getAvailableLanguages() }));
    }

    getFilteredRepos() {
        const language = this.getAttribute("language") || "all";

        if (language === "all") {
            return this.repos;
        }

        return this.repos.filter(repo => repo.languages.includes(language));
    }

    createRepoCard(repo) {
        const card = document.createElement("li");
        const title = document.createElement("h3");
        const link = document.createElement("a");
        const lastPush = document.createElement("p");
        const languages = document.createElement("p");
        const stars = document.createElement("p");

        card.className = "github-repo-card";
        languages.className = "github-repo-languages";

        link.textContent = repo.name;
        link.href = `https://github.com/tristinxie/${encodeURIComponent(repo.name)}`;

        lastPush.textContent = repo.pushed_at
            ? `Last pushed: ${new Date(repo.pushed_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}`
            : "Last push date unavailable";

        stars.textContent = `★ ${repo.stargazers_count}`;

        const topLanguages = repo.languages.slice(0, 3);
        const selectedLanguage = this.getAttribute("language");

        if (selectedLanguage && selectedLanguage !== "all" && repo.languages.includes(selectedLanguage) && !topLanguages.includes(selectedLanguage)) {
            topLanguages.push(selectedLanguage);
        }

        if (topLanguages.length === 0) {
            languages.textContent = "No languages detected";
        }

        for (const language of topLanguages) {
            const tag = document.createElement("span");

            tag.className = "language-tag";
            tag.textContent = language;

            languages.append(tag);
        }

        title.append(link);
        card.append(title, lastPush, languages, stars);

        return card;
    }

    renderRepos() {
        if (this.repos === null || !this.repoList) return;

        const filteredRepos = this.getFilteredRepos();
        const visibleRepos = filteredRepos.slice(0, 5);

        this.repoList.replaceChildren();

        for (const repo of visibleRepos) {
            this.repoList.append(this.createRepoCard(repo));
        }

        if (visibleRepos.length === 0) {
            this.resultCount.textContent = "No repositories match the selected language.";
        } else {
            this.resultCount.textContent = `Showing ${visibleRepos.length} of ${filteredRepos.length} matching repositories.`;
        }
    }

    attributeChangedCallback(name, oldVal, newVal) {
        if (name === "language" && oldVal !== newVal) {
            this.renderRepos();
        }
    }
}

customElements.define("github-repos", GitHubRepos);
