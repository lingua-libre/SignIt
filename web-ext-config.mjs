export default {
	build: {
		overwriteDest: true
	},
	ignoreFiles: [
		'package.json',
		'package-lock.json',
		'package-lock.json',
		'bin/',
		'dist/',
		'videos/',
		'doc/',
		'README.md',
		'web-ext-config.mjs',
		// Older builds may have left this generated copy in lib/.
		'lib/oojs.jquery.min.js',
		'manifest3.json',
		'tryV3/',
		'SignIt3/',
		'SignItMini/',
		'arch/',
	],
	artifactsDir: 'dist'
};
