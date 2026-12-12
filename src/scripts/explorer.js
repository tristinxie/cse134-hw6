
const form = document.getElementById("explorer-form");
const topicInput = document.getElementById("topic");
const searchButton = document.getElementById("search-button");
const searchView = document.getElementById("search-view");
const resultView = document.getElementById("result-view");
const resultTitle = document.getElementById("result-title");
const editSearch = document.getElementById("edit-search");
const status = document.getElementById("explorer-status");
const entries = [...document.querySelectorAll("#explorer-list li")];

const API_URL = "https://api.oq-134b.site/validate-inputs";
let controller = null;

function renderView(focus = false) {
    const topic = new URLSearchParams(location.search).get("topic")?.trim() || "";
    const isResult = topic !== "";

    searchView.hidden = isResult;
    resultView.hidden = !isResult;
    topicInput.value = topic || history.state?.explorerTopic || "";
    searchButton.disabled = false;
    searchButton.textContent = "Search";

    let count = 0;

    for (const entry of entries) {
        const matches = entry.dataset.search.toLowerCase().includes(topic.toLowerCase());
        entry.hidden = !matches;
        if (matches) count++;
    }

    if (isResult) {
        resultTitle.textContent = `Results for "${topic}"`;
        status.textContent = count
            ? `Found ${count} matching ${count === 1 ? "entry" : "entries"}.`
            : "No projects match your search. Try another keyword.";

        if (focus) resultTitle.focus();
    } else {
        status.textContent = `Browse all ${entries.length} entries.`;

        if (focus) topicInput.focus();
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const topic = new FormData(form).get("topic").trim();

    if (!topic) {
        status.textContent = "Please enter a keyword.";
        return;
    }

    controller?.abort();
    const request = new AbortController();
    controller = request;

    searchButton.disabled = true;
    status.textContent = "Searching projects...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                inputs: { topic }
            }),
            signal: request.signal
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const validatedTopic = data.inputs?.topic;

        if (typeof validatedTopic !== "string" || !validatedTopic.trim()) {
            throw new Error("Invalid API response");
        }

        if (controller !== request) return;

        history.replaceState(
            { explorerTopic: topic }, "", location.href
        );

        const url = new URL(location.href);
        url.searchParams.set("topic", validatedTopic);

        history.pushState(
            { explorerTopic: validatedTopic }, "", url
        );

        renderView(true);
    } catch (error) {
        if (request.signal.aborted || controller !== request) return;

        console.error(error);
        status.textContent = "Unable to complete the search. Please retry.";
        searchButton.textContent = "Retry";
    } finally {
        if (controller === request) {
            searchButton.disabled = false;
            controller = null;
        }
    }
});

editSearch.addEventListener("click", () => {
    const url = new URL(location.href);
    const topic = url.searchParams.get("topic");

    url.searchParams.delete("topic");

    history.pushState(
        { explorerTopic: topic }, "", url
    );

    renderView(true);
});

window.addEventListener("popstate", () => {
    controller?.abort();
    controller = null;
    renderView(true);
});

renderView();
