/* SITE LIST. Edit only this file to add, remove or reorder sites. The page shows them top to bottom.
   Each site:
   n    name                      (required)
   u    link                      (required; a site with no link is hidden)
   t    one-line description
   free cost, e.g. 'Free with ads'
   w    where it works
   tag  short label on the card
   r    1 = green label, 0 = orange label
   h    list of steps
   logo optional image link; if empty the first letter is shown
   Copy this to add one:
   {n:'Name',t:'What it is',free:'Free',w:'Where it works',tag:'Worldwide',r:1,u:'https://',logo:'',h:['Step 1','Step 2']},
*/
var S=[
{n:'Plex',t:'Thousands of free movies and shows, with ads. No account needed to start.',free:'Free with ads',w:'Works in 200+ countries, including Nigeria. The list changes by country.',tag:'Worldwide',r:1,
 u:'https://watch.plex.tv',
 h:['Open the site or app.','Tap Movies & Shows.','Pick one and play. No sign up needed.']},
{n:'YouTube free movies',t:'Full movies, free with ads, plus whole channels studios put up for free.',free:'Free with ads',w:'Works everywhere, but which movies you see depends on your country.',tag:'Worldwide',r:1,
 u:'https://www.youtube.com/feed/storefront',
 h:['Open YouTube.','Search "free movies" or open Movies & TV.','Look for the "Free with ads" row.']},
{n:'Korean Classic Film',t:'Over 100 classic Korean movies from the Korean Film Archive, with English subtitles.',free:'Free, no ads',w:'Free everywhere in the world.',tag:'Worldwide',r:1,
 u:'https://www.youtube.com/@KoreanFilm',
 h:['Open the channel.','Pick a film. Turn on subtitles (CC).','Press play.']},
{n:'Internet Archive',t:'A huge free library of older and public-domain films. You can even download them.',free:'Free, no account',w:'Free everywhere in the world.',tag:'Worldwide',r:1,
 u:'https://archive.org/details/feature_films',
 h:['Open the movies page.','Pick a film.','Press play, or download it.']},
{n:'Kanopy',t:'Films, documentaries and classics with no ads. You sign in with a library card.',free:'Free with a library card',w:'In 200+ countries, but your local library has to support it.',tag:'Needs a library card',r:1,
 u:'https://www.kanopy.com',
 h:['Open Kanopy and tap Add Library Card.','Pick your library and sign in with your card.','If your library is not listed, this one is not for you.']},
{n:'NFB',t:'Over 7,000 free films from the National Film Board of Canada. No ads, no sign up.',free:'Free, no ads',w:'Most films play worldwide. A few are Canada only.',tag:'Worldwide',r:1,
 u:'https://www.nfb.ca/explore-all-films/',
 h:['Open the films page.','Pick one.','Press play.']},
{n:'Fawesome',t:'Over 100,000 free movies and shows, with ads. No sign up.',free:'Free with ads',w:'An app on phones and smart TVs. Check your app store.',tag:'App, many countries',r:1,
 u:'https://fawesome.tv',
 h:['Get the Fawesome app from your app store.','Open it. No account needed.','Pick a movie and play.']},
{n:'Tubi',t:'One of the biggest free libraries, with recent films too. All with ads.',free:'Free with ads',w:'Only US, UK, Canada, Australia, New Zealand, Mexico and a few Latin American countries. Not Nigeria yet.',tag:'Some countries only',r:0,
 u:'https://tubitv.com',
 h:['Open the site or app in a country where it works.','Browse. No account needed to watch.','If it says not available, it is not in your country yet.']},
{n:'Pluto TV',t:'Free live channels plus on-demand movies, like free cable.',free:'Free with ads',w:'US, UK, Canada, Germany and about 30 other countries. Not Nigeria yet.',tag:'Some countries only',r:0,
 u:'https://pluto.tv',
 h:['Open the site or app.','Pick a channel or a movie.','If it says not available, it is not in your country yet.']}
];
