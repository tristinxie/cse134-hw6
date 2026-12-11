import { projects } from "../scripts/data.js"

class ProjectCard extends HTMLElement {
	static get observedAttributes() {
		return ["compact"];
	}
	constructor() {
		super();
		this.currImgIdx = 0;
	}

	connectedCallback() {
		if (this.initialized) return;
		this.initialized = true;

		const projectId = this.getAttribute("project");
		this.project = projects[projectId];
		if (!this.project) {
			this.textContent = "Project not found.";
			return;
		}

		this.images = [...this.project.images];

		this.titleElem = document.createElement("h2");
		this.description = document.createElement("p");
		this.image = document.createElement("img");
		this.status = document.createElement("p");

		const buttonGroup = document.createElement("section");
		const prevButton = document.createElement("button");
		const nextButton = document.createElement("button");

		const readButton = document.createElement("a");


		this.titleElem.textContent = this.project.title;
		this.description.textContent = this.project.description;

		prevButton.type = "button";
		prevButton.textContent = "Previous";

		nextButton.type = "button";
		nextButton.textContent = "Next";

		prevButton.setAttribute("aria-label", "Previous image");
		nextButton.setAttribute("aria-label", "Next image");

		this.status.setAttribute("role", "status");

		prevButton.addEventListener("click", this.handlePrevButton);
		nextButton.addEventListener("click", this.handleNextButton);

		buttonGroup.append(prevButton, nextButton);

		readButton.setAttribute("href", `/blog/${this.project.slug}/`);
		readButton.textContent = "Read";
		this.replaceChildren(this.titleElem, this.description, this.image, buttonGroup, this.status, readButton);
		this.renderImage();
		this.updateCompactMode();
	}
	renderImage() {
		const imageCount = this.images.length;
		const imageUrl = this.images[this.currImgIdx];
		this.image.src = imageUrl;

		this.image.alt = `${this.project.title} image ${this.currImgIdx + 1}`;

		this.status.textContent = `Image ${this.currImgIdx + 1} of ${imageCount}`;
	}
	
	handlePrevButton = () => {
		this.currImgIdx = (this.currImgIdx - 1 + this.images.length) % this.images.length;
		this.renderImage();
	}

	handleNextButton = () => {
		this.currImgIdx = (this.currImgIdx + 1) % this.images.length;
		this.renderImage();
	}

	attributeChangedCallback(name, oldVal, newVal) {
		if (name === "compact") {
			this.updateCompactMode();
		}
	}

	updateCompactMode() {
		if (this.description) {
			this.description.hidden = this.hasAttribute("compact");
		}
	}
}

customElements.define("project-card", ProjectCard);