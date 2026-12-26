/**
 * Keeps the reader's place when they switch language, which is a full page load.
 *
 * Text length differs per language, so the place is saved as "this far between
 * two headings" instead of pixels. If the pages do not have the same number of
 * headings (an untranslated post leads to the blog list), the page opens at the top.
 *
 * Runs at the end of <body>, so the place is restored before first paint.
 */
export const keepPlaceScript = `(function(){try{
var key="place";
function stops(){
  var tops=[].map.call(document.querySelectorAll("h2,h3"),function(h){return h.getBoundingClientRect().top+scrollY});
  return [0].concat(tops,document.documentElement.scrollHeight);
}
document.addEventListener("click",function(e){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!e.target.closest("a[hreflang]"))return;
  var s=stops(),i=0;
  while(i<s.length-2&&s[i+1]<=scrollY)i++;
  sessionStorage.setItem(key,JSON.stringify([s.length,i,(scrollY-s[i])/(s[i+1]-s[i])]));
});
var saved=JSON.parse(sessionStorage.getItem(key));
sessionStorage.removeItem(key);
if(!saved)return;
var s=stops(),i=saved[1];
if(s.length===saved[0])scrollTo({top:s[i]+saved[2]*(s[i+1]-s[i]),behavior:"instant"});
}catch(e){}})()`;
