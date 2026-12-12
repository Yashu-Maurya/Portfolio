import { readFile, rename, rm, writeFile } from 'node:fs/promises';

const output = new URL('../src/lib/data/experience.json', import.meta.url);

function parseCsv(content) {
	const csv = content.replace(/^\uFEFF/, '');
	const field = /(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r\n|\n|\r|$)/y;
	const rows = [];
	let row = [];

	while (field.lastIndex < csv.length) {
		const match = field.exec(csv);
		if (!match) throw new Error(`Invalid CSV field in record ${rows.length + 1}.`);

		const [, quoted, plain, delimiter] = match;
		row.push((quoted?.replace(/""/g, '"') ?? plain).trim());
		if (delimiter === ',') continue;

		if (row.some(Boolean)) rows.push(row);
		row = [];
	}

	if (row.some(Boolean)) rows.push([...row, '']);
	return rows;
}

async function importExperience(input) {
	const [header, ...rows] = parseCsv(await readFile(input, 'utf8'));
	const columns = header?.map((label) => label.toLowerCase()) ?? [];
	if (!columns.includes('title') || !columns.includes('company name')) {
		throw new Error('Expected a LinkedIn Positions.csv export with Title and Company Name columns.');
	}
	if (!rows.length) throw new Error('The export contains no positions.');

	const positions = rows.map((row, index) => {
		const value = (column) => row[columns.indexOf(column)] ?? '';
		if (row.length !== columns.length || !value('title') || !value('company name')) {
			throw new Error(`Incomplete position in CSV record ${index + 2}.`);
		}

		return {
			title: value('title'),
			company: value('company name'),
			employmentType: value('employment type'),
			location: value('location'),
			startDate: value('started on'),
			endDate: value('finished on'),
			description: value('description')
		};
	});

	const temporary = new URL(`${output.href}.${process.pid}.tmp`);
	try {
		await writeFile(temporary, JSON.stringify(positions, null, '\t') + '\n');
		await rename(temporary, output);
	} finally {
		await rm(temporary, { force: true });
	}
	console.log(`Imported ${positions.length} LinkedIn positions into src/lib/data/experience.json.`);
}

const [input] = process.argv.slice(process.argv[2] === '--' ? 3 : 2);
if (!input) {
	console.error('Usage: bun run import:experience -- /path/to/Positions.csv');
	process.exitCode = 1;
} else {
	try {
		await importExperience(input);
	} catch (error) {
		console.error(error.message);
		process.exitCode = 1;
	}
}
