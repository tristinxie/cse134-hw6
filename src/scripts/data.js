import reactHero1 from "../assets/blog-post-1-hero-1.png?url";
import reactHero2 from "../assets/blog-post-1-hero-2.png?url";
import emcHero1 from "../assets/blog-post-2-hero-1.jpg?url";
import emcHero2 from "../assets/blog-post-2-hero-2.jpg?url";

export const projects = {
    blogReact: {
        title: "The End of React?",
        description: "This is a blog post about React",
		link: "/blog-post-1.html",
        images: [
			reactHero1,
			reactHero2
        ]

    },
    blogEMC: {
        title: "Einstein's Mass-Energy Equivalence",
        description: "This is what Einstein stated.",
		link: "/extra-credit.html",
        images: [
			emcHero1,
			emcHero2
        ]
    }
};
