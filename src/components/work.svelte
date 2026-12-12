<script lang="ts">
	interface Props {
		work_title: string;
		work_description: string;
		work_link?: string;
		work_metadata?: string;
	};

    const props:Props = $props();
</script>

<div class="work">
	<h3 class="work-title">
		{#if props.work_link}
			<a href={props.work_link}>{props.work_title}</a>
		{:else}
			<span>{props.work_title}</span>
		{/if}
	</h3>
	{#if props.work_metadata}
		<p class="work-description work-metadata">{props.work_metadata}</p>
	{/if}
	{#if props.work_description}
		<p class="work-description">{props.work_description}</p>
	{/if}
</div>

<style>
    .work {

        display: flex;
        flex-direction: column;

        padding: 16px;

        border-color: lightgray;
        border-style: solid;
        border-width: 0px;
        border-top-width: 2px;
        border-bottom-width: 2px;

    }

    .work-title {
        font-size: 24px;
        font-weight: inherit;
        margin: 0;
    }

    .work-title a,
    .work-title span {
        display: block;
        padding-left: 16px;
        text-decoration: none;
    }

    .work-description {
        color: gray;
        font-size: 16px;

        padding-left: 16px;
        white-space: pre-line;
    }

    .work-metadata {
        margin-bottom: 0;
    }
</style>
