<script lang="ts">
	import positions from '$lib/data/experience.json';
	import Work from './work.svelte';
	import WorkSection from './work-section.svelte';

	function formatDates(startDate: string, endDate: string): string {
		return startDate ? `${startDate} – ${endDate || 'Present'}` : endDate;
	}
</script>

{#if positions.length}
	<WorkSection title="Work Experience">
		{#each positions as position}
			<Work
				work_title={`${position.title} · ${position.company}`}
				work_metadata={[
					position.employmentType,
					formatDates(position.startDate, position.endDate),
					position.location
				]
					.filter(Boolean)
					.join(' · ')}
				work_description={position.description}
			/>
		{/each}
	</WorkSection>
{/if}
