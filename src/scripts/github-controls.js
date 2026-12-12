
const languageSelect = document.getElementById("language-filter");
const controls = document.getElementById("github-controls");
const githubRepos = document.querySelector("github-repos");
const STORAGE_KEY = "github-repo-language";

if (languageSelect && controls && githubRepos) {
    let savedLanguage = "all";

    try {
        savedLanguage = localStorage.getItem(STORAGE_KEY) || "all";
    } catch (error) {
        console.warn("Unable to read preference:", error);
    }

    function populateLanguages(languages) {
        languageSelect.replaceChildren(new Option("All languages", "all"));

        for (const language of languages) {
            languageSelect.append(new Option(language, language));
        }

        if (!languages.includes(savedLanguage)) {
            savedLanguage = "all";
        }

        languageSelect.value = savedLanguage;
        githubRepos.setAttribute("language", savedLanguage);

        languageSelect.disabled = false;
        controls.hidden = false;
    }

    githubRepos.addEventListener("languages-loaded", event => {
        populateLanguages(event.detail);
    });

    githubRepos.addEventListener("languages-loading", () => {
        languageSelect.disabled = true;
    });

    languageSelect.addEventListener("change", () => {
        savedLanguage = languageSelect.value;
        githubRepos.setAttribute("language", savedLanguage);

        try {
            localStorage.setItem(STORAGE_KEY, savedLanguage);
        } catch (error) {
            console.warn("Unable to save preference:", error);
        }
    });

    const availableLanguages = githubRepos.getAvailableLanguages?.();

    if (availableLanguages != null) {
        populateLanguages(availableLanguages);
    }
}
