/* Ad settings for the whole site.
   1. Put your own AdSense publisher ID in "client".
   2. Put your ad unit IDs in "slots". Leave a slot empty to hide it.
   Until "client" is filled in, no ads and no ad code load on any page. */
var ADS={client:'',slots:{top:'',bottom:'',side:''}};
(function(){
if(!/^ca-pub-\d+$/.test(ADS.client))return;
var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ADS.client;document.head.appendChild(s);
document.querySelectorAll('.adslot').forEach(function(d){var id=ADS.slots[d.dataset.slot];if(!id)return;
var l=document.createElement('div'),i=document.createElement('ins');l.className='adlabel';l.textContent='Advertisement';i.className='adsbygoogle';i.style.display='block';
i.dataset.adClient=ADS.client;i.dataset.adSlot=id;i.dataset.adFormat='auto';i.dataset.fullWidthResponsive='true';d.append(l,i);(window.adsbygoogle=window.adsbygoogle||[]).push({})});
})();
