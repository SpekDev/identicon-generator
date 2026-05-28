import { minidenticon } from 'minidenticons'
import { writeFile } from 'fs/promises'
import readline from 'readline'
import sharp from 'sharp'


// IO Interface
const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
})

//Generating Images
rl.question("Username: ", async (answer) => {
	const svg = minidenticon(answer);

	//SVG
	try {
		await writeFile(`${answer}.svg`, svg);
		console.log(`✅ Created ${answer}.svg`);
	} catch (error) {
		console.error(`❌ Failed to write to ${answer}.svg`);
	}

	//PNG
	try {
		await sharp(Buffer.from(svg), { density: 400 })
			.resize(192, 192)
			.flatten({background: '#fefefe'})
			.png({
				quality: 100
			})
			.toFile(`${answer}.png`)
		console.log(`✅ Created ${answer}.png`);
	} catch (error) {
		console.error(`❌ Failed to write to ${answer}.png`);
	}

	//JPEG
	try {
		await sharp(Buffer.from(svg), { density: 400 })
			.resize(768, 768, {
				kernel: sharp.kernel.nearest
			})
			.flatten({background: '#fefefe'})
			.jpeg({
				quality: 100,
				chromaSubsampliing: '4:4:4',
				mozjpeg: true
			})
			.resize(192,192)
			.toFile(`${answer}.jpg`)
		console.log(`✅ Created ${answer}.jpg`);
	} catch (error) {
		console.error(`❌ Failed to write to ${answer}.jpg`);
	}

	rl.close()
})
