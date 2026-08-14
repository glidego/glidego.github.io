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
		'key' : '57a194238a5ef119b4d89c3ed35de09a',
		'format' : 'iframe',
		'height' : 250,
		'width' : 300,
		'params' : {}
	};
	document.write('<scr' + 'ipt type="text/javascript" src="http' + (location.protocol === 'https:' ? 's' : '') + '://monsteruneasy.com/57a194238a5ef119b4d89c3ed35de09a/invoke.js"></scr' + 'ipt>');
}