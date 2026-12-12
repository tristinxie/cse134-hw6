import reactHero1 from "../assets/blog-post-1-hero-1.png?url";
import reactHero2 from "../assets/blog-post-1-hero-2.png?url";
import emcHero1 from "../assets/blog-post-2-hero-1.jpg?url";
import emcHero2 from "../assets/blog-post-2-hero-2.jpg?url";

export const projects = {
    blogReact: {
        slug: "the-end-of-react",
        title: "The End of React?",
        description: "This is a blog post about React",
        link: "/blog-post-1.html",
        images: [
			reactHero1,
			reactHero2
        ],
        content: [
            "<h2>Learning Web Components and My Thoughts</h2>",
            "<hr>",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
        ]

    },
    blogEMC: {
        slug: "mass-energy-equivalence",
        title: "Einstein's Mass-Energy Equivalence",
        description: "This is what Einstein stated.",
        images: [
			emcHero1,
			emcHero2
        ],
        link: "/extra-credit.html",
        content: `
        <math>
            <mi>E</mi>
            <mo>=</mo>
            <mi>m</mi>
            <msup>
                <mi>c</mi>
                <mn>2</mn>
            </msup>
        </math>

        <p>
            MathML has actually been around for a long time, but it was not always supported by every browser.
            For example, browsers like Chrome and Edge did not fully support MathML for many years.
            This made it hard for developers to use because their math might work on one browser but not another.
            More recently, browsers have added better support for MathML, so it is now much easier and more
            reliable to use on websites.
        </p>
    `
    },

    blogTest: {
        slug: "test-blog",
        title: "Test Blog",
        description: "This is a test",
        images: [
			emcHero1,
			emcHero2
        ],
        link: "/extra-credit.html",
        content: [
            "<h2>Testing</h2>",
            "<hr>",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi atque deserunt, quisquam magnam in error itaque, hic doloribus consequatur pariatur repudiandae tempora libero labore amet a culpa, ratione nemo veritatis.",
        ]
    }
};
