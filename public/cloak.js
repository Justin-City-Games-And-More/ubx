let inFrame;try{inFrame=window!==top}catch(e){inFrame=!0}
if(!localStorage.getItem("ab"))localStorage.setItem("ab",!0);if(!inFrame&&!navigator.userAgent.includes("Firefox")&&localStorage.getItem("ab")==="true"){const popup=open("about:blank","_blank");if(!popup||popup.closed){alert("UBX | Please allow popups for this client.",)}else{const doc=popup.document;const iframe=doc.createElement("iframe");const style=iframe.style;const link=doc.createElement("link");const name=localStorage.getItem("name")||"Home";const icon=localStorage.getItem("icon")||"https://www.gstatic.com/classroom/favicon.ico";doc.title=name;link.rel="icon";link.href=icon;iframe.src=location.href;style.position="fixed";style.top=style.bottom=style.left=style.right=0;style.border=style.outline="none";style.width=style.height="100%";doc.head.appendChild(link);doc.body.appendChild(iframe);const pLink=localStorage.getItem(encodeURI("pLink"))||getRandomUrl();location.replace(pLink);const script=doc.createElement("script");script.textContent=`
      window.onbeforeunload = function (event) {
        const confirmationMessage = 'UBX | Please confirm you are trying to leave the UBX App.';
        (event || window.event).returnValue = confirmationMessage;
        return confirmationMessage;
      };
    `;doc.head.appendChild(script)}}
function getRandomUrl(){const randomUrls=["https://classroom.google.com",];return randomUrls[randRange(0,randomUrls.length)]}
function randRange(min,max){return Math.floor(Math.random()*(max-min)+min)}