// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("TracciaCertificati");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("TracciaCertificati");
import { useState } from "react";
import { Button, Dialog, Badge, useTable, type CellProps } from "../floware";

export default function TracciaCertificati({ pageId, rowIndex, value }: CellProps) {__mk();
  const [aperto, setAperto] = useState(false);
  const table = useTable(pageId);
  const iTitolo = table ? table.column("Titolo") : -1;
  const riga = table ? table.rows[rowIndex] : null;
  const pertinente = riga && iTitolo >= 0 && riga[iTitolo] === "Regolamento per l’iter di rilascio dei certificati" && value === "Traccia esemplificativa";
  if (!pertinente) return <span>{value}</span>;
  return (
    <>
      <Button variant="link" onClick={() => (__mk(), setAperto(true))}>{value}</Button>
      {aperto && (
        <Dialog title="Traccia dimostrativa — Rilascio dei certificati" onClose={() => (__mk(), setAperto(false))} footer={<Button onClick={() => (__mk(), setAperto(false))}>Chiudi</Button>}>
          <div className="space-y-4 text-(--mk-text)">
            <Badge tone="neutral">Esempio non ufficiale</Badge>
            <p>Schema interamente dimostrativo per discutere l’organizzazione del procedimento. Non è un regolamento vigente, non ha valore normativo e non attesta la correttezza dei riferimenti presenti nella proposta.</p>
            <section className="space-y-2">
              <h3 className="font-semibold">Traccia del regolamento</h3>
              <p><strong>1. Oggetto e finalità.</strong> Descrivere le tipologie di certificati interessate e gli obiettivi di chiarezza, tracciabilità e uniformità del servizio.</p>
              <p><strong>2. Uffici e responsabilità.</strong> Individuare l’ufficio competente, il responsabile del procedimento e le attività dei soggetti coinvolti.</p>
              <p><strong>3. Presentazione della richiesta.</strong> Definire i canali ammessi, le informazioni necessarie e gli eventuali documenti a supporto, limitandoli a quanto pertinente.</p>
              <p><strong>4. Istruttoria.</strong> Descrivere la verifica della completezza e dei presupposti per il rilascio, nonché la gestione delle eventuali integrazioni.</p>
              <p><strong>5. Conclusione e consegna.</strong> Precisare come predisporre e controllare il certificato, comunicarne l’esito e procedere alla consegna con modalità adeguate.</p>
              <p><strong>6. Tempi, costi e tutele.</strong> Prevedere sezioni dedicate ai termini applicabili, agli eventuali oneri ed esenzioni e agli strumenti di tutela, da verificare prima della redazione definitiva.</p>
              <p><strong>7. Tracciabilità e conservazione.</strong> Definire la registrazione degli esiti, la conservazione degli atti e le misure di protezione dei dati secondo le regole applicabili.</p>
            </section>
            <section className="space-y-2">
              <h3 className="font-semibold">Passaggi principali del procedimento</h3>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Ricevere la richiesta e registrarne la data secondo le procedure dell’ente.</li>
                <li>Individuare l’ufficio competente e assegnare la pratica.</li>
                <li>Verificare completezza, legittimazione e presupposti del rilascio.</li>
                <li>Richiedere eventuali integrazioni, comunicando chiaramente le informazioni mancanti.</li>
                <li>Verificare gli eventuali oneri o le esenzioni applicabili.</li>
                <li>Predisporre il certificato e svolgere i controlli previsti; in caso di impedimenti, gestire la comunicazione dell’esito secondo la disciplina applicabile.</li>
                <li>Consegnare il documento con le modalità previste e registrare la conclusione della pratica.</li>
              </ol>
            </section>
            <p className="text-sm text-(--mk-muted)">Prima di utilizzare lo schema, far verificare agli uffici competenti riferimenti normativi, termini, competenze, costi e modalità operative. Qui non sono stabiliti termini o obblighi reali.</p>
          </div>
        </Dialog>
      )}
    </>
  );
}
