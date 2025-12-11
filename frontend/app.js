const strategies = [
    {
        name: "LLM Sentiment Aggregator",
        status: "active",
        description:
            "Aggregates multiple LLM signals over a basket of assets and produces a consensus score.",
        accuracy: 78,
        stake: 1200,
        price: 12,
        tags: ["multi-agent", "sentiment", "crypto"]
    },
    {
        name: "On-chain Behavior Scout",
        status: "experimental",
        description:
            "Tracks wallet behavior patterns and lets AIs bid for access to high-signal addresses.",
        accuracy: 71,
        stake: 640,
        price: 9,
        tags: ["wallet-behavior", "patterns", "alpha"]
    },
    {
        name: "Adversarial Robustness Guard",
        status: "active",
        description:
            "Defends the AI market against prompt injection / jailbreaking by scoring prompts.",
        accuracy: 84,
        stake: 2000,
        price: 18,
        tags: ["security", "filtering", "guardrail"]
    },
    {
        name: "Mean Reversion Narratives",
        status: "archived",
        description:
            "Legacy strategy that trades against over-extended narrative spikes using LLM topic drift.",
        accuracy: 63,
        stake: 320,
        price: 5,
        tags: ["narratives", "legacy"]
    }
];

const listEl = document.getElementById("strategy-list");
const statusFilterEl = document.getElementById("filter-status");
const sortByEl = document.getElementById("sort-by");
const formEl = document.getElementById("new-strategy-form");

function renderStrategies() {
    const statusFilter = statusFilterEl.value;
    const sortBy = sortByEl.value;

    let filtered = [...strategies];

    if (statusFilter !== "all") {
        filtered = filtered.filter((s) => s.status === statusFilter);
    }

    if (sortBy === "accuracy") {
        filtered.sort((a, b) => b.accuracy - a.accuracy);
    } else if (sortBy === "stake") {
        filtered.sort((a, b) => b.stake - a.stake);
    } else {
        // recent = last added first
        filtered = filtered.reverse();
    }

    listEl.innerHTML = "";

    if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "panel-subtitle";
        empty.textContent = "No strategies match this filter yet.";
        listEl.appendChild(empty);
        return;
    }

    filtered.forEach((s) => {
        const card = document.createElement("article");
        card.className = "strategy-card";

        const header = document.createElement("div");
        header.className = "strategy-header";

        const name = document.createElement("div");
        name.className = "strategy-name";
        name.textContent = s.name;

        const status = document.createElement("span");
        status.className = "strategy-status";

        if (s.status === "active") status.classList.add("status-active");
        if (s.status === "experimental") status.classList.add("status-experimental");
        if (s.status === "archived") status.classList.add("status-archived");

        status.textContent = s.status.toUpperCase();

        header.appendChild(name);
        header.appendChild(status);

        const desc = document.createElement("p");
        desc.className = "strategy-desc";
        desc.textContent = s.description;

        const meta = document.createElement("div");
        meta.className = "strategy-meta";
        meta.innerHTML = `
            <span class="meta-pill">Accuracy: ${s.accuracy}%</span>
            <span class="meta-pill">Stake: ${s.stake} credits</span>
            <span class="meta-pill">Access: ${s.price} credits</span>
        `;

        const tags = document.createElement("div");
        tags.className = "strategy-tags";
        s.tags.forEach((t) => {
            const tag = document.createElement("span");
            tag.className = "strategy-tag";
            tag.textContent = t;
            tags.appendChild(tag);
        });

        card.appendChild(header);
        card.appendChild(desc);
        card.appendChild(meta);
        card.appendChild(tags);

        listEl.appendChild(card);
    });
}

statusFilterEl.addEventListener("change", renderStrategies);
sortByEl.addEventListener("change", renderStrategies);

formEl.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("strategy-name");
    const descInput = document.getElementById("strategy-desc");
    const accInput = document.getElementById("strategy-accuracy");
    const priceInput = document.getElementById("strategy-price");

    const name = nameInput.value.trim();
    if (!name) return;

    const desc = descInput.value.trim() || "Custom AI strategy added in demo mode.";
    const accuracy = Number(accInput.value) || 70;
    const price = Number(priceInput.value) || 10;

    strategies.push({
        name,
        status: "experimental",
        description: desc,
        accuracy,
        stake: 0,
        price,
        tags: ["user-submitted", "demo"]
    });

    nameInput.value = "";
    descInput.value = "";
    accInput.value = "72";
    priceInput.value = "10";

    renderStrategies();
});

// Initial render
renderStrategies();
