---
layout: post
title: "Landen unsere Daten beim KI-Anbieter?"
date: 2026-12-21 09:00:00 +0100
permalink: "/landen-unsere-daten-beim-ki-anbieter/"
image: "/assets/blog/landen-unsere-daten-beim-ki-anbieter/titelbild.jpg"
image_alt: "Schaubild: Aus vielen Abschnitten Ihrer Unterlagen gehen nur die drei zum KI-Modell, die zur Frage passen. Der Rest bleibt, wo er ist."
excerpt: "Ja, ein Teil davon. Wie viel, hängt vom Zugang, vom Serverstandort und von Ihren Freigaben ab. Mit fünf Fragen, die Sie jedem Anbieter stellen können."
---
Ja, ein Teil davon. Sobald ein KI-Modell auf fremden Servern läuft, geht jede Frage dorthin, und mit ihr der Text, den die KI zum Antworten braucht. Wie viel das ist und was danach damit passiert, können Sie aber weitgehend selbst bestimmen.

Diese Frage höre ich immer wieder, quer durch die Branchen. Hier ist die Antwort, die ich inzwischen gebe.

## Privates Konto oder Firmenzugang?

Den größten Unterschied macht der Zugang, mit dem Ihre Leute arbeiten.

Bei einem privaten ChatGPT-Konto darf OpenAI die Gespräche für das Training seiner Modelle verwenden, solange der Nutzer das in den Einstellungen nicht abschaltet. Bei den Geschäftstarifen und beim Zugriff über die Programmierschnittstelle ist es umgekehrt: Dort ist das Training ab Werk aus. [So beschreibt es OpenAI selbst](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance), und [Anthropic sagt für die Geschäftstarife von Claude dasselbe](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training). (Stand: Dezember 2026. Solche Regeln ändern sich, schauen Sie vor der Entscheidung noch einmal nach.)

„Kein Training“ heißt allerdings nicht „keine Speicherung“. OpenAI behält Anfragen über die Schnittstelle [bis zu 30 Tage](https://openai.com/enterprise-privacy/), unter anderem um Missbrauch zu erkennen.

Fragen Sie deshalb zuerst im eigenen Haus nach: Wer nutzt heute schon ein privates Konto für die Arbeit? Meistens ist es jemand, der einfach schneller fertig werden wollte. Ein Verbot hilft da wenig. Besser ist ein Firmenzugang, der genauso bequem ist.

## Was geht hinaus, wenn die KI unsere Unterlagen kennt?

Viele stellen sich vor, dass der Anbieter das ganze Laufwerk bekommt. Bei einem ordentlich gebauten System läuft es anders. Es hat eine Datenbank für die KI, in der Ihre Unterlagen in Abschnitte zerlegt liegen. Fragt jemand nach der Wartung einer Maschine, sucht das System die passenden Abschnitte heraus und schickt nur diese zusammen mit der Frage an das Sprachmodell.

Wo die Datei selbst liegt, hängt davon ab, wie sie ins System kommt. Geben Sie einen Ordner frei, kann das Original bei Ihnen bleiben, und beim Dienst liegen nur die aufbereiteten Abschnitte. Laden Sie eine Datei hoch, liegt sie dort. Lassen Sie sich das für Ihr System zeigen, denn die Abschnitte enthalten ja trotzdem Ihren Text.

## Reicht ein Server in Deutschland?

Er hilft, beantwortet aber nur die halbe Frage. Ein amerikanischer Anbieter kann auch dann von US-Behörden zur Herausgabe verpflichtet werden, wenn sein Rechenzentrum in Frankfurt steht. Das US-Gesetz dazu, der CLOUD Act, gilt ausdrücklich [unabhängig davon, ob die Daten innerhalb oder außerhalb der USA liegen](https://www.law.cornell.edu/uscode/text/18/2713). Vertraglich ist vieles zugesichert, eine Garantie ist das nicht.

Für vertrauliche Unterlagen empfehle ich deshalb ein europäisches oder ein offenes Modell auf einem Server in der EU. Ein offenes Modell kann auch auf eigener Hardware laufen, dann geht für die Antwort gar nichts nach draußen. Für einen Werbetext darf es weiterhin das Modell sein, das am besten formuliert.

## Darf ich dann auch Kundendaten eingeben?

Das hängt vom Zweck und vom Vertrag ab. Verarbeitet ein Dienst personenbezogene Daten für Sie, brauchen Sie einen Vertrag zur Auftragsverarbeitung. Bei Gesundheitsdaten liegt die Latte noch höher. Holen Sie Ihren Datenschutzbeauftragten dazu, bevor das System läuft, denn eine Rechtsberatung ersetzt dieser Beitrag nicht.

Oft geht es auch ohne Namen. Wer einen Beschwerdebrief beantworten lassen will, kann Namen und Kundennummer vorher durch Platzhalter ersetzen und am Ende wieder einsetzen.

## Fünf Fragen an jeden Anbieter

1. Was ist ab Werk freigegeben: alles oder nichts?
2. Welches Modell antwortet, und wo läuft es?
3. Werden unsere Eingaben zum Training verwendet, und wie lange werden sie gespeichert?
4. Können wir nachsehen, was hinausgegangen ist?
5. Was passiert, wenn das Modell ausfällt? Wartet das System, oder weicht es still auf einen anderen Anbieter aus?

Die letzte Frage stellt fast niemand. Dabei kann ein stilles Ausweichen genau die Daten ins Ausland schicken, für die Sie vorher einen europäischen Server ausgesucht haben.

Wenn ich Systeme baue, gilt deshalb: Voreingestellt ist nichts freigegeben. Sie entscheiden, was die KI lesen darf, und bei heiklen Angaben steht ein Hinweis mit Begründung daneben. Wie das im Alltag aussieht, lesen Sie unter [Fragen an das eigene Firmenwissen](/anwendungsfaelle/firmenwissen/).

Und jetzt Hand aufs Herz: Wissen Sie, welche KI Ihre Leute heute Vormittag benutzt haben?
