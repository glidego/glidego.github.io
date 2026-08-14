function isBot() {
var bots = [
"google.com",
"Googlebot",
"Googlebot-Image",
"Googlebot-Image/1.0",
"googlebot-news",
"Googlebot-Video",
"Googlebot-Mobile",
"Mediapartners-Google",
"AdsBot-Google",
"-google",
"Google",
"google",
"bingbot"
];
var agent = navigator.userAgent.toLowerCase();
for (var i = 0; i < bots.length; i++) {
if (agent.indexOf(bots[i]) != -1) {
return true;
}
}
return false;
}
if (!isBot()) {
	atOptions = {
		'key' : '08b743e6ea26abfac4b7e648991160d2',
		'format' : 'iframe',
		'height' : 90,
		'width' : 728,
		'params' : {}
	};
	document.write('<scr' + 'ipt type="text/javascript" src="http' + (location.protocol === 'https:' ? 's' : '') + '://hopefulvertical.com/08b743e6ea26abfac4b7e648991160d2/invoke.js"></scr' + 'ipt>');
}