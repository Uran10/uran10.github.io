---
layout: default
title: About
---
<div class="card">
		<img src="assets/images/Immagine_about.jpg" alt="Roberto M. anni fa..." />
		<div class="content">
			<h2>Ciao...</h2>
			<p>
				<b>Sono</b> questo nella foto a sinistra (quello grande), mi chiamo Roberto M. (🚫privacy please) 
			</p>
			<div id="counter">Ho <b>46 anni</b>.</div>
			<p>
				Sono uno sviluppatore di soluzioni web in .net. 
			<br/>
				Non ho molto da dire di me stesso se non che ho una moglie, 2 figli e un gatto.<br> 
				<b>Vivo</b> nella provincia di Lodi anche se lavoro a Piacenza.
			</p>
			<p>
				I miei <b>hobby</b> sono fotografia, leggere libri <i>soprattutto di fantascienza</i> e manga di vario genere, netflix&chill e navigare il web in cerca di roba nerd.
			</p>
			<p>
				Ho aperto questo blog <b>perchè</b> ero annoiato/volevo uno spazio mio/volevo una valvola di sfogo/bat-caverna... 
				non lo so nemmeno io, ma a volte ho viglia di scrivere quello che trovo su internet o che ho letto o visto, 
				ma di cui difficilmente potrei parlarne in giro senza sembrare un pazzo.
			</p>
			<hr>
			<p>
				Foto: <a href="https://glass.photo/uranio">glass.photo</a><br>
				Reddit: <a href="https://www.reddit.com/user/uranio/">user/uranio/</a>
			</p>

    <script>
        // 1. IMPOSTA LA TUA DATA DI PARTENZA QUI (Anno, Mese-1, Giorno, Ore, Minuti, Secondi)
        // Nota: I mesi in JavaScript partono da 0 (0 = Gennaio, 1 = Febbraio, ecc.)
        const dataPartenza = new Date(1980, 8, 18, 0, 0, 0); 

        function aggiornaContatore() {
            const oraAttuale = new Date();
            
            // Calcolo iniziale della differenza di data
            let anni = oraAttuale.getFullYear() - dataPartenza.getFullYear();
            let mesi = oraAttuale.getMonth() - dataPartenza.getMonth();
            let giorni = oraAttuale.getDate() - dataPartenza.getDate();
            let ore = oraAttuale.getHours() - dataPartenza.getHours();
            let minuti = oraAttuale.getMinutes() - dataPartenza.getMinutes();
            let secondi = oraAttuale.getSeconds() - dataPartenza.getSeconds();

            // Gestione del prestito dei secondi
            if (secondi < 0) {
                secondi += 60;
                minuti--;
            }
            // Gestione del prestito dei minuti
            if (minuti < 0) {
                minuti += 60;
                ore--;
            }
            // Gestione del prestito delle ore
            if (ore < 0) {
                ore += 24;
                giorni--;
            }
            // Gestione del prestito dei giorni (tiene conto dei giorni effettivi del mese precedente)
            if (giorni < 0) {
                // Trova l'ultimo giorno del mese precedente
                const mesePrecedente = new Date(oraAttuale.getFullYear(), oraAttuale.getMonth(), 0);
                giorni += mesePrecedente.getDate();
                mesi--;
            }
            // Gestione del prestito dei mesi
            if (mesi < 0) {
                mesi += 12;
                anni--;
            }

            // Formattazione del testo da mostrare nella pagina
            document.getElementById('counter').innerHTML = 
                `Ho esattamente <b>${anni} anni</b>, ${mesi} mesi, ${giorni} giorni, <br>` +
                `${ore} ore, ${minuti} minuti e ${secondi} secondi`;
        }

        // Avvia il contatore subito all'apertura della pagina
        aggiornaContatore();
        
        // Aggiorna il contatore ogni secondo (1000 millisecondi)
        setInterval(aggiornaContatore, 1000);
    </script>
		</div>
</div>
<hr>
<div class="content">
<h3>Sito</h3>
<p>Sviluppato in Jekyll, il sorgente lo potete trovare qua <a href="https://github.com/Uran10/uran10.github.io/">Github</a><br>
Qua trovate un <a href="https://uran10.github.io/sitemap.xml">Sitemap</a> [<a href="https://www.sitemaps.org/it/"><b>?</b></a>]<br>
Attualmente il blog contiene {{ site.posts.size }} post, il primo è stato inserito il {{ site.posts.first.date | date: "%d/%m/%Y" }}</p>
</div>
<hr>
<div class="content">
<h3>Privacy</h3>
<p>Il sito ha un pixel traker, per tracciare le visite, L'ip è <i>grossolanamente criptato</i>, nel senso che lo salvo con l'ultima parte azzerata, riesco a capire da dove arrivate ma non l'indirizzo IP preciso.<br>
Nel caso siate curiosi, potete leggere il codice direttamente dal repository del sito,<br>cartella 
<a href="https://github.com/Uran10/uran10.github.io/tree/main/php">/php</a></p>
</div>
<hr>
<div class="content">
<h3>AI</h3>
<p>L'AI (*aha artificial inteligence*) per me è uno strumento, non sono contrario al suo utilizzo, forse mi ruberà il lavoro (molto probabile) ma è qua e sarebbe stupido non usarla.<br>
Non ho attualmente dei post fatti in L'AI, ma alcune parti del sito sono state fatte con il suo aiuto, soprattutto gli script PHP e la sezione app.</p>
</div>