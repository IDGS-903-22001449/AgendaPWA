module.exports = {
	globDirectory: './',
	globPatterns: [
		'**/*.{png,json,html,js}'
	],
	swDest: 'sw.js',
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	]
};