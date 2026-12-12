<script lang="ts">
	import Work from './work.svelte';
	import WorkSection from './work-section.svelte';

	interface Project {
		project_title: string;
		project_description: string;
		project_link?: string;
	}

	const projects: Project[] = [
		{
			project_title: 'Small Decisions Model',
			project_description:
				'Trained a compact PyTorch model that ranks a changing list of actions from text and can answer “none of these.” The prototype includes a custom dataset pipeline and a trained looping Transformer checkpoint.',
			project_link: 'https://github.com/Yashu-Maurya/small-decisions-model'
		},
		{
			project_title: 'Formula Student Powertrain Checker',
			project_description:
				'Built an interactive gear-train and chain-drive analysis suite for Formula Student, with performance charts, component checks, and exportable PDF calculation reports.',
			project_link: 'https://github.com/Yashu-Maurya/fs-powertrain-checker'
		},
		{
			project_title: 'CNeuralNet',
			project_description:
				'Built a neural network library in C with dense and Conv2D layers, training and inference APIs, and binary model storage. Examples cover MNIST and live image filtering on an ESP32-CAM.',
			project_link: 'https://github.com/Yashu-Maurya/CNeuralNet'
		},
		{
			project_title: 'Pixxarr',
			project_description:
				'Designed a lamp-inspired robot arm in Fusion 360. Its direct-drive wrist tilts ±45°, and CAD interference checks covered 107 poses combining tilt, roll, and gripper motion.'
		},
		{
			project_title: 'CParticleSimulator',
			project_description:
				'Built a 2D physics simulator in C with raylib, with demos for Brownian motion, gravity, and particle collisions. Added a local Barnes–Hut N-body galaxy simulation.',
			project_link: 'https://github.com/Yashu-Maurya/CParticleSimulator'
		}
	];
</script>

<WorkSection title="Selected Works">
	{#each projects as project}
		<Work
			work_title={project.project_title}
			work_description={project.project_description}
			work_link={project.project_link}
		></Work>
	{/each}
</WorkSection>
