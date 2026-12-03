---
layout: post
title: Bookmarklet
date: 2026-12-03T22:53:00.000+01:00
categories: blog
tags: bookmarklet
---
Sinceramente era da un pò che non sentivo la parola bookmarklet, c'è stato un tempo in cui erano di moda per poi scomparire nell'oblio.    
*Per chi non lo sapesse sono del semplice codice javascript, che però viene salvato tra i preferiti e viene eseguito nel momento si clicca sul link. * 

Nel mio caso ad esempio avevo bisogno di qualcosa per estrarre i link da una pagina, avevo inizialmente pensato ad una soluzione più complicata fino a quando mi sono ricordato dei bookmarklet e ne ho fatto fare uno  all'ai.

```javascript
javascript:(()=>{const links=[...document.querySelectorAll('a[href]')].map(a=>({testo:a.innerText.trim()||a.title||'(senza testo)',url:a.href}));const unique=[...new Map(links.map(x=>[x.url,x])).values()];const w=window.open('','_blank');if(!w){alert('Consenti i popup per visualizzare i link');return;}w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Link della pagina</title><style>body{font:14px Arial;padding:24px}li{margin:12px 0;overflow-wrap:anywhere}a{color:#06c}button{margin:10px 0;padding:8px}</style></head><body><h2>Link trovati: '+unique.length+'</h2><button onclick="navigator.clipboard.writeText([...document.querySelectorAll(\'li a\')].map(a=>a.href).join(\'\\n\'))">Copia tutti gli URL</button><ol>'+unique.map(x=>'<li>'+x.testo.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'<br><a target="_blank" href="'+x.url.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">'+x.url+'</a></li>').join('')+'</ol></body></html>');w.document.close();})();
```
1. Aggiungi un nuovo preferito nei segnalibri del browser.
2. Come nome metti "Estrai link".
3. Nel campo URL/indirizzo incolla tutto il codice qui sopra.
4. Salva.
5. Apri una qualsiasi pagina e clicca sul preferito.

Se ne cercate altri date un occhiata qua:  
[https://bookmarkbutton.com/bookmarklets](https://bookmarkbutton.com/bookmarklets/)  
[https://github.com/marcobiedermann/awesome-bookmarklets](https://github.com/marcobiedermann/awesome-bookmarklets)
