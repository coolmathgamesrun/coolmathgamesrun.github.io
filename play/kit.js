var $=function(i){return document.getElementById(i)};
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function rnd(a,b){return a+Math.random()*(b-a)}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function result(t){if(parent!==window)parent.postMessage({gig:1,text:t},location.origin)}
function canvasPos(c,e){var b=c.getBoundingClientRect(),k=Math.min(b.width/c.width,b.height/c.height);return{x:(e.clientX-b.left-(b.width-c.width*k)/2)/k,y:(e.clientY-b.top-(b.height-c.height*k)/2)/k}}
function box(x,X,Y,W,H,r,f){x.fillStyle=f;x.beginPath();x.roundRect(X,Y,W,H,r);x.fill()}
