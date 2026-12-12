<script lang="ts">
    import Works from "../components/works-page.svelte";
    import Experience from "../components/experience.svelte";
    import heroimg from "$lib/assets/hero-img.jpg";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();

    const name = "Yashu Maurya";
    const title = `${name} | Engineering Portfolio`;
    const description = "Engineering student building projects in embedded systems, machine learning, and robotics. Explore CNeuralNet, Pixxarr, and more.";
    const github = "https://github.com/Yashu-Maurya";
    const linkedin = "https://www.linkedin.com/in/yashu-maurya-42a48621a/";

    const canonical = $derived(data.siteUrl ? `${data.siteUrl}/` : undefined);
    const shareImage = $derived(canonical ? new URL(heroimg, canonical).href : undefined);
    const profile = $derived({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: canonical,
        mainEntity: {
            "@type": "Person",
            "@id": canonical ? `${canonical}#yashu-maurya` : undefined,
            name,
            description,
            sameAs: [github, linkedin]
        }
    });
</script>

<svelte:head>
    <title>{title}</title>
    <meta name="description" content={description} />
    {#if data.isPreview}
        <meta name="robots" content="noindex" />
    {:else if data.googleVerification}
        <meta name="google-site-verification" content={data.googleVerification} />
    {/if}
    {#if canonical}
        <link rel="canonical" href={canonical} />
        <meta property="og:url" content={canonical} />
    {/if}
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    {#if shareImage}
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:width" content="960" />
        <meta property="og:image:height" content="1280" />
        <meta property="og:image:alt" content="An orange cloud above a dark treeline" />
        <meta name="twitter:image" content={shareImage} />
        <meta name="twitter:image:alt" content="An orange cloud above a dark treeline" />
    {/if}
    {@html `<script type="application/ld+json">${JSON.stringify(profile).replace(/</g, "\\u003c")}</script>`}
</svelte:head>

<div class="hero-wrapper">
    <h1 class="name">Yashu Maurya</h1>
    <div class="description-box">
        <p class="description">
            Engineering Student • Embedded Systems • Machine Learning • Robotics
        </p>
    </div>
    <a href="mailto:yashuff1@gmail.com" class="email">yashuff1@gmail.com</a>
    <div class="link-wrapper">
        <a href={github} class="link">Github</a>
        <img src={heroimg} alt="" class="hero-image">
        <a href={linkedin} class="link">Linkedin</a>
    </div>
</div>
<div class="separator"></div>
<Works></Works>
<Experience />

<style>

    .hero-wrapper {
        display: flex;
        flex-direction: column;
        max-width: 1234px;
        padding: 16px;
        margin: auto auto;

        font-family: 'inter';

    }

    .hero-image {
        width: 100px;
    }

    .name {
        font-size: 96px;   
        font-weight: bold;   
        margin: 16px 0px;
    }
    .email {
        font-size: 16px;
        text-decoration: none; 
        text-align: end;
    }

    .description-box {
        align-self: flex-end;
        max-width: 320px;
        padding: 8px;

        text-align: end;
        text-justify: auto;

        border-style: solid;
        border-color: transparent transparent transparent black;
        border-width: 2px;
        border-radius: 0px 0px 0px 16px;


    }

    .link-wrapper {
        display: flex;
        width: 100%;
        justify-content:space-between;
        align-items:baseline;
        align-self: flex-start;

        padding-top: 46px;
        text-align: start;
        text-justify: auto;

    }

    .link {
        text-decoration: none;
        font-size: 18px;
        color: blue;
        font-family: monospace;
    }

    .separator {
        border-style: solid;
        border-width: 5px;
        border-color: black;
        margin-top: 48px;
    }
</style>