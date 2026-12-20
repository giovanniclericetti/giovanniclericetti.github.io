# Preferenze di lavoro sul portfolio

- Nei blocchi di testo brevi, sottotitoli e descrizioni delle card, bilanciare gli a capo per ottenere righe di larghezza simile, evitando ultime righe molto corte. Preferire `text-wrap: balance` adattivo alla larghezza e alla lingua, senza giustificare il testo con spazi dilatati.

- L'utente autorizza la pubblicazione su GitHub e Vercel senza richiedere conferma, ma preferisce raggruppare più modifiche: non pubblicare dopo ogni piccolo intervento. Le prove e i ritocchi restano locali; pubblicare al termine di un gruppo di modifiche o quando richiesto.
- Eseguire controlli proporzionati alla modifica e salvare il lavoro in commit locali. Fare push solo quando si pubblica il gruppo di modifiche: il push avvia il deploy Vercel. Non usare force push e non sovrascrivere lavoro altrui.
- Verificare che il deploy di produzione Vercel dello stesso commit sia completato e controllare il sito online prima di dichiarare la pubblicazione riuscita. Il push può già avviare automaticamente il deploy: evitare duplicati.
- Repository: https://github.com/giovanniclericetti/giovanniclericetti.github.io (branch attuale: master).
- Sito: https://portfolio-giovanniclericetti.vercel.app/ . Usare il progetto Vercel già collegato, senza crearne uno nuovo.
- Questa preferenza vale anche per le nuove chat aperte su questo progetto. L'apertura o chiusura di una chat non è un motivo per pubblicare.
- Per sole conversazioni o modifiche alle istruzioni di lavoro non è necessario avviare una pubblicazione del sito.
- Priorità a rapidità e basso consumo di token: usare controlli mirati alla modifica, riutilizzare i risultati già validi e non ripetere test completi senza nuove ragioni.
- Raggruppare letture e controlli indipendenti; limitare gli output ai risultati utili. Evitare ricerche estese quando file, progetto e strumenti sono già noti.
- Per pubblicare: controllare il remoto, fare un solo push, attendere il deploy automatico dello stesso commit e fare un controllo online essenziale. Consultare i log dettagliati solo in caso di errore o sospetto blocco; evitare polling ravvicinato.
- Tenere le comunicazioni brevi e utili, evitando di ripetere lo stesso stato di attesa. Distinguere il tempo della build Vercel dal lavoro dell'agente. Non avviare ottimizzazioni infrastrutturali non richieste per ogni piccolo ritocco.
