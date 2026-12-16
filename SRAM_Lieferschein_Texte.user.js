// ==UserScript==
// @name         SRAM Lieferschein Texte V3
// @namespace    https://sram.com
// @version      5.6.1
// @description  Text-Assistent für das SRAM B2B Service-Portal
// @author       SRAM STS
// @match        https://sramllcprodcf.cpp.cfapps.us10.hana.ondemand.com/*
// @match        https://b2b.sram.com/*
// @grant        none
// @all-frames   true
// @updateURL    https://raw.githubusercontent.com/cteuschler/sram-lieferschein-texte/main/SRAM_Lieferschein_Texte.user.js
// @downloadURL  https://raw.githubusercontent.com/cteuschler/sram-lieferschein-texte/main/SRAM_Lieferschein_Texte.user.js
// ==/UserScript==

// Hinweis zur Update-Politik:
// Auto-Update ist aktiv: Tampermonkey prueft die Adresse oben selbst,
// standardmaessig einmal taeglich, und ersetzt das Script ohne Zutun.
// Versionen werden dabei nicht nacheinander durchlaufen - wer laenger
// nicht da war, bekommt direkt die neueste Fassung.
// Der gelbe Banner im Panel bleibt zusaetzlich drin: er meldet eine neue
// Version sofort, bevor der taegliche Check laeuft, und erlaubt sie bei
// Bedarf von Hand zu holen.


(function() {
'use strict';

const DATA_DE = {"Federgabel": [{"id": "Federgabel_R38", "heading": "KVA Allgemein", "body": "Lieber Partner,\ndie Servicekosten für og. Gabel belaufen sich auf 140€ netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\n\nMit freundlichen Grüßen", "full": "KVA Allgemein\nLieber Partner,\ndie Servicekosten für og. Gabel belaufen sich auf 140€ netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\n\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R39", "heading": "Keine Garantie möglich: KVA", "body": "Lieber Partner,\nfür og. Gabel können wir keine kostenlose Instandsetzung anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service notwendig.\nDie Reparatur-/Servicekosten belaufen sich auf 140/110€ netto zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden, weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\n\nMit freundlichen Grüßen", "full": "Keine Garantie möglich: KVA\nLieber Partner,\nfür og. Gabel können wir keine kostenlose Instandsetzung anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service notwendig.\nDie Reparatur-/Servicekosten belaufen sich auf 140/110€ netto zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden, weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\n\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R40", "heading": "BRAIN Gabeln", "body": "Lieber Partner,\nwir könne bei dieser Gabel einen Service der Lufteinheit sowie des LowerLegs zu 90€ netto + 6,50€ Versandkosten anbieten.\nFür eine Prüfung bzw. dem Service inklusive der Brain Komponente kontaktiert bitte den Specialized Service.", "full": "BRAIN Gabeln\nLieber Partner,\nwir könne bei dieser Gabel einen Service der Lufteinheit sowie des LowerLegs zu 90€ netto + 6,50€ Versandkosten anbieten.\nFür eine Prüfung bzw. dem Service inklusive der Brain Komponente kontaktiert bitte den Specialized Service.", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R41", "heading": "KVA Anfragen bei Serviceauftrag", "body": "Hallo,\noben rechts unter \"User Guide\" findet ihr eine Auflistung der Servicepreise.\nSollten nicht inbegriffene Teile getauscht werden müssen, senden wir euch etsprechend einen separaten KVA über unser Service Portal zu.", "full": "KVA Anfragen bei Serviceauftrag\nHallo,\noben rechts unter \"User Guide\" findet ihr eine Auflistung der Servicepreise.\nSollten nicht inbegriffene Teile getauscht werden müssen, senden wir euch etsprechend einen separaten KVA über unser Service Portal zu.", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R42", "heading": "KVA Service - herstellerfremde Schmierstoffe", "body": "An diesem Produkt wurde ein Service mit herstellerfremden Ölen und Fetten durchgeführt. Diese beeinflussen dass Fahrverhalten und die Dämpfungseigenschaften des Produkts.\nDa wir keine Garantie für unser Produkt übernehmen, wenn fremde Schmierstoffe verwendet wurden, müssen wir an der Stelle einen kostenpflichtigen Service berechnen.\nDie Reparatur-/Servicekosten belaufen sich auf 140/110€ netto zzgl. 6,50 € Versandkosten.", "full": "KVA Service - herstellerfremde Schmierstoffe\nAn diesem Produkt wurde ein Service mit herstellerfremden Ölen und Fetten durchgeführt. Diese beeinflussen dass Fahrverhalten und die Dämpfungseigenschaften des Produkts.\nDa wir keine Garantie für unser Produkt übernehmen, wenn fremde Schmierstoffe verwendet wurden, müssen wir an der Stelle einen kostenpflichtigen Service berechnen.\nDie Reparatur-/Servicekosten belaufen sich auf 140/110€ netto zzgl. 6,50 € Versandkosten.", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R43", "heading": "Erinnerung 24h Frist", "body": "Lieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "full": "Erinnerung 24h Frist\nLieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R44", "heading": "Rücksendung auf Kundenwunsch", "body": "Produkt nach KVA auf Kundenwunsch unbearbeitet zurück.", "full": "Rücksendung auf Kundenwunsch\nProdukt nach KVA auf Kundenwunsch unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R45", "heading": "Rücksendung keine Rückmeldung auf KVA oder Anfrage", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "full": "Rücksendung keine Rückmeldung auf KVA oder Anfrage\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R46", "heading": "Rücksendung demontierter Bauteile - Sicherheitsrisiko", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Gabel unbearbeitet zurück.\nDie Bauteile sind demontiert, da sich durch das Fehlerbild ein Sicherheitsrisiko gebildet hat. (Risiko benennen)\nDas Produkt ist unfahrbar. Wir raten von der Nutzung ab.", "full": "Rücksendung demontierter Bauteile - Sicherheitsrisiko\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Gabel unbearbeitet zurück.\nDie Bauteile sind demontiert, da sich durch das Fehlerbild ein Sicherheitsrisiko gebildet hat. (Risiko benennen)\nDas Produkt ist unfahrbar. Wir raten von der Nutzung ab.", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R47", "heading": "Rücksendung demontierter Bauteile - gleiches Fehlerbild", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Gabel unbearbeitet zurück.\nDie Bauteile sind demontiert, da das Fehlerbild eine einwandfreie Nutzung nicht zulässt. (Fehler beschreiben)", "full": "Rücksendung demontierter Bauteile - gleiches Fehlerbild\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Gabel unbearbeitet zurück.\nDie Bauteile sind demontiert, da das Fehlerbild eine einwandfreie Nutzung nicht zulässt. (Fehler beschreiben)", "type": "KVA und Rücksendung"}, {"id": "Federgabel_R18", "heading": "RECALL", "body": "FS ZEB\nGabel im Rahmen des Recall geprüft. \nDie Gabel wurde zur Nutzung freigegeben.\n\nWir wünschen allzeit gute Fahrt und Happy Trails!", "full": "RECALL\nFS ZEB\nGabel im Rahmen des Recall geprüft. \nDie Gabel wurde zur Nutzung freigegeben.\n\nWir wünschen allzeit gute Fahrt und Happy Trails!", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R20", "heading": "Allgemeine Garantie/ Kulanzrep.", "body": "Federgabel im Rahmen der Garantie / Kulanz instandgesetzt.\nBauteil X getauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Allgemeine Garantie/ Kulanzrep.\nFedergabel im Rahmen der Garantie / Kulanz instandgesetzt.\nBauteil X getauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R21", "heading": "Stauabstreifer", "body": "Staubabstreifer und Schaumstoffringe im Rahmen der Kulanz ausgetauscht. Federgabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion. (Konus/ Achse anbei zurück. Bitte ohne Zubehör einsenden)", "full": "Stauabstreifer\nStaubabstreifer und Schaumstoffringe im Rahmen der Kulanz ausgetauscht. Federgabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion. (Konus/ Achse anbei zurück. Bitte ohne Zubehör einsenden)", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R22", "heading": "Lufteinheit", "body": "Lufteinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Lufteinheit\nLufteinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R23", "heading": "Luftkammerdichtungen", "body": "Alle Dichtungen der Lufteinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Luftkammerdichtungen\nAlle Dichtungen der Lufteinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R24", "heading": "Dämpfungseinheit", "body": "Dämpfungseinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nFedergabel frisch geschmiert und alle Funktionen geprüft.Leichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Dämpfungseinheit\nDämpfungseinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nFedergabel frisch geschmiert und alle Funktionen geprüft.Leichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R25", "heading": "Dämpfungseinheit RaceDay2 Upgrade", "body": "Dämpfungseinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nUpgrade auf RaceDay2 Charger verbaut.\nFedergabel frisch geschmiert und alle Funktionen geprüft.", "full": "Dämpfungseinheit RaceDay2 Upgrade\nDämpfungseinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nUpgrade auf RaceDay2 Charger verbaut.\nFedergabel frisch geschmiert und alle Funktionen geprüft.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R26", "heading": "Dämpfungseinheit Charger 3.1 Upgrade", "body": "Dämpfungseinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nUpgrade auf Charger 3.1  verbaut.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Dämpfungseinheit Charger 3.1 Upgrade\nDämpfungseinheit im Rahmen der Garantie/ Kulanz ausgetauscht.\nUpgrade auf Charger 3.1  verbaut.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R27", "heading": "CSU Austausch", "body": "CSU (Standrohreinheit) im Rahmen der Garantie ausgetauscht.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\n(Gabelkonus liegt bei. Bitte ohne Zubehör einsenden.)", "full": "CSU Austausch\nCSU (Standrohreinheit) im Rahmen der Garantie ausgetauscht.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\n(Gabelkonus liegt bei. Bitte ohne Zubehör einsenden.)", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R28", "heading": "Knock Block CSU Tausch und Rücksendung", "body": "CSU (Standrohreinheit) im Rahmen der Garantie ausgetauscht.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nDie alte CSU liegt auf Grund des montierten Knock Blocks, welcher von uns nicht zerstörungsfrei entfernt werden kann, dem Paket bei. Die CSU wurde von uns so bearbeitet, dass diese nicht mehr montiert werden kann.", "full": "Knock Block CSU Tausch und Rücksendung\nCSU (Standrohreinheit) im Rahmen der Garantie ausgetauscht.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nDie alte CSU liegt auf Grund des montierten Knock Blocks, welcher von uns nicht zerstörungsfrei entfernt werden kann, dem Paket bei. Die CSU wurde von uns so bearbeitet, dass diese nicht mehr montiert werden kann.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R29", "heading": "LowerLeg", "body": "LowerLeg im Rahmen der Garantie ausgetauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "LowerLeg\nLowerLeg im Rahmen der Garantie ausgetauscht.\nStaubdichtungen und Schaumstoffringe erneuert.\nFedergabel frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Federgabel_R2", "heading": "Full Service", "body": "Kostenpflichtigen Gabelservice durchgeführt.\nGabel zerlegt, gereinigt sowie auf Beschädigungen kontrolliert.\nSämtliche Dichtungen, Schaumstoffringe, Öle, sowie Schmierstoffe erneuert.\n(verbautes Ersatzteil im Rahmen der Kulanz/Garantie ausgetauscht. / verbautes Ersatzteil kostenpflichtig ausgetauscht)\nAlle Funktionen der Federgabel geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Full Service\nKostenpflichtigen Gabelservice durchgeführt.\nGabel zerlegt, gereinigt sowie auf Beschädigungen kontrolliert.\nSämtliche Dichtungen, Schaumstoffringe, Öle, sowie Schmierstoffe erneuert.\n(verbautes Ersatzteil im Rahmen der Kulanz/Garantie ausgetauscht. / verbautes Ersatzteil kostenpflichtig ausgetauscht)\nAlle Funktionen der Federgabel geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Service"}, {"id": "Federgabel_R3", "heading": "RS RS1/SID XX kostenpflichtiger Service", "body": "Kostenpflichtigen Gabelservice durchgeführt.\nGabel zerlegt, gereinigt sowie auf Beschädigungen kontrolliert.\nSämtliche Dichtungen, Schaumstoffringe, Öle, sowie Schmierstoffe erneuert.\nXLOC Hebel und Leitung geprüft und entlüftet.\nAlle Funktionen der Federgabel geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "RS RS1/SID XX kostenpflichtiger Service\nKostenpflichtigen Gabelservice durchgeführt.\nGabel zerlegt, gereinigt sowie auf Beschädigungen kontrolliert.\nSämtliche Dichtungen, Schaumstoffringe, Öle, sowie Schmierstoffe erneuert.\nXLOC Hebel und Leitung geprüft und entlüftet.\nAlle Funktionen der Federgabel geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Service"}, {"id": "Federgabel_R4", "heading": "Full Service Brain", "body": "Kostenpflichtigen Service der Luifteinheit sowie des Gabelunterteils durchgeführt.\nBitte beachtet, dass die Brain Einheit nur durch Specialized bearbeitet werden.\nEine einwandfreie Funktion der Dämpfung können wir nicht gewährleisten, wir empfehlen daher einen Service der Komponente bei Specialized durchführen zu lassen.\nGabel zerlegt, gereinigt sowie auf Beschädigungen kontrolliert.\nLuftkammerdichtungen, Staubdichtungen, Schaumstoffringe, sowie Schmierstoffe erneuert.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Full Service Brain\nKostenpflichtigen Service der Luifteinheit sowie des Gabelunterteils durchgeführt.\nBitte beachtet, dass die Brain Einheit nur durch Specialized bearbeitet werden.\nEine einwandfreie Funktion der Dämpfung können wir nicht gewährleisten, wir empfehlen daher einen Service der Komponente bei Specialized durchführen zu lassen.\nGabel zerlegt, gereinigt sowie auf Beschädigungen kontrolliert.\nLuftkammerdichtungen, Staubdichtungen, Schaumstoffringe, sowie Schmierstoffe erneuert.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Service"}, {"id": "Federgabel_R5", "heading": "Keine Mängel feststellbar", "body": "Federgabel geprüft.\nEs sind keine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.", "full": "Keine Mängel feststellbar\nFedergabel geprüft.\nEs sind keine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.", "type": "Kein Mängel feststellbar"}, {"id": "Federgabel_R6", "heading": "Remotehebel", "body": "Die von euch reklamierte Federgabel wurde überprüft.\nEs sind keine Mängel feststellbar.\nEs muss sichergestellt sein, dass ein kompatibler Remotehebel verbaut ist.\nEbenso darf der Zug bei der Montage nicht vorgespannt werden.", "full": "Remotehebel\nDie von euch reklamierte Federgabel wurde überprüft.\nEs sind keine Mängel feststellbar.\nEs muss sichergestellt sein, dass ein kompatibler Remotehebel verbaut ist.\nEbenso darf der Zug bei der Montage nicht vorgespannt werden.", "type": "Kein Mängel feststellbar"}, {"id": "Federgabel_R7", "heading": "Ölgeräusche", "body": "Die von euch reklamierte Federgabel wurde überprüft.\nEs sind keine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEine Geräuschbildung der Dämpfungselemente ist aufgrund des Ölflusses normal und variiert je nach Version und Einstellung.", "full": "Ölgeräusche\nDie von euch reklamierte Federgabel wurde überprüft.\nEs sind keine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEine Geräuschbildung der Dämpfungselemente ist aufgrund des Ölflusses normal und variiert je nach Version und Einstellung.", "type": "Kein Mängel feststellbar"}, {"id": "Federgabel_R8", "heading": "Lockout Funktion", "body": "Die von euch reklamierte Federgabel wurde überprüft.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEs ist kein Defekt feststellbar.\nUnsere Lockout Systeme sperren die Gabel bewusst nicht zu 100% .\nVielmehr wird die Gabel bei langsamen Schlägen oder Gewichtsverlagerung, wie sie im Wiegetritt auftreten\nam Einfedern gehemmt.\nSchnelle und starke Stöße, wie sie durch Schlaglöcher oder Wurzeln/ Steine entstehen, werden gedämpft.\nUnsere MTB Federgabeln sind für Fahrten im Gelände konzipiert.", "full": "Lockout Funktion\nDie von euch reklamierte Federgabel wurde überprüft.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEs ist kein Defekt feststellbar.\nUnsere Lockout Systeme sperren die Gabel bewusst nicht zu 100% .\nVielmehr wird die Gabel bei langsamen Schlägen oder Gewichtsverlagerung, wie sie im Wiegetritt auftreten\nam Einfedern gehemmt.\nSchnelle und starke Stöße, wie sie durch Schlaglöcher oder Wurzeln/ Steine entstehen, werden gedämpft.\nUnsere MTB Federgabeln sind für Fahrten im Gelände konzipiert.", "type": "Kein Mängel feststellbar"}, {"id": "Federgabel_R9", "heading": "Select Charger RC Dämpfung", "body": "Die von eruch reklamierte Federgabel wurde überprüft.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEs ist kein Defekt feststellbar.\nBei den Select/Select+ Modellen mit Charger RC handelt es sich um eine Dämpfung, welche eine LowSpeed Compression/ Druckstufe besitzt, diese wird verwendet, um die Charakteristik in der Federgabel anpassen zu können und stellt keinen Lockout dar.", "full": "Select Charger RC Dämpfung\nDie von eruch reklamierte Federgabel wurde überprüft.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEs ist kein Defekt feststellbar.\nBei den Select/Select+ Modellen mit Charger RC handelt es sich um eine Dämpfung, welche eine LowSpeed Compression/ Druckstufe besitzt, diese wird verwendet, um die Charakteristik in der Federgabel anpassen zu können und stellt keinen Lockout dar.", "type": "Kein Mängel feststellbar"}, {"id": "Federgabel_R10", "heading": "DEBON AIR- zu wenig Federweg", "body": "Aufgrund der vergrößerten Luftkammer des Debon-Air Systems wird das Losbrechmoment der Federgabel soweit herabgesetzt, dass bereits das Eigengewicht des Fahrrades ausreichend ist um diese einfedern zu lassen.\nDies variiert je nach Luftdruck.\nNur dadurch kann das sensible Ansprechverhalten gewährleistet werden.", "full": "DEBON AIR- zu wenig Federweg\nAufgrund der vergrößerten Luftkammer des Debon-Air Systems wird das Losbrechmoment der Federgabel soweit herabgesetzt, dass bereits das Eigengewicht des Fahrrades ausreichend ist um diese einfedern zu lassen.\nDies variiert je nach Luftdruck.\nNur dadurch kann das sensible Ansprechverhalten gewährleistet werden.", "type": "Kein Mängel feststellbar"}, {"id": "Federgabel_R11", "heading": "Buchsenspiel", "body": "Buchsen auf übermäßiges Spiel geprüft.\nKein Defekt feststellbar, Buchsenspiel innerhalb der gewünschten Toleranz.\nEin ordnungsgemäßes Buchsenspiel ist unerlässlich, um die Funktion der Gabel im Fahrbetrieb zu gewährleisten.\nTauchrohre frisch geschmiert und alle Funktionen der Federgabel geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Buchsenspiel\nBuchsen auf übermäßiges Spiel geprüft.\nKein Defekt feststellbar, Buchsenspiel innerhalb der gewünschten Toleranz.\nEin ordnungsgemäßes Buchsenspiel ist unerlässlich, um die Funktion der Gabel im Fahrbetrieb zu gewährleisten.\nTauchrohre frisch geschmiert und alle Funktionen der Federgabel geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Kein Mängel feststellbar"}, {"id": "Federgabel_R12", "heading": "Schnellspanner locker gefahren", "body": "Der bemängelte Schaden an der Federgabel resultiert aus einem locker gefahrenem Schnellspanner.\nEs wurden eindeutige Spuren an beiden Ausfallenden festgestellt.\nEin Materialfehler ist auszuschließen.\nHier ist leider kein Garantie- oder Kulanzaustausch möglich.", "full": "Schnellspanner locker gefahren\nDer bemängelte Schaden an der Federgabel resultiert aus einem locker gefahrenem Schnellspanner.\nEs wurden eindeutige Spuren an beiden Ausfallenden festgestellt.\nEin Materialfehler ist auszuschließen.\nHier ist leider kein Garantie- oder Kulanzaustausch möglich.", "type": "Unbearbeitet zurück"}, {"id": "Federgabel_R13", "heading": "Korrosion am Standrohr", "body": "Gabel wurde geprüft.\nDer bemängelte Schaden ist auf mangelnde Pflege zurückzuführen, es handelt sich um keinen Produktmangel.\nBitte beachtet, dass lt.Wartungsanleitung eine Reinigung der Standrohre nach jeder Fahrt empfohlen wird.\nEin Ersatz bzw. eine Reparatur im Rahmen der Garantie oder Kulanz ist nicht möglich.\nGabel unbearbeitet zurück.", "full": "Korrosion am Standrohr\nGabel wurde geprüft.\nDer bemängelte Schaden ist auf mangelnde Pflege zurückzuführen, es handelt sich um keinen Produktmangel.\nBitte beachtet, dass lt.Wartungsanleitung eine Reinigung der Standrohre nach jeder Fahrt empfohlen wird.\nEin Ersatz bzw. eine Reparatur im Rahmen der Garantie oder Kulanz ist nicht möglich.\nGabel unbearbeitet zurück.", "type": "Unbearbeitet zurück"}, {"id": "Federgabel_R14", "heading": "Defekte Oberfläche RS RS1", "body": "Bei der Bearbeitung der von euch eingesandten RS-1 Federgabel haben wir Schäden am linken Gabelholm festgestellt.\nDie Carbonstruktur ist durch die reibende Bremsleitung bereits so stark beschädigt, dass wir von einer weiteren Nutzung der Gabel abraten.\nEine derart starke Schwächung der Struktur kann einen Bruch der Federgabel und somit einen Sturz mit ggf. schweren Verletzungen zur Folge haben.\nIn unserer Bedienungsanleitung weisen wir darauf hin, dass der Schutzaufkleber stets angebracht werden muss.", "full": "Defekte Oberfläche RS RS1\nBei der Bearbeitung der von euch eingesandten RS-1 Federgabel haben wir Schäden am linken Gabelholm festgestellt.\nDie Carbonstruktur ist durch die reibende Bremsleitung bereits so stark beschädigt, dass wir von einer weiteren Nutzung der Gabel abraten.\nEine derart starke Schwächung der Struktur kann einen Bruch der Federgabel und somit einen Sturz mit ggf. schweren Verletzungen zur Folge haben.\nIn unserer Bedienungsanleitung weisen wir darauf hin, dass der Schutzaufkleber stets angebracht werden muss.", "type": "Unbearbeitet zurück"}, {"id": "Federgabel_R15", "heading": "Specialized Fenderaufnahme defekt", "body": "Die og. Gabel wird unbearbeitet zurück gesandt.\nEs handelt sich um eine spezifische Specialized Gabel, welche einen Montagefehler an der Aufnahme für die Fender Bolts aufweist.\nAnbei das Tech Bulletin von Specialized mit näheren Infos dazu.\nZur Bearbeitung/ Austausch der Federgabel, wenden Sie sich bitte an ihren Specialized Kontakt.", "full": "Specialized Fenderaufnahme defekt\nDie og. Gabel wird unbearbeitet zurück gesandt.\nEs handelt sich um eine spezifische Specialized Gabel, welche einen Montagefehler an der Aufnahme für die Fender Bolts aufweist.\nAnbei das Tech Bulletin von Specialized mit näheren Infos dazu.\nZur Bearbeitung/ Austausch der Federgabel, wenden Sie sich bitte an ihren Specialized Kontakt.", "type": "Unbearbeitet zurück"}, {"id": "Federgabel_R16", "heading": "Unfallschaden/Totalschaden", "body": "Die Federgabel muss komplett ausgetauscht werden, da die Beschädigung einen Totalschaden darstellt.Eine Prüfung über den Hersteller (Rock Shox) ist hier nicht möglich.\nDurch den Unfall können Haarrisse im Material oder andere nicht offensichtliche Beschädigungen vorliegen, welche zu Stürzen, Verletzungen oder Schlimmeren führen können.\nSollte das Produkt dennoch, entgegen unserer Empfehlung, weiterhin benutzt werden ist der\nHersteller von jeglicher Haftung und/oder Gewährleistung auszuschließen.", "full": "Unfallschaden/Totalschaden\nDie Federgabel muss komplett ausgetauscht werden, da die Beschädigung einen Totalschaden darstellt.Eine Prüfung über den Hersteller (Rock Shox) ist hier nicht möglich.\nDurch den Unfall können Haarrisse im Material oder andere nicht offensichtliche Beschädigungen vorliegen, welche zu Stürzen, Verletzungen oder Schlimmeren führen können.\nSollte das Produkt dennoch, entgegen unserer Empfehlung, weiterhin benutzt werden ist der\nHersteller von jeglicher Haftung und/oder Gewährleistung auszuschließen.", "type": "Unbearbeitet zurück"}, {"id": "Federgabel_R17", "heading": "Brain Produkt unbearbeitet zurück", "body": "Eine Abwicklung aller Brain Produkte ist nur durch den Service von Specialized direkt möglich.\nProdukt unbearbeitet  zurück.", "full": "Brain Produkt unbearbeitet zurück\nEine Abwicklung aller Brain Produkte ist nur durch den Service von Specialized direkt möglich.\nProdukt unbearbeitet  zurück.", "type": "Unbearbeitet zurück"}, {"id": "Federgabel_R19", "heading": "Kein Support mehr", "body": "Da für diese Gabel keine Ersatzteile mehr hergestellt werden, kann durch den STS leider kein Service/Reparatur mehr angeboten werden.\nEine Anfrage bei unseren Großhändlern könnte evtl. noch zum Erfolg führen.", "full": "Kein Support mehr\nDa für diese Gabel keine Ersatzteile mehr hergestellt werden, kann durch den STS leider kein Service/Reparatur mehr angeboten werden.\nEine Anfrage bei unseren Großhändlern könnte evtl. noch zum Erfolg führen.", "type": "Unbearbeitet zurück"}, {"id": "Federgabel_R30", "heading": "Nicht-Verwendung Carbonpaste", "body": "HINWEIS: Dem Kunden sollte dringend davon abgeraten werden, Carbon-Montagepaste am eingesandten Produkt zu verwenden. Dies verursacht Materialabrieb und Geräusche durch die in der Paste enthaltenen Partikel. Montagepaste sollte nur an Komponenten verwendet werden, welche auf Reibung (Klemmung) montiert werden. In sich bewegende Teile (Lager, Achsen, Steuersatz, alle Arten von Gewinden...) werden damit nicht eingefettet!", "full": "Nicht-Verwendung Carbonpaste\nHINWEIS: Dem Kunden sollte dringend davon abgeraten werden, Carbon-Montagepaste am eingesandten Produkt zu verwenden. Dies verursacht Materialabrieb und Geräusche durch die in der Paste enthaltenen Partikel. Montagepaste sollte nur an Komponenten verwendet werden, welche auf Reibung (Klemmung) montiert werden. In sich bewegende Teile (Lager, Achsen, Steuersatz, alle Arten von Gewinden...) werden damit nicht eingefettet!", "type": "Hinweise"}, {"id": "Federgabel_R31", "heading": "Bremsaufnahme", "body": "Die Bremsaufnahme des Lower Leg ist am Gewinde beschädigt. Es handelt sich um keinen Produktmangel, sondern einen Einfluss äußerer Krafteinwirkung.\nDie Schraubengewinde müssen gemäß der Anleitung mit einem Drehmoment von 9,5Nm mindestens 9 bis 13 mm im Gewinde der Gabel oder des Rahmens fassen, wenn ein Bremssattel mit oder ohne Adapter oder Distanzstücke montiert wird. Wenn mit Schrauben gefahren wird, deren Gewinde nicht ausreichend fasst, können sich die Bremsen vom Fahrrad lösen. Zudem wird durch den lockeren Sitz der Schraube das Gewinde beschädigt. Auch zu hohes Drehmoment beschädigt die Gabel. Zu hohes Drehmoment + Scherkraft durch Rotationsrichtung können dazu führen, dass die Bremssattelaufnahme weg bricht.", "full": "Bremsaufnahme\nDie Bremsaufnahme des Lower Leg ist am Gewinde beschädigt. Es handelt sich um keinen Produktmangel, sondern einen Einfluss äußerer Krafteinwirkung.\nDie Schraubengewinde müssen gemäß der Anleitung mit einem Drehmoment von 9,5Nm mindestens 9 bis 13 mm im Gewinde der Gabel oder des Rahmens fassen, wenn ein Bremssattel mit oder ohne Adapter oder Distanzstücke montiert wird. Wenn mit Schrauben gefahren wird, deren Gewinde nicht ausreichend fasst, können sich die Bremsen vom Fahrrad lösen. Zudem wird durch den lockeren Sitz der Schraube das Gewinde beschädigt. Auch zu hohes Drehmoment beschädigt die Gabel. Zu hohes Drehmoment + Scherkraft durch Rotationsrichtung können dazu führen, dass die Bremssattelaufnahme weg bricht.", "type": "Hinweise"}, {"id": "Federgabel_R32", "heading": "Luftausgleich", "body": "Achtung bei Neubefüllung / Setup sollte die Gabel für einen Luftausgleich einige Male über den Dimpel durchgefedert werden.", "full": "Luftausgleich\nAchtung bei Neubefüllung / Setup sollte die Gabel für einen Luftausgleich einige Male über den Dimpel durchgefedert werden.", "type": "Hinweise"}, {"id": "Federgabel_R33", "heading": "Lieferverzögerung", "body": "Lieber Partner,\ndie voraussichtliche Verfügbarkeit liegt derzeit in KWxx.\nWir bemühen uns natürlich dies möglichst zu beschleunigen.", "full": "Lieferverzögerung\nLieber Partner,\ndie voraussichtliche Verfügbarkeit liegt derzeit in KWxx.\nWir bemühen uns natürlich dies möglichst zu beschleunigen.", "type": "Hinweise"}, {"id": "Federgabel_R34", "heading": "Lieferverzögerung CQF Order", "body": "Lieber Partner,\nwir müssen das Produkt in Taiwan bestellen, weshalb die Bearbeitung des Auftrags länger dauert als gewohnt. Wir bemühen uns natürlich dies möglichst zu beschleunigen, rechnen aber mit einer Lieferzeit von 4-6 Wochen.\nVielen Dank für euer Verständnis und eure Geduld.", "full": "Lieferverzögerung CQF Order\nLieber Partner,\nwir müssen das Produkt in Taiwan bestellen, weshalb die Bearbeitung des Auftrags länger dauert als gewohnt. Wir bemühen uns natürlich dies möglichst zu beschleunigen, rechnen aber mit einer Lieferzeit von 4-6 Wochen.\nVielen Dank für euer Verständnis und eure Geduld.", "type": "Hinweise"}, {"id": "Federgabel_R35", "heading": "Kratzer CSU", "body": "Kratzer auf der Standrohreinheit verkürzen ggf. die Wartungsintervalle der Gabel.", "full": "Kratzer CSU\nKratzer auf der Standrohreinheit verkürzen ggf. die Wartungsintervalle der Gabel.", "type": "Hinweise"}, {"id": "Federgabel_R36", "heading": "Zubehör", "body": "Das Zubehör (Achse, Konus) liegt der Rücklieferung bei - BITTE SENDEN SIE DIE PRODUKTE GENERELL OHNE ZUBEHÖR EIN", "full": "Zubehör\nDas Zubehör (Achse, Konus) liegt der Rücklieferung bei - BITTE SENDEN SIE DIE PRODUKTE GENERELL OHNE ZUBEHÖR EIN", "type": "Hinweise"}, {"id": "Federgabel_R37", "heading": "Wartungsintervalle u. Fachpersonal", "body": "Um Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin Zudem sollten alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "full": "Wartungsintervalle u. Fachpersonal\nUm Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin Zudem sollten alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "type": "Hinweise"}], "Dämpfer": [{"id": "Dmpfer_R74", "heading": "KVA Allgemein", "body": "Lieber Partner,\ndie Servicekosten für og. Dämpfer belaufen sich auf 110/140€ netto zzgl. 6,50€ Versandkosten.Um eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA Allgemein\nLieber Partner,\ndie Servicekosten für og. Dämpfer belaufen sich auf 110/140€ netto zzgl. 6,50€ Versandkosten.Um eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R75", "heading": "Keine Garantie möglich: KVA", "body": "Lieber Partner,\nfür og. Dämpfer können wir keine kostenlose Instandsetzung anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service notwendig.\nDie Reparatur-/Servicekosten belaufen sich auf 110/140€ netto zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden, weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "Keine Garantie möglich: KVA\nLieber Partner,\nfür og. Dämpfer können wir keine kostenlose Instandsetzung anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service notwendig.\nDie Reparatur-/Servicekosten belaufen sich auf 110/140€ netto zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden, weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R76", "heading": "Service RockShox inkl. Body", "body": "Lieber Partner\nder og. Dämpfer benötigt neben dem Service einen neuen Body (Lauffläche), da dieser beschädigt ist.\nDie Reparatur-/Servicekosten für den Dämpfer belaufen sich inkl. neuem Body auf netto 138/168€, zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden, weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "full": "Service RockShox inkl. Body\nLieber Partner\nder og. Dämpfer benötigt neben dem Service einen neuen Body (Lauffläche), da dieser beschädigt ist.\nDie Reparatur-/Servicekosten für den Dämpfer belaufen sich inkl. neuem Body auf netto 138/168€, zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden, weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R77", "heading": "Herstellerfremde Hardware", "body": "Es wurde herstellerfremde Hardware verbaut. Diese können wir nicht demontieren, ohne sie möglicher Weise zu beschädigen. \nBitte gebt uns euer Einverständis, diese dennoch entfernen zu dürfen und verzichtet zukünftig auf die Einsendung von Hardware.Solltet ihr damit nicht einverstanden sein, müssen wir den Dämpfer unbearbeitet zurück senden.", "full": "Herstellerfremde Hardware\nEs wurde herstellerfremde Hardware verbaut. Diese können wir nicht demontieren, ohne sie möglicher Weise zu beschädigen. \nBitte gebt uns euer Einverständis, diese dennoch entfernen zu dürfen und verzichtet zukünftig auf die Einsendung von Hardware.Solltet ihr damit nicht einverstanden sein, müssen wir den Dämpfer unbearbeitet zurück senden.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R78", "heading": "Keine Garantie möglich: KVA Ventilabgang abgebrochen", "body": "Lieber Partner,\nfür og. Dämpfer können wir keine kostenlose Reparatur anbieten.\nEs handelt sich hier um keinen Produktmangel sondern einen Defekt durch äussere Krafteinwirkung.\nDie Reparatur-/Servicekosten für den Dämpfer belaufen sich inkl. neuem Eyelet auf netto € zzgl. 6,50 € Versand.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nHinweis: Um Schäden zu vermeiden sollte die Pumpe vor dem Einfedern dringend von dem Dämpfer abgeschraubt werden.", "full": "Keine Garantie möglich: KVA Ventilabgang abgebrochen\nLieber Partner,\nfür og. Dämpfer können wir keine kostenlose Reparatur anbieten.\nEs handelt sich hier um keinen Produktmangel sondern einen Defekt durch äussere Krafteinwirkung.\nDie Reparatur-/Servicekosten für den Dämpfer belaufen sich inkl. neuem Eyelet auf netto € zzgl. 6,50 € Versand.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nHinweis: Um Schäden zu vermeiden sollte die Pumpe vor dem Einfedern dringend von dem Dämpfer abgeschraubt werden.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R79", "heading": "Keine Garantie möglich, Kulanzangebot für neuwertige Produkte", "body": "Lieber Partner,\nwir können für diesen Dämpfer keine kostenfreie Reparatur anbieten. Der Dämpferbody wurde durch äußere Krafteinwirkung beschädigt und muss kostenpflichtig ausgetauscht werden.\n(Siehe Fotos im Anhang)\nDie regulären Reparaturkosten für o.g. Produkt belaufen sich auf netto  € zzgl. 6,50 € Versand.\nAuf Grund des geringen Alters des Dämpfers, können wir im Rahmen der außerordentlichen Kulanz eine Reparatur zum Preis von netto  € zzgl. 6,50 € Versand anbieten. Dies beinhaltet einen Service und einen neuen Body.\nWir bitten um eine Rückmeldung innerhalb der nächsten 3 Werktage damit unser gemeinsamer Kunde schnellstmöglich wieder mobil ist.\nDanke & mit freundlichen Grüßen", "full": "Keine Garantie möglich, Kulanzangebot für neuwertige Produkte\nLieber Partner,\nwir können für diesen Dämpfer keine kostenfreie Reparatur anbieten. Der Dämpferbody wurde durch äußere Krafteinwirkung beschädigt und muss kostenpflichtig ausgetauscht werden.\n(Siehe Fotos im Anhang)\nDie regulären Reparaturkosten für o.g. Produkt belaufen sich auf netto  € zzgl. 6,50 € Versand.\nAuf Grund des geringen Alters des Dämpfers, können wir im Rahmen der außerordentlichen Kulanz eine Reparatur zum Preis von netto  € zzgl. 6,50 € Versand anbieten. Dies beinhaltet einen Service und einen neuen Body.\nWir bitten um eine Rückmeldung innerhalb der nächsten 3 Werktage damit unser gemeinsamer Kunde schnellstmöglich wieder mobil ist.\nDanke & mit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R80", "heading": "KVA Anfragen bei Serviceauftrag", "body": "Hallo,\noben rechts unter \"User Guide\" findet ihr eine Auflistung der Servicepreise.\nSollten nicht inbegriffene Teile getauscht werden müssen, senden wir euch entsprechend einen separaten KVA über unser Service Portal zu.", "full": "KVA Anfragen bei Serviceauftrag\nHallo,\noben rechts unter \"User Guide\" findet ihr eine Auflistung der Servicepreise.\nSollten nicht inbegriffene Teile getauscht werden müssen, senden wir euch entsprechend einen separaten KVA über unser Service Portal zu.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R81", "heading": "KVA Service - herstellerfremde Schmierstoffe", "body": "An diesem Produkt wurde ein Service mit herstellerfremden Ölen und Fetten durchgeführt.\nDiese beeinflussen dass Fahrverhalten und die Dämpfungseigenschaften des Produkts.\nDa wir keine Garantie für unser Produkt übernehmen, wenn fremde Schmierstoffe verwendet wurden, müssen wir an der Stelle einen kostenpflichtigen Service berechnen.\nDie Reparatur-/Servicekosten belaufen sich auf 100/130€ netto zzgl. 6,50 € Versandkosten.", "full": "KVA Service - herstellerfremde Schmierstoffe\nAn diesem Produkt wurde ein Service mit herstellerfremden Ölen und Fetten durchgeführt.\nDiese beeinflussen dass Fahrverhalten und die Dämpfungseigenschaften des Produkts.\nDa wir keine Garantie für unser Produkt übernehmen, wenn fremde Schmierstoffe verwendet wurden, müssen wir an der Stelle einen kostenpflichtigen Service berechnen.\nDie Reparatur-/Servicekosten belaufen sich auf 100/130€ netto zzgl. 6,50 € Versandkosten.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R82", "heading": "Erinnerung 24h Frist", "body": "Lieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "full": "Erinnerung 24h Frist\nLieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R83", "heading": "Rücksendung auf Kundenwunsch", "body": "Produkt nach KVA auf Kundenwunsch unbearbeitet zurück.", "full": "Rücksendung auf Kundenwunsch\nProdukt nach KVA auf Kundenwunsch unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R84", "heading": "Rücksendung keine Rückmeldung auf KVA oder Anfrage", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "full": "Rücksendung keine Rückmeldung auf KVA oder Anfrage\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R85", "heading": "Rücksendung demontierter Bauteile - Sicherheitsrisiko", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr den Dämpfer unbearbeitet zurück.\nDie Bauteile sind demontiert, da sich durch das Fehlerbild ein Sicherheitsrisiko gebildet hat. (Risiko benennen)\nDas Produkt ist unfahrbar. Wir raten von der Nutzung ab.", "full": "Rücksendung demontierter Bauteile - Sicherheitsrisiko\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr den Dämpfer unbearbeitet zurück.\nDie Bauteile sind demontiert, da sich durch das Fehlerbild ein Sicherheitsrisiko gebildet hat. (Risiko benennen)\nDas Produkt ist unfahrbar. Wir raten von der Nutzung ab.", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R86", "heading": "Rücksendung demontierter Bauteile - gleiches Fehlerbild", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr den Dämpfer unbearbeitet zurück.\nDie Bauteile sind demontiert, da das Fehlerbild eine einwandfreie Nutzung nicht zulässt. (Fehler beschreiben)", "full": "Rücksendung demontierter Bauteile - gleiches Fehlerbild\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr den Dämpfer unbearbeitet zurück.\nDie Bauteile sind demontiert, da das Fehlerbild eine einwandfreie Nutzung nicht zulässt. (Fehler beschreiben)", "type": "KVA und Rücksendung"}, {"id": "Dmpfer_R58", "heading": "Allgemeine Garantie/ Kulanzrep.", "body": "Dämpfer im Rahmen der Garantie / Kulanz instand gesetzt.\nIFP- und Festkolbendichtung getauscht.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Allgemeine Garantie/ Kulanzrep.\nDämpfer im Rahmen der Garantie / Kulanz instand gesetzt.\nIFP- und Festkolbendichtung getauscht.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Dmpfer_R59", "heading": "Luftkammerservice", "body": "Alle Dichtungen der Luftkammer sowie die Dichtungen auf dem Sealhead im Rahmen der Kulanz ausgetauscht.\nLuftkammer frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Luftkammerservice\nAlle Dichtungen der Luftkammer sowie die Dichtungen auf dem Sealhead im Rahmen der Kulanz ausgetauscht.\nLuftkammer frisch geschmiert und alle Funktionen geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Dmpfer_R60", "heading": "Lockout instand gesetzt", "body": "Dämpfer im Rahmen der Garantie komplett zerlegt.\nLockout instand gesetzt.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Lockout instand gesetzt\nDämpfer im Rahmen der Garantie komplett zerlegt.\nLockout instand gesetzt.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Dmpfer_R61", "heading": "Austausch im Rahmen der Kulanz", "body": "Dämpfer im Rahmen der Kulanz komplett ersetzt.", "full": "Austausch im Rahmen der Kulanz\nDämpfer im Rahmen der Kulanz komplett ersetzt.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Dmpfer_R62", "heading": "Starker Abrieb am inneren Schaft", "body": "Starker Abrieb am inneren Schaft, lässt Rückschließen, dass Dämpfer verspannt im Rahmen eingebaut wurde oder ein Defekt am Hinterbau vorliegt.\nBitte prüfen Sie dies genau bei der Montage des neuen Dämpfers.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Starker Abrieb am inneren Schaft\nStarker Abrieb am inneren Schaft, lässt Rückschließen, dass Dämpfer verspannt im Rahmen eingebaut wurde oder ein Defekt am Hinterbau vorliegt.\nBitte prüfen Sie dies genau bei der Montage des neuen Dämpfers.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Dmpfer_R63", "heading": "Upper Eyelet", "body": "Dämpfer im Rahmen der Garantie / zum Kulanzpreis instand gesetzt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nKomplettes oberes Eyelet ausgetauscht.\n(Luftkammerdichtungen und Gleitringe erneuert)\nDämpfer frisch geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Upper Eyelet\nDämpfer im Rahmen der Garantie / zum Kulanzpreis instand gesetzt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nKomplettes oberes Eyelet ausgetauscht.\n(Luftkammerdichtungen und Gleitringe erneuert)\nDämpfer frisch geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Dmpfer_R48", "heading": "Dämpferservice", "body": "Kostenpflichtigen Dämpferkomplettservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nDichtungen, Gleitringe sowie Dämpfungsöl wurden gewechselt.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Dämpferservice\nKostenpflichtigen Dämpferkomplettservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nDichtungen, Gleitringe sowie Dämpfungsöl wurden gewechselt.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Service"}, {"id": "Dmpfer_R49", "heading": "Dämpferservice inkl. neuem Body", "body": "Kostenpflichtigen Dämpferkomplettservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nDichtungen, Gleitringe sowie Dämpfungsöl wurden gewechselt.\nDämpferbody zum Aufpreis ausgetauscht.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Dämpferservice inkl. neuem Body\nKostenpflichtigen Dämpferkomplettservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nDichtungen, Gleitringe sowie Dämpfungsöl wurden gewechselt.\nDämpferbody zum Aufpreis ausgetauscht.\nDämpfer frisch befüllt, Luftkammer neu geschmiert und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Service"}, {"id": "Dmpfer_R50", "heading": "Luftkammerservice", "body": "Kostenpflichtigen Luftkammerservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nLuftkammerdichtungen und Gleitringe sowie Schmiermittel erneuert.\nDämpfer auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Luftkammerservice\nKostenpflichtigen Luftkammerservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen überprüft.\nLuftkammerdichtungen und Gleitringe sowie Schmiermittel erneuert.\nDämpfer auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Service"}, {"id": "Dmpfer_R51", "heading": "Service Coil Dämpfer", "body": "Kostenpflichtigen Dämpferkomplettservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen kontrolliert.\nDichtungen, Gleitringe und Dämpfungsöl erneuert.\nStickstoffkammer neu befüllt.\nDämpfer auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Service Coil Dämpfer\nKostenpflichtigen Dämpferkomplettservice durchgeführt.\nDämpfer zerlegt, gereinigt und auf Beschädigungen kontrolliert.\nDichtungen, Gleitringe und Dämpfungsöl erneuert.\nStickstoffkammer neu befüllt.\nDämpfer auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nHardware liegt der Rücklieferung bei - BITTE DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Service"}, {"id": "Dmpfer_R52", "heading": "Kostenpflichtiger Austausch im Rahmen der Kulanz", "body": "Dämpfer auf Grund eines irreparablen Schadens einmalig zum Servicepreis komplett ausgetauscht.\nHardware liegt Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!\nStarker Abrieb am inneren Schaft. Lässt Rückschließen, dass der Dämpfer verspannt im Rahmen eingebaut wurde oder ein Defekt am Hinterbau vorliegt. Bitte dies genau zu prüfen, bevor der neue Dämpfer verbaut wird.", "full": "Kostenpflichtiger Austausch im Rahmen der Kulanz\nDämpfer auf Grund eines irreparablen Schadens einmalig zum Servicepreis komplett ausgetauscht.\nHardware liegt Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!\nStarker Abrieb am inneren Schaft. Lässt Rückschließen, dass der Dämpfer verspannt im Rahmen eingebaut wurde oder ein Defekt am Hinterbau vorliegt. Bitte dies genau zu prüfen, bevor der neue Dämpfer verbaut wird.", "type": "Service"}, {"id": "Dmpfer_R87", "heading": "Keine Mängel", "body": "Dämpfer im Rahmen der Kulanz geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nDämpfer frisch geschmiert und erneut auf Funktion getestet.", "full": "Keine Mängel\nDämpfer im Rahmen der Kulanz geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nDämpfer frisch geschmiert und erneut auf Funktion getestet.", "type": "Kein Mängel feststellbar"}, {"id": "Dmpfer_R88", "heading": "Ölgeräusche", "body": "Der von euch reklamierte Dämpfer wurde überprüft.\nEs sind keine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEine Geräuschbildung der Dämpfungselemente ist aufgrund des Ölflusses normal und variiert je nach Version und Einstellung.", "full": "Ölgeräusche\nDer von euch reklamierte Dämpfer wurde überprüft.\nEs sind keine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEine Geräuschbildung der Dämpfungselemente ist aufgrund des Ölflusses normal und variiert je nach Version und Einstellung.", "type": "Kein Mängel feststellbar"}, {"id": "Dmpfer_R89", "heading": "Ölfilm", "body": "Bitte beachtet, dass ein gewisser Ölfilm auf dem Body (Lauffläche) normal ist und einen Teil der Luftkammerschmierung darstellt. Der Dämpfer sollte laut Wartungsplan nach jeder Fahrt gereinigt werden.\nHardware liegt Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Ölfilm\nBitte beachtet, dass ein gewisser Ölfilm auf dem Body (Lauffläche) normal ist und einen Teil der Luftkammerschmierung darstellt. Der Dämpfer sollte laut Wartungsplan nach jeder Fahrt gereinigt werden.\nHardware liegt Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Kein Mängel feststellbar"}, {"id": "Dmpfer_R53", "heading": "Dämpfer Irreparabel zurück", "body": "Der Dämpfer ist auf Grund der Riefen und Kratzer auf dem Dämpferbody/ Dämpferschaft / Bauteil X durch den STS nicht mehr reparabel.\nBitte prüfen sie die Teile  vor Einsendung auf äußere Beschädigungen.\nDämpfer Unbearbeitet zurück.\nBitte wenden Sie sich alternativ an den Großhandel zur Reparatur bzw. Verfügbarkeit der benötigten Teile bzw, Ersatz des kompletten Produkts.", "full": "Dämpfer Irreparabel zurück\nDer Dämpfer ist auf Grund der Riefen und Kratzer auf dem Dämpferbody/ Dämpferschaft / Bauteil X durch den STS nicht mehr reparabel.\nBitte prüfen sie die Teile  vor Einsendung auf äußere Beschädigungen.\nDämpfer Unbearbeitet zurück.\nBitte wenden Sie sich alternativ an den Großhandel zur Reparatur bzw. Verfügbarkeit der benötigten Teile bzw, Ersatz des kompletten Produkts.", "type": "Unbearbeitet zurück"}, {"id": "Dmpfer_R54", "heading": "Monarch Innershaft Irreparabel zurück", "body": "Starker Abrieb am inneren Schaft lässt Rückschließen dass Dämpfer verspannt im Rahmen eingebaut wurde oder ein Defekt am Hinterbau vorliegt. Bitte dies genau zu prüfen. Eine Bearbeitung durch den DSD ist leider nicht mehr möglich.", "full": "Monarch Innershaft Irreparabel zurück\nStarker Abrieb am inneren Schaft lässt Rückschließen dass Dämpfer verspannt im Rahmen eingebaut wurde oder ein Defekt am Hinterbau vorliegt. Bitte dies genau zu prüfen. Eine Bearbeitung durch den DSD ist leider nicht mehr möglich.", "type": "Unbearbeitet zurück"}, {"id": "Dmpfer_R55", "heading": "UNFALLSCHADEN", "body": "Wir raten von der weiteren Verwendung des Produktes dringend ab.\nDurch den Unfall können Haarrisse im Material und/oder andere nicht offensichtliche Beschädigungen vorliegen, welche zu Stürzen, Verletzungen oder Schlimmeren führen können.\nSollte das Produkt dennoch, entgegen unserer Empfehlung, weiterhin benutzt werden ist der Hersteller von jeglicher Haftung und/oder Gewährleistung auszuschließen.", "full": "UNFALLSCHADEN\nWir raten von der weiteren Verwendung des Produktes dringend ab.\nDurch den Unfall können Haarrisse im Material und/oder andere nicht offensichtliche Beschädigungen vorliegen, welche zu Stürzen, Verletzungen oder Schlimmeren führen können.\nSollte das Produkt dennoch, entgegen unserer Empfehlung, weiterhin benutzt werden ist der Hersteller von jeglicher Haftung und/oder Gewährleistung auszuschließen.", "type": "Unbearbeitet zurück"}, {"id": "Dmpfer_R56", "heading": "Wirtschaftlicher/ Irreparabler Totalsschaden", "body": "Auf Grund von irreparablen Schäden (an Bauteil X) und entsprechend fehlender Ersatzteilverfügbarkeit können wir hier leider keine instandsetzung mehr anbieten.\nProdukt unbearbeitet zurück.\nUm Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.", "full": "Wirtschaftlicher/ Irreparabler Totalsschaden\nAuf Grund von irreparablen Schäden (an Bauteil X) und entsprechend fehlender Ersatzteilverfügbarkeit können wir hier leider keine instandsetzung mehr anbieten.\nProdukt unbearbeitet zurück.\nUm Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.", "type": "Unbearbeitet zurück"}, {"id": "Dmpfer_R57", "heading": "Kein Support mehr", "body": "Da für diesen Dämpfer keine Ersatzteile mehr hergestellt werden, kann durch den STS leider kein Service/Reparatur mehr angeboten werden.\nEine Anfrage bei unseren Großhändlern könnte evtl. noch zum Erfolg führen.", "full": "Kein Support mehr\nDa für diesen Dämpfer keine Ersatzteile mehr hergestellt werden, kann durch den STS leider kein Service/Reparatur mehr angeboten werden.\nEine Anfrage bei unseren Großhändlern könnte evtl. noch zum Erfolg führen.", "type": "Unbearbeitet zurück"}, {"id": "Dmpfer_R64", "heading": "Zubehör", "body": "Hardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "full": "Zubehör\nHardware liegt der Rücklieferung bei - BITTE  DÄMPFER IMMER OHNE MOUNTING-HARDWARE EINSENDEN!", "type": "Hinweise"}, {"id": "Dmpfer_R65", "heading": "Gewinde Dämpfer entlasten", "body": "Achtung, um Schäden zu vermeiden sollte der Dämpfer bei Montage und Demontage dringend entlastet werden.", "full": "Gewinde Dämpfer entlasten\nAchtung, um Schäden zu vermeiden sollte der Dämpfer bei Montage und Demontage dringend entlastet werden.", "type": "Hinweise"}, {"id": "Dmpfer_R66", "heading": "Lockout Funktion", "body": "Der von euch reklamierte Dämpfer wurde überprüft.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEs ist kein Defekt feststellbar.\nUnsere Lockout Systeme sperren die Dämpfer bewusst nicht zu 100% .\nVielmehr wird der Dämpfer bei langsamen Schlägen oder Gewichtsverlagerung, wie sie im Wiegetritt auftreten am Einfedern gehemmt.\nSchnelle und starke Stöße, wie sie durch Schlaglöcher oder Wurzeln/ Steine entstehen, werden gedämpft. Unsere Dämpfer sind für Fahrten im Gelände konzipiert.", "full": "Lockout Funktion\nDer von euch reklamierte Dämpfer wurde überprüft.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEs ist kein Defekt feststellbar.\nUnsere Lockout Systeme sperren die Dämpfer bewusst nicht zu 100% .\nVielmehr wird der Dämpfer bei langsamen Schlägen oder Gewichtsverlagerung, wie sie im Wiegetritt auftreten am Einfedern gehemmt.\nSchnelle und starke Stöße, wie sie durch Schlaglöcher oder Wurzeln/ Steine entstehen, werden gedämpft. Unsere Dämpfer sind für Fahrten im Gelände konzipiert.", "type": "Hinweise"}, {"id": "Dmpfer_R67", "heading": "Luftausgleich", "body": "Achtung bei Neubefüllung / Setup sollte der Dämpfer für einen Luftausgleich einige Male über den Dimpel durchgefedert werden.", "full": "Luftausgleich\nAchtung bei Neubefüllung / Setup sollte der Dämpfer für einen Luftausgleich einige Male über den Dimpel durchgefedert werden.", "type": "Hinweise"}, {"id": "Dmpfer_R68", "heading": "Kratzer am Schaft", "body": "ACHTUNG Spuren am Dämpfer deuten auf einen verspannten Sitz im Rahmen hin, bitte prüfen Sie dies dringend bei der Montage.", "full": "Kratzer am Schaft\nACHTUNG Spuren am Dämpfer deuten auf einen verspannten Sitz im Rahmen hin, bitte prüfen Sie dies dringend bei der Montage.", "type": "Hinweise"}, {"id": "Dmpfer_R69", "heading": "Pumpe", "body": "Achtung um Schäden zu vermeiden sollte die Pumpe vor dem Einfedern dringend von dem Dämpfer abgeschraubt werden.", "full": "Pumpe\nAchtung um Schäden zu vermeiden sollte die Pumpe vor dem Einfedern dringend von dem Dämpfer abgeschraubt werden.", "type": "Hinweise"}, {"id": "Dmpfer_R70", "heading": "Lieferverzögerung", "body": "Lieber Partner,\ndie voraussichtliche Verfügbarkeit liegt derzeit in KWxx.\nWir bemühen uns natürlich dies möglichst zu beschleunigen.", "full": "Lieferverzögerung\nLieber Partner,\ndie voraussichtliche Verfügbarkeit liegt derzeit in KWxx.\nWir bemühen uns natürlich dies möglichst zu beschleunigen.", "type": "Hinweise"}, {"id": "Dmpfer_R71", "heading": "Lieferverzögerung CQF Order", "body": "Lieber Partner,\nwir müssen das Produkt in Taiwan bestellen, weshalb die Bearbeitung des Auftrags länger dauert als gewohnt. Wir bemühen uns natürlich dies möglichst zu beschleunigen, rechnen aber mit einer Lieferzeit von 4-6 Wochen.\nVielen Dank für euer Verständnis und eure Geduld.", "full": "Lieferverzögerung CQF Order\nLieber Partner,\nwir müssen das Produkt in Taiwan bestellen, weshalb die Bearbeitung des Auftrags länger dauert als gewohnt. Wir bemühen uns natürlich dies möglichst zu beschleunigen, rechnen aber mit einer Lieferzeit von 4-6 Wochen.\nVielen Dank für euer Verständnis und eure Geduld.", "type": "Hinweise"}, {"id": "Dmpfer_R72", "heading": "Wartungsintervalle u. Fachpersonal", "body": "Um Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.\nZudem sollten alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "full": "Wartungsintervalle u. Fachpersonal\nUm Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.\nZudem sollten alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "type": "Hinweise"}, {"id": "Dmpfer_R73", "heading": "Reinigung", "body": "Der Dämpfer sollte mit Wasser und milder Seife gereinigt werden. Dieser sollte nicht mit einem Hochdruckreiniger gereinigt werden.\nUm die hohe Leistung, Sicherheit und lange Lebensdauer des Rear Shocks zu erhalten, sollten regelmäßig die Anzugsmomente der Befestigungsteile geprüftw werden. \nDie Wartungsintervalle und -verfahren für den Dämpfer finden ihr in der Wartungsanleitung zu Dämpfern auf www.sram.com/service.", "full": "Reinigung\nDer Dämpfer sollte mit Wasser und milder Seife gereinigt werden. Dieser sollte nicht mit einem Hochdruckreiniger gereinigt werden.\nUm die hohe Leistung, Sicherheit und lange Lebensdauer des Rear Shocks zu erhalten, sollten regelmäßig die Anzugsmomente der Befestigungsteile geprüftw werden. \nDie Wartungsintervalle und -verfahren für den Dämpfer finden ihr in der Wartungsanleitung zu Dämpfern auf www.sram.com/service.", "type": "Hinweise"}], "Reverb Sattelstütze": [{"id": "ReverbSattelsttze_R98", "heading": "KVA Allgemein", "body": "Lieber Partner,\ndie Servicekosten für og. Sattelstütze belaufen sich auf 130€ netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA Allgemein\nLieber Partner,\ndie Servicekosten für og. Sattelstütze belaufen sich auf 130€ netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "ReverbSattelsttze_R99", "heading": "Keine Garantie möglich: KVA", "body": "Lieber Partner,\nfür og. Sattelstütze können wir keine kostenlose Instandsetzung anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service notwendig.\nDie Reparatur-/Servicekosten belaufen sich auf 130€ netto zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "Keine Garantie möglich: KVA\nLieber Partner,\nfür og. Sattelstütze können wir keine kostenlose Instandsetzung anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service notwendig.\nDie Reparatur-/Servicekosten belaufen sich auf 130€ netto zzgl. 6,50 € Versandkosten.\nUm Schäden zu vermeiden weist den Kunden bitte auf unsere empfohlenen Wartungsintervalle hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "ReverbSattelsttze_R100", "heading": "Erinnerung 24h Frist", "body": "Lieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "full": "Erinnerung 24h Frist\nLieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "type": "KVA und Rücksendung"}, {"id": "ReverbSattelsttze_R101", "heading": "Rücksendung auf Kundenwunsch", "body": "Produkt nach KVA auf Kundenwunsch unbearbeitet zurück.", "full": "Rücksendung auf Kundenwunsch\nProdukt nach KVA auf Kundenwunsch unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "ReverbSattelsttze_R102", "heading": "Rücksendung keine Rückmeldung auf KVA oder Anfrage", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "full": "Rücksendung keine Rückmeldung auf KVA oder Anfrage\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "ReverbSattelsttze_R103", "heading": "Rücksendung demontierter Bauteile - Sicherheitsrisiko", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Stütze unbearbeitet zurück.\nDie Bauteile sind demontiert, da sich durch das Fehlerbild ein Sicherheitsrisiko gebildet hat. (Risiko benennen)\nDas Produkt ist unfahrbar. Wir raten von der Nutzung ab.", "full": "Rücksendung demontierter Bauteile - Sicherheitsrisiko\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Stütze unbearbeitet zurück.\nDie Bauteile sind demontiert, da sich durch das Fehlerbild ein Sicherheitsrisiko gebildet hat. (Risiko benennen)\nDas Produkt ist unfahrbar. Wir raten von der Nutzung ab.", "type": "KVA und Rücksendung"}, {"id": "ReverbSattelsttze_R104", "heading": "Rücksendung demontierter Bauteile - gleiches Fehlerbild", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Stütze unbearbeitet zurück.\nDie Bauteile sind demontiert, da das Fehlerbild eine einwandfreie Nutzung nicht zulässt. (Fehler beschreiben)", "full": "Rücksendung demontierter Bauteile - gleiches Fehlerbild\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage erhalten haben, erhaltet ihr die Stütze unbearbeitet zurück.\nDie Bauteile sind demontiert, da das Fehlerbild eine einwandfreie Nutzung nicht zulässt. (Fehler beschreiben)", "type": "KVA und Rücksendung"}, {"id": "ReverbSattelsttze_R107", "heading": "IFP Reverb AXS/ A/ B", "body": "Im Rahmen der Garantie IFP und Öl erneuert.\nGleitbuchsen und Führungsstifte frisch geschmiert.\nFunktionen der Stütze geprüft.\n(Remote/Leitung/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "IFP Reverb AXS/ A/ B\nIm Rahmen der Garantie IFP und Öl erneuert.\nGleitbuchsen und Führungsstifte frisch geschmiert.\nFunktionen der Stütze geprüft.\n(Remote/Leitung/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "ReverbSattelsttze_R108", "heading": "IFP Reverb C1", "body": "Im Rahmen der Garantie IFP, Öl und Hauptdichtung des Tellerventils erneuert.\nGleitbuchsen und Führungsstifte frisch geschmiert.\nFunktionen der Stütze geprüft.\n(Remote/Leitung/Kloben anbei zurück. Leitung muss entlüftet werden) Leichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "IFP Reverb C1\nIm Rahmen der Garantie IFP, Öl und Hauptdichtung des Tellerventils erneuert.\nGleitbuchsen und Führungsstifte frisch geschmiert.\nFunktionen der Stütze geprüft.\n(Remote/Leitung/Kloben anbei zurück. Leitung muss entlüftet werden) Leichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "ReverbSattelsttze_R109", "heading": "Reverb C1 Austausch auf B1", "body": "Im Rahmen der Garantie Stütze gegen ein Reverb AXS B1 ausgetauscht.\nEin Remotehebel / Trigger wird ebenfalls im Rahmen der Kulanz beigelegt.", "full": "Reverb C1 Austausch auf B1\nIm Rahmen der Garantie Stütze gegen ein Reverb AXS B1 ausgetauscht.\nEin Remotehebel / Trigger wird ebenfalls im Rahmen der Kulanz beigelegt.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "ReverbSattelsttze_R110", "heading": "Reverb XPLR Spiel", "body": "Sattelstütze im Rahmen der Garantie instand gesetzt.\nFührungsstifte ausgetauscht.\nGleitbuchsen und Führungsstifte frisch geschmiert.\nFunktionen der Stütze geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "full": "Reverb XPLR Spiel\nSattelstütze im Rahmen der Garantie instand gesetzt.\nFührungsstifte ausgetauscht.\nGleitbuchsen und Führungsstifte frisch geschmiert.\nFunktionen der Stütze geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "ReverbSattelsttze_R111", "heading": "Leitung inkl. Hebel entlüftet", "body": "Um eine optimale Funktion gewährleisten zu können, ist unbedingt auf den entsprechend korrekten Entlüftungsvorgang gemäß Anleitung an Leitung und Remote zu achten.\nLeitung inkl. Hebel wurde im Rahmen der Kulanz entlüftet, Funktionen der Stütze geprüft.\n(Remote/Leitung/Kloben zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Leitung inkl. Hebel entlüftet\nUm eine optimale Funktion gewährleisten zu können, ist unbedingt auf den entsprechend korrekten Entlüftungsvorgang gemäß Anleitung an Leitung und Remote zu achten.\nLeitung inkl. Hebel wurde im Rahmen der Kulanz entlüftet, Funktionen der Stütze geprüft.\n(Remote/Leitung/Kloben zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "ReverbSattelsttze_R112", "heading": "Reverb AXS B Buchse", "body": "Sattelstütze im Rahmen der Garantie instand gesetzt.\nGleitbuchse ausgetauscht.\nStütze frisch geschmiert.\nFunktionen der Stütze geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "full": "Reverb AXS B Buchse\nSattelstütze im Rahmen der Garantie instand gesetzt.\nGleitbuchse ausgetauscht.\nStütze frisch geschmiert.\nFunktionen der Stütze geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "ReverbSattelsttze_R113", "heading": "Reverb B1 Elektronikmodul ausgetauscht", "body": "Stütze im Rahmen der Garantie kostenfrei instand gesetzt.\nElektronikmodul ausgetauscht. Stütze auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nUm Schäden zu vermeiden, beachtet bitte, dass alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "full": "Reverb B1 Elektronikmodul ausgetauscht\nStütze im Rahmen der Garantie kostenfrei instand gesetzt.\nElektronikmodul ausgetauscht. Stütze auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nUm Schäden zu vermeiden, beachtet bitte, dass alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "ReverbSattelsttze_R90", "heading": "Full Service", "body": "Kostenpflichtigen Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nDichtungen, Gleitbuchsen, Öl und Schmierstoffe erneuert.\nFunktionen der Stütze geprüft.\n(Remote/Leitung/Kloben anbei zurück.Leitung muss entlüftet werden)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Full Service\nKostenpflichtigen Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nDichtungen, Gleitbuchsen, Öl und Schmierstoffe erneuert.\nFunktionen der Stütze geprüft.\n(Remote/Leitung/Kloben anbei zurück.Leitung muss entlüftet werden)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Service"}, {"id": "ReverbSattelsttze_R91", "heading": "Full Service Reverb AXS B", "body": "Kostenpflichtigen Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nDichtungen, Gleitbuchsen und Schmierstoffe erneuert.\nFunktionen der Stütze geprüft.\n(Remote/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nBeachtet bitte, dass der Luftdruck noch an den Fahrer angepasst werden muss:\nSattelstützendurchmesser: Luftdruck: Minimum - Maximum\n30,9 mm: 27,58 bar - 41,37 bar\n31,6 mm: 27,58 bar - 41,37 bar\n34,9 mm: 15,51 bar - 29,3 bar", "full": "Full Service Reverb AXS B\nKostenpflichtigen Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nDichtungen, Gleitbuchsen und Schmierstoffe erneuert.\nFunktionen der Stütze geprüft.\n(Remote/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.\nBeachtet bitte, dass der Luftdruck noch an den Fahrer angepasst werden muss:\nSattelstützendurchmesser: Luftdruck: Minimum - Maximum\n30,9 mm: 27,58 bar - 41,37 bar\n31,6 mm: 27,58 bar - 41,37 bar\n34,9 mm: 15,51 bar - 29,3 bar", "type": "Service"}, {"id": "ReverbSattelsttze_R92", "heading": "Full Service XPLR", "body": "Kostenpflichtigen Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nDichtungen, Gleitbuchsen, Öl und Schmierstoffe erneuert. Führungsstifte ausgetauscht.\nFunktionen und Toleranzen der Stütze geprüft. Spiel liegt in der Toleranz.\n(Remote/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "Full Service XPLR\nKostenpflichtigen Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nDichtungen, Gleitbuchsen, Öl und Schmierstoffe erneuert. Führungsstifte ausgetauscht.\nFunktionen und Toleranzen der Stütze geprüft. Spiel liegt in der Toleranz.\n(Remote/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Service"}, {"id": "ReverbSattelsttze_R93", "heading": "50h Service + IFP REVERB", "body": "Kostenpflichtigen 50 Stunden Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nIFP im Rahmen der Kulanz erneuert.\nGleitbuchsen und Führungsstifte  frisch geschmiert.\nStütze auf Funktionen geprüft.\n(Remote/Leitung/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "full": "50h Service + IFP REVERB\nKostenpflichtigen 50 Stunden Service durchgeführt.\nSattelstütze zerlegt, gereinigt und auf Beschädigungen geprüft.\nIFP im Rahmen der Kulanz erneuert.\nGleitbuchsen und Führungsstifte  frisch geschmiert.\nStütze auf Funktionen geprüft.\n(Remote/Leitung/Kloben anbei zurück.)\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion.", "type": "Service"}, {"id": "ReverbSattelsttze_R94", "heading": "Kostenpflichtiger Austausch im Rahmen der Kulanz", "body": "Sattelstütze  auf Grund eines irreparablen Schadens einmalig zum Servicepreis komplett ausgetauscht.\nZubehör liegt Rücklieferung bei - BITTE STÜTZE IMMER OHNE ZUBEHÖR EINSENDEN!", "full": "Kostenpflichtiger Austausch im Rahmen der Kulanz\nSattelstütze  auf Grund eines irreparablen Schadens einmalig zum Servicepreis komplett ausgetauscht.\nZubehör liegt Rücklieferung bei - BITTE STÜTZE IMMER OHNE ZUBEHÖR EINSENDEN!", "type": "Service"}, {"id": "ReverbSattelsttze_R105", "heading": "Keine Mängel", "body": "Stütze geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nBitte beachtet, dass das vorgegebene Drehmoment der Sattelstützklemmung je nach Hersteller der Klemme variieren kann. Rock Shox gibt es maximales Drehmoment von 6,7Nm an, um die Funktion der Stütze zu gewährleisten.", "full": "Keine Mängel\nStütze geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nBitte beachtet, dass das vorgegebene Drehmoment der Sattelstützklemmung je nach Hersteller der Klemme variieren kann. Rock Shox gibt es maximales Drehmoment von 6,7Nm an, um die Funktion der Stütze zu gewährleisten.", "type": "Kein Mängel feststellbar"}, {"id": "ReverbSattelsttze_R106", "heading": "Keine Mängel, korrekte Entlüftung", "body": "Stütze geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nSowohl Leitung als auch Remotehebel sollten gemäß Anleitung korrekt entlüftet werden.\nDie Leitung darf innerhalb des Rahmens nicht geknickt werden.\nBitte beachtet, dass das vorgegebene Drehmoment der Sattelstützklemmung, je nach Hersteller der Klemme, variieren kann. Rock Shox gibt ein maximales Drehmoment von 6,7Nm an, um die Funktion der Stütze zu gewährleisten.", "full": "Keine Mängel, korrekte Entlüftung\nStütze geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nSowohl Leitung als auch Remotehebel sollten gemäß Anleitung korrekt entlüftet werden.\nDie Leitung darf innerhalb des Rahmens nicht geknickt werden.\nBitte beachtet, dass das vorgegebene Drehmoment der Sattelstützklemmung, je nach Hersteller der Klemme, variieren kann. Rock Shox gibt ein maximales Drehmoment von 6,7Nm an, um die Funktion der Stütze zu gewährleisten.", "type": "Kein Mängel feststellbar"}, {"id": "ReverbSattelsttze_R95", "heading": "Irreparabel zurück", "body": "Die Sattelstütze kann auf Grund des Gesamtzustandes leider nicht mehr bearbeitet werden.\nDurch den starken Abrieb/ Kratzer handelt es sich hier um einen irreparablen Totalschaden.\nEin Ersatz im Rahmen der Garantie/Kulanzangebot ist hier leider nicht möglich.\nUm Schäden zu vermeiden, weisen Sie den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.", "full": "Irreparabel zurück\nDie Sattelstütze kann auf Grund des Gesamtzustandes leider nicht mehr bearbeitet werden.\nDurch den starken Abrieb/ Kratzer handelt es sich hier um einen irreparablen Totalschaden.\nEin Ersatz im Rahmen der Garantie/Kulanzangebot ist hier leider nicht möglich.\nUm Schäden zu vermeiden, weisen Sie den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.", "type": "Unbearbeitet zurück"}, {"id": "ReverbSattelsttze_R96", "heading": "Irreparabel zurück Verbogen", "body": "Sattelstütze unbearbeitet zurück.\nDie Reverb weißt Überlastschäden durch eine äußere Krafteinwirkung auf, was zu einer Deformation der Stütze führte.\nEin Bearbeitung innerhalb der Garantie oder ein Kulanzangebot sind aus oben genannten Gründen ausgeschlossen.", "full": "Irreparabel zurück Verbogen\nSattelstütze unbearbeitet zurück.\nDie Reverb weißt Überlastschäden durch eine äußere Krafteinwirkung auf, was zu einer Deformation der Stütze führte.\nEin Bearbeitung innerhalb der Garantie oder ein Kulanzangebot sind aus oben genannten Gründen ausgeschlossen.", "type": "Unbearbeitet zurück"}, {"id": "ReverbSattelsttze_R97", "heading": "Rücksendung Standardstütze", "body": "Die Sattelstütze kann auf Grund fehlender Ersatzteile/ Servicekits nicht mehr bearbeitet werden. Für Standardstütze können wir keinen Service mehr anbieten.\nWir schicken das Produkt daher unbearbeitet zurück.", "full": "Rücksendung Standardstütze\nDie Sattelstütze kann auf Grund fehlender Ersatzteile/ Servicekits nicht mehr bearbeitet werden. Für Standardstütze können wir keinen Service mehr anbieten.\nWir schicken das Produkt daher unbearbeitet zurück.", "type": "Unbearbeitet zurück"}, {"id": "ReverbSattelsttze_R114", "heading": "\"Spiel\" Kloben Reverb B1", "body": "Beachtet bitte, dass die Kloben der Sattelstreben gemäß Anleitung mit 6Nm angezogen werden müssen. Alles unterhalb dieses Drehmoments sorgt dafür, dass sich die Kloben nicht korrekt zentrieren und axiales Spiel besteht. Sollte das Spiel trotz des vorgegeben Drehmoments immernoch bestehen, könnt ihr die Stütze zur genannten Auftragsnummer einsenden.", "full": "\"Spiel\" Kloben Reverb B1\nBeachtet bitte, dass die Kloben der Sattelstreben gemäß Anleitung mit 6Nm angezogen werden müssen. Alles unterhalb dieses Drehmoments sorgt dafür, dass sich die Kloben nicht korrekt zentrieren und axiales Spiel besteht. Sollte das Spiel trotz des vorgegeben Drehmoments immernoch bestehen, könnt ihr die Stütze zur genannten Auftragsnummer einsenden.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R115", "heading": "Reverb AXS B1 \"spongy\" Verhalten", "body": "Die Reverb AXS B1 Sattelstütze, federt um ein paar Millimeter ein, was keinen Defekt darstellt, beachte dazu bitte unser RockShox FAQ: suche dafür: https://support.rockshox.com/hc/en-us/articles/34733824431515-How-does-Reverb-AXS-ActiveRide-improve-my-riding-experience\nZudem kann die Stütze im ausgefahrenen Zustand ebenfalls in einem gewissen Toleranzbereich \"einsinken\" was entsprechend des gefahrenen Luftdrucks in der Stütze variiert. Dadurch dass die Stütze nicht starr ist, sondern auf Druck basiert, ist dies unvermeidlich.", "full": "Reverb AXS B1 \"spongy\" Verhalten\nDie Reverb AXS B1 Sattelstütze, federt um ein paar Millimeter ein, was keinen Defekt darstellt, beachte dazu bitte unser RockShox FAQ: suche dafür: https://support.rockshox.com/hc/en-us/articles/34733824431515-How-does-Reverb-AXS-ActiveRide-improve-my-riding-experience\nZudem kann die Stütze im ausgefahrenen Zustand ebenfalls in einem gewissen Toleranzbereich \"einsinken\" was entsprechend des gefahrenen Luftdrucks in der Stütze variiert. Dadurch dass die Stütze nicht starr ist, sondern auf Druck basiert, ist dies unvermeidlich.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R116", "heading": "Vent Valve Nutzung", "body": "Beachtet bitte, dass die Betätigung des Vent Valves nur eine temporäre Lösung ist und maximal 1-3 Mal eingesetzt werden sollte, bevor ein Service durchgeführt wird.\nDiese Funktion ersetzt nicht den großen Service.\nDas Vent Valve lässt Luft, welche ungewollt über den Trennkolben gewandert ist, wieder aus dem System entweichen. Passiert dies öfter, ist die Dichtung verschlissen oder defekt und lässt keine zuverlässige Trennung zwischen Luft und Öl zu.\nBitte beachte unsere empfohlenen Wartungsintervalle von 50h und 600h bei den Stützen C1 und AXS.", "full": "Vent Valve Nutzung\nBeachtet bitte, dass die Betätigung des Vent Valves nur eine temporäre Lösung ist und maximal 1-3 Mal eingesetzt werden sollte, bevor ein Service durchgeführt wird.\nDiese Funktion ersetzt nicht den großen Service.\nDas Vent Valve lässt Luft, welche ungewollt über den Trennkolben gewandert ist, wieder aus dem System entweichen. Passiert dies öfter, ist die Dichtung verschlissen oder defekt und lässt keine zuverlässige Trennung zwischen Luft und Öl zu.\nBitte beachte unsere empfohlenen Wartungsintervalle von 50h und 600h bei den Stützen C1 und AXS.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R117", "heading": "Absacken trotz Entlüftung", "body": "Beachte Bitte, dass das Entlüften der Reverb-Leitung in keinerlei Zusammenhang mit einem Absacken der Stütze steht. Die Ölkreisläufe von Leitung und Sattelstütze sind getrennt voneinander und kommen nicht miteinander in Verbindung.  Luft in der Reverbleitung kann dazu führen, dass die Stütze sehr langsam oder gar nicht ausfährt. Ein Absacken der Reverb-Stütze ist auf verschlissene oder defekte Dichtungen in der Stütze selber zurück zu führen.", "full": "Absacken trotz Entlüftung\nBeachte Bitte, dass das Entlüften der Reverb-Leitung in keinerlei Zusammenhang mit einem Absacken der Stütze steht. Die Ölkreisläufe von Leitung und Sattelstütze sind getrennt voneinander und kommen nicht miteinander in Verbindung.  Luft in der Reverbleitung kann dazu führen, dass die Stütze sehr langsam oder gar nicht ausfährt. Ein Absacken der Reverb-Stütze ist auf verschlissene oder defekte Dichtungen in der Stütze selber zurück zu führen.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R118", "heading": "Gekürzte Reverb Leitung C1", "body": "Hinweis: Es ist nicht nötig, die Leitung der Reverb zu kürzen, da der Pin am Leitungsende mit einem Torx 10 Schlüssel herausgeschraubt werden kann.", "full": "Gekürzte Reverb Leitung C1\nHinweis: Es ist nicht nötig, die Leitung der Reverb zu kürzen, da der Pin am Leitungsende mit einem Torx 10 Schlüssel herausgeschraubt werden kann.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R119", "heading": "Korrekte Entlüftung", "body": "Um eine optimale Funktion gewährleisten zu können, ist unbedingt auf den entsprechend korrekten Entlüftungsvorgang gemäß Anleitung an Leitung und Remote zu achten.", "full": "Korrekte Entlüftung\nUm eine optimale Funktion gewährleisten zu können, ist unbedingt auf den entsprechend korrekten Entlüftungsvorgang gemäß Anleitung an Leitung und Remote zu achten.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R120", "heading": "Leichte Beschädigungen", "body": "Leichte Beschädigungen an der Gleitfläche.\nDie Beschädigungen können zu verkürzten Serviceintervallen führen.", "full": "Leichte Beschädigungen\nLeichte Beschädigungen an der Gleitfläche.\nDie Beschädigungen können zu verkürzten Serviceintervallen führen.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R121", "heading": "Sattelstützklemmung", "body": "Bitte beachtet, dass das vorgegebene Drehmoment der Sattelstützklemmung, je nach Hersteller der Klemme, variieren kann. Rock Shox gibt ein maximales Drehmoment von 6,7Nm an, um die Funktion der Stütze zu gewährleisten.", "full": "Sattelstützklemmung\nBitte beachtet, dass das vorgegebene Drehmoment der Sattelstützklemmung, je nach Hersteller der Klemme, variieren kann. Rock Shox gibt ein maximales Drehmoment von 6,7Nm an, um die Funktion der Stütze zu gewährleisten.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R122", "heading": "Lieferverzögerung", "body": "Lieber Partner,\ndie voraussichtliche Verfügbarkeit liegt derzeit in KWxx.\nWir bemühen uns natürlich dies möglichst zu beschleunigen.\nVielen Dank für euer Verständnis und eure Geduld.", "full": "Lieferverzögerung\nLieber Partner,\ndie voraussichtliche Verfügbarkeit liegt derzeit in KWxx.\nWir bemühen uns natürlich dies möglichst zu beschleunigen.\nVielen Dank für euer Verständnis und eure Geduld.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R123", "heading": "Wartungsintervalle u.Fachpersonal", "body": "Um Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.\nZudem sollten  alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "full": "Wartungsintervalle u.Fachpersonal\nUm Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.\nZudem sollten  alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal durchgeführt werden sollten.", "type": "Hinweise"}, {"id": "ReverbSattelsttze_R124", "heading": "Reinigungshinweise", "body": "Die Komponenten sollten nicht mit einem Hochdruckstrahler gereinigt werden. Es sollten keine sauren oder fettlösenden Mittel verwendet werden. Die Sattelstütze und die Steuerung dürfen nicht in Reinigungsmittel oder Flüssigkeiten eingetaucht oder darin gelagert werden. Chemische Reinigungsmittel und Lösungsmittel können Kunststoffkomponenten beschädigen.", "full": "Reinigungshinweise\nDie Komponenten sollten nicht mit einem Hochdruckstrahler gereinigt werden. Es sollten keine sauren oder fettlösenden Mittel verwendet werden. Die Sattelstütze und die Steuerung dürfen nicht in Reinigungsmittel oder Flüssigkeiten eingetaucht oder darin gelagert werden. Chemische Reinigungsmittel und Lösungsmittel können Kunststoffkomponenten beschädigen.", "type": "Hinweise"}], "Antrieb": [{"id": "Antrieb_R144", "heading": "KVA Austausch", "body": "Lieber Partner,\nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA Austausch\nLieber Partner,\nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R145", "heading": "KVA - Keine Garantie möglich (äußere Krafteinwirkung)", "body": "Lieber Partner,\nfür og. Produkt können wir keine kostenlose Instandsetzung bzw. Austausch anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Austausch notwendig. Der Defekt ist auf äußere Krafteinflüsse zurück zu führen.\nWir können euch einen Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "full": "KVA - Keine Garantie möglich (äußere Krafteinwirkung)\nLieber Partner,\nfür og. Produkt können wir keine kostenlose Instandsetzung bzw. Austausch anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Austausch notwendig. Der Defekt ist auf äußere Krafteinflüsse zurück zu führen.\nWir können euch einen Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R146", "heading": "KVA - Keine Garantie möglich (Alter)", "body": "Lieber Partner,\nfür og. Produkt können wir leider keine kostenlose Instandsetzung bzw. Austausch anbieten.\nAuf Grund des Alters ist ein kostenpflichtiger Austausch notwendig.\nWir können euch einen Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "full": "KVA - Keine Garantie möglich (Alter)\nLieber Partner,\nfür og. Produkt können wir leider keine kostenlose Instandsetzung bzw. Austausch anbieten.\nAuf Grund des Alters ist ein kostenpflichtiger Austausch notwendig.\nWir können euch einen Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R147", "heading": "KVA neuer AXS PM Spider D1 / XX SL", "body": "Lieber Partner, \nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nDer Spider weist eine Beschädigung durch äußeren Krafteinfluss auf. Das Material ist eingedrückt und beschädigt dadurch die darunter liegenden Dehnmessstreifen.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA neuer AXS PM Spider D1 / XX SL\nLieber Partner, \nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nDer Spider weist eine Beschädigung durch äußeren Krafteinfluss auf. Das Material ist eingedrückt und beschädigt dadurch die darunter liegenden Dehnmessstreifen.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R148", "heading": "KVA - Hebeltausch; Kulanzangebot für zweiten Hebel", "body": "Lieber Partner,\nfür og. Produkt nehmen wir einen kostenfreien Austausch vor. Da sich dieser optisch vom bisher verbauten Hebel unterscheidet, bieten wir euch für den zweiten Hebel einen Kulanzpreis an. Bitte schickt uns hierfür den zweiten Hebel ein.\nWir können euch einen Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen. Diese setzt vorraus, dass ihr den Hebel mit eurer nächsten Einsendung zu uns schickt. Legt in diesem Falle bitte einen Ausdruck zu diesem Auftrag bei.\nMit freundlichen Grüßen", "full": "KVA - Hebeltausch; Kulanzangebot für zweiten Hebel\nLieber Partner,\nfür og. Produkt nehmen wir einen kostenfreien Austausch vor. Da sich dieser optisch vom bisher verbauten Hebel unterscheidet, bieten wir euch für den zweiten Hebel einen Kulanzpreis an. Bitte schickt uns hierfür den zweiten Hebel ein.\nWir können euch einen Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen. Diese setzt vorraus, dass ihr den Hebel mit eurer nächsten Einsendung zu uns schickt. Legt in diesem Falle bitte einen Ausdruck zu diesem Auftrag bei.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R149", "heading": "KVA verbogene Batteriekontakte", "body": "Lieber Partner,\ndie Kontakte im Batteriefach sind verbogen. Durch einen Defekt durch äußere Krafteinwirkung können wir euch keine kostenfreie Instandsetzung anbieten.\nDer Batteriefachdeckel muss beim Aufsetzen mit den entsprechenden Markierungen fluchten und dann erst im Uhrzeigersinn fest gezogen werden.\nIst dies nicht gegeben, verbiegen -wie auch als Bild angehangen- die Kontakte.\nDie Reparaturkosten belaufen sich in dem Fall auf netto € zzgl. 6,50€ Versandkosten.\nEs wird die gesamte Elektronikeinheit getauscht.\nBitte gebt uns innerhalb der nächsten 3 Tage eine Rückmeldung zu dem Angebot\nMit freundlichen Grüßen", "full": "KVA verbogene Batteriekontakte\nLieber Partner,\ndie Kontakte im Batteriefach sind verbogen. Durch einen Defekt durch äußere Krafteinwirkung können wir euch keine kostenfreie Instandsetzung anbieten.\nDer Batteriefachdeckel muss beim Aufsetzen mit den entsprechenden Markierungen fluchten und dann erst im Uhrzeigersinn fest gezogen werden.\nIst dies nicht gegeben, verbiegen -wie auch als Bild angehangen- die Kontakte.\nDie Reparaturkosten belaufen sich in dem Fall auf netto € zzgl. 6,50€ Versandkosten.\nEs wird die gesamte Elektronikeinheit getauscht.\nBitte gebt uns innerhalb der nächsten 3 Tage eine Rückmeldung zu dem Angebot\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R150", "heading": "KVA Hebelblatt defekt", "body": "Lieber Partner,\nAuf Grund des Alters und Verschleiß können wir für og. Hebel keine kostenlose Reparatur anbieten.\nDie Reparatur-/Servicekosten für das Hebelblatt belaufen sich inkl. neuer Elekotronikeinheit auf netto € zzgl. 6,50 € Versand.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA Hebelblatt defekt\nLieber Partner,\nAuf Grund des Alters und Verschleiß können wir für og. Hebel keine kostenlose Reparatur anbieten.\nDie Reparatur-/Servicekosten für das Hebelblatt belaufen sich inkl. neuer Elekotronikeinheit auf netto € zzgl. 6,50 € Versand.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R151", "heading": "KVA neuer T-Type Cage", "body": "Ein Ersatz im Rahmen der Garantie/Kulanzangebot ist hier nicht möglich.\nBei diesem Defekt handelt es sich um eine Beschädigung durch eine falsch durchgeführte Demontage.\nGemäß Anleitung muss der Anschlagbolzen gelöst werden, während der Cage am Schaltwerk montiert ist.\nDemontiert man den Cage zuerst und löst anschließend den Anschlagbolzen, springt die Feder aus der Wicklung.\nDaher bieten wir euch einen neuen Cage an. Es entstehen Kosten von netto € zzgl. 6,50€ Versandkosten.\nSiehe Manual oder Video Guide \"SRAM Eagle Transmission Pulley Cage Replacement\":\nhttps://www.youtube.com/watch?v=euBsn9g-sRA\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA neuer T-Type Cage\nEin Ersatz im Rahmen der Garantie/Kulanzangebot ist hier nicht möglich.\nBei diesem Defekt handelt es sich um eine Beschädigung durch eine falsch durchgeführte Demontage.\nGemäß Anleitung muss der Anschlagbolzen gelöst werden, während der Cage am Schaltwerk montiert ist.\nDemontiert man den Cage zuerst und löst anschließend den Anschlagbolzen, springt die Feder aus der Wicklung.\nDaher bieten wir euch einen neuen Cage an. Es entstehen Kosten von netto € zzgl. 6,50€ Versandkosten.\nSiehe Manual oder Video Guide \"SRAM Eagle Transmission Pulley Cage Replacement\":\nhttps://www.youtube.com/watch?v=euBsn9g-sRA\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R152", "heading": "Erinnerung 24h Frist", "body": "Lieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "full": "Erinnerung 24h Frist\nLieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R153", "heading": "Rücksendung auf Kundenwunsch", "body": "Produkt nach KVA auf Kundenwunsch unbearbeitet zurück.", "full": "Rücksendung auf Kundenwunsch\nProdukt nach KVA auf Kundenwunsch unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R154", "heading": "Rücksendung keine Rückmeldung auf KVA oder Anfrage", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "full": "Rücksendung keine Rückmeldung auf KVA oder Anfrage\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Antrieb_R125", "heading": "Garantietausch", "body": "Schaltwerk im Rahmen der Garantie ersetzt. Einmaliges Upgrade durch NX im Rahmen der Garantie.", "full": "Garantietausch\nSchaltwerk im Rahmen der Garantie ersetzt. Einmaliges Upgrade durch NX im Rahmen der Garantie.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R126", "heading": "Hebelblatt inkl. Elektronikeinheit", "body": "Hebel im Rahmen der Kulanz/Garantie instand gesetzt. Hebelblatt inkl. der kompletten Elektronikeinheit ausgetauscht. Die Kontakte im Batteriefach waren verbogen. Der Batteriefachdeckel muss beim Aufsetzen mit den entsprechenden Markierungen fluchten und dann erst im Uhrzeigersinn fest gezogen werden. Ist dies nicht gegeben, verbiegen -wie auch als Bild angehangen- die Kontakte.", "full": "Hebelblatt inkl. Elektronikeinheit\nHebel im Rahmen der Kulanz/Garantie instand gesetzt. Hebelblatt inkl. der kompletten Elektronikeinheit ausgetauscht. Die Kontakte im Batteriefach waren verbogen. Der Batteriefachdeckel muss beim Aufsetzen mit den entsprechenden Markierungen fluchten und dann erst im Uhrzeigersinn fest gezogen werden. Ist dies nicht gegeben, verbiegen -wie auch als Bild angehangen- die Kontakte.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R127", "heading": "Garantieaustausch RD T-Type mit Kettenschloss", "body": "Schaltwerk wurde im Rahmen der Garantie ausgetauscht.\nSpare parts gehen als Kundeneigentum wieder zurück.\nSchaltwerk muss nach Montageanleitung inkl. korrektem SetUp Key und Micro Adjustemnt Position eingestellt werden.\nHinweis: Bitte beachtet, dass unsere Powerlocks nur 1x verwendbar sind.\nEin neues Powerlock liegt im Rahmen der Kulanz bei.", "full": "Garantieaustausch RD T-Type mit Kettenschloss\nSchaltwerk wurde im Rahmen der Garantie ausgetauscht.\nSpare parts gehen als Kundeneigentum wieder zurück.\nSchaltwerk muss nach Montageanleitung inkl. korrektem SetUp Key und Micro Adjustemnt Position eingestellt werden.\nHinweis: Bitte beachtet, dass unsere Powerlocks nur 1x verwendbar sind.\nEin neues Powerlock liegt im Rahmen der Kulanz bei.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R128", "heading": "Kulanztausch", "body": "Kulanztausch.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "full": "Kulanztausch\nKulanztausch.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R129", "heading": "Firmware aufgespielt", "body": "Firmware update durchgeführt und Schaltwerk auf Funktion geprüft.\nDie Einstellungen waren sehr weit aussen.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.) ebenso sollte beachtet werden, dass der Gang \"klein-klein\" nicht schaltbar ist.", "full": "Firmware aufgespielt\nFirmware update durchgeführt und Schaltwerk auf Funktion geprüft.\nDie Einstellungen waren sehr weit aussen.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.) ebenso sollte beachtet werden, dass der Gang \"klein-klein\" nicht schaltbar ist.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R130", "heading": "Akku vorab", "body": "Akku im Rahmen der Kulanz vorab ersetzt.\nBitte entsorgen Sie den defekten Akku fachgerecht.", "full": "Akku vorab\nAkku im Rahmen der Kulanz vorab ersetzt.\nBitte entsorgen Sie den defekten Akku fachgerecht.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R131", "heading": "Vorablieferung", "body": "Einmalige Vorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "full": "Vorablieferung\nEinmalige Vorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R132", "heading": "Vorablieferung mit Upgrade", "body": "Vorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade.\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "full": "Vorablieferung mit Upgrade\nVorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade.\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Antrieb_R155", "heading": "Keine Mängel", "body": "Produkt geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "full": "Keine Mängel\nProdukt geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "type": "Kein Mängel feststellbar"}, {"id": "Antrieb_R156", "heading": "Knackende Kassette", "body": "Kassette geprüft zurück. Es konnte kein Mangel festgestellt werden.\nAufgrund der Beschichtung der Kassette und der Kette kann es auf den ersten Kilometern zu leichten Geräuschen kommen. Diese werden durch eine gewisse Einfahrzeit behoben.\nWICHTIG, das Einfahren sollte unter realen Bedingungen stattfinden (keine Fahrten auf Rollen oder anderen Trainingsgeräten.)", "full": "Knackende Kassette\nKassette geprüft zurück. Es konnte kein Mangel festgestellt werden.\nAufgrund der Beschichtung der Kassette und der Kette kann es auf den ersten Kilometern zu leichten Geräuschen kommen. Diese werden durch eine gewisse Einfahrzeit behoben.\nWICHTIG, das Einfahren sollte unter realen Bedingungen stattfinden (keine Fahrten auf Rollen oder anderen Trainingsgeräten.)", "type": "Kein Mängel feststellbar"}, {"id": "Antrieb_R157", "heading": "T-Type aufgebaut", "body": "Der Antrieb wurde aufgebaut und geprüft.\nAn Kassette und Schaltwerk wurden keine Mängel festgestellt. Alle Funktionen entsprechen unseren Spezifikationen.\nBitte beachtet unsere Montageanleitung und die Vorgaben zur Einstellung durch den SetUp Key und stellt vor Allem das Micro Adjustment passend zum Antrieb ein.", "full": "T-Type aufgebaut\nDer Antrieb wurde aufgebaut und geprüft.\nAn Kassette und Schaltwerk wurden keine Mängel festgestellt. Alle Funktionen entsprechen unseren Spezifikationen.\nBitte beachtet unsere Montageanleitung und die Vorgaben zur Einstellung durch den SetUp Key und stellt vor Allem das Micro Adjustment passend zum Antrieb ein.", "type": "Kein Mängel feststellbar"}, {"id": "Antrieb_R158", "heading": "T-Type Kette geprüft", "body": "Kette geprüft, es sind keine Mängel feststellbar.\nBitte beachtet, dass unsere Powerlocks nur 1x verwendbar sind.\nEin neues Powerlock liegt im Rahmen der  Kulanz bei.", "full": "T-Type Kette geprüft\nKette geprüft, es sind keine Mängel feststellbar.\nBitte beachtet, dass unsere Powerlocks nur 1x verwendbar sind.\nEin neues Powerlock liegt im Rahmen der  Kulanz bei.", "type": "Kein Mängel feststellbar"}, {"id": "Antrieb_R159", "heading": "Antriebskomponente aufgebaut", "body": "Der Antrieb wurde aufgebaut und geprüft.\nAm Produkt wurden keine Mängel festgestellt. Alle Funktionen entsprechen unseren Spezifikationen.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "full": "Antriebskomponente aufgebaut\nDer Antrieb wurde aufgebaut und geprüft.\nAm Produkt wurden keine Mängel festgestellt. Alle Funktionen entsprechen unseren Spezifikationen.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "type": "Kein Mängel feststellbar"}, {"id": "Antrieb_R160", "heading": "Kein Support mehr", "body": "Da für dieses Produkt keine Ersatzteile mehr hergestellt werden, kann durch den STS leider kein Service/Reparatur mehr angeboten werden.\nEine Anfrage bei unseren Großhändlern könnte evtl. noch zum Erfolg führen.", "full": "Kein Support mehr\nDa für dieses Produkt keine Ersatzteile mehr hergestellt werden, kann durch den STS leider kein Service/Reparatur mehr angeboten werden.\nEine Anfrage bei unseren Großhändlern könnte evtl. noch zum Erfolg führen.", "type": "Unbearbeitet zurück"}, {"id": "Antrieb_R161", "heading": "Rainbow Beschichtung geht ab", "body": "Bei der Reklamierten Abnutzung handelt es sich um einen normalen kosmetischen Verschleiß der Oberflächenbeschichtung.\nEs liegt sich hier um kein Produktmangel vor, die technischen Eigenschaften der Beschichtung sind weiterhin gegeben.", "full": "Rainbow Beschichtung geht ab\nBei der Reklamierten Abnutzung handelt es sich um einen normalen kosmetischen Verschleiß der Oberflächenbeschichtung.\nEs liegt sich hier um kein Produktmangel vor, die technischen Eigenschaften der Beschichtung sind weiterhin gegeben.", "type": "Unbearbeitet zurück"}, {"id": "Antrieb_R162", "heading": "Kurbel Pedalgewinde ausgerissen", "body": "Kurbel und Pedale geprüft.\nDer Schaden ist eindeutig durch lockere Pedale hervorgerufen worden.\nBitte beachten Sie dringend das geforderte Drehmoment von 54Nm.\nDes weiteren befindet sich hier das Pedalgewinde ausserhalb der Norm-Toleranzen.\nEin Ersatz im Rahmen der Garantie / Kulanz ist hier leider nicht möglich.\nKurbel und Pedale zurück.", "full": "Kurbel Pedalgewinde ausgerissen\nKurbel und Pedale geprüft.\nDer Schaden ist eindeutig durch lockere Pedale hervorgerufen worden.\nBitte beachten Sie dringend das geforderte Drehmoment von 54Nm.\nDes weiteren befindet sich hier das Pedalgewinde ausserhalb der Norm-Toleranzen.\nEin Ersatz im Rahmen der Garantie / Kulanz ist hier leider nicht möglich.\nKurbel und Pedale zurück.", "type": "Unbearbeitet zurück"}, {"id": "Antrieb_R163", "heading": "\"abfallen der Kette beim Rückwärts Pedalieren“", "body": "Konstruktionsbedingt kann dieses Phänomen durch den Schräglauf der Ketten und der fehlender Führung durch zB. eine Leitrolle (Schaltwerk) auftreten.\nBei unseren XG-Eagle-Kassetten haben wir diesem mit einer speziellen Zahnform entgegengewirkt, dieses Feature ist bei den PG Kassetten NX und SX jedoch nicht enthalten.\nZu beachten ist, dass hierdurch keine Einbußen hinsichtlich der Schaltperformance, Haltbarkeit oder Sicherheit einhergehen.\nEine kurze Korrektur der Kurbelstellung ist weiterhin möglich und ein herabfallen in Richtung Speichen ist bei korrekter Einstellung ausgeschlossen.\nBei weiteren Fragen stehen wir euch natürlich gerne zur Verfügung.", "full": "\"abfallen der Kette beim Rückwärts Pedalieren“\nKonstruktionsbedingt kann dieses Phänomen durch den Schräglauf der Ketten und der fehlender Führung durch zB. eine Leitrolle (Schaltwerk) auftreten.\nBei unseren XG-Eagle-Kassetten haben wir diesem mit einer speziellen Zahnform entgegengewirkt, dieses Feature ist bei den PG Kassetten NX und SX jedoch nicht enthalten.\nZu beachten ist, dass hierdurch keine Einbußen hinsichtlich der Schaltperformance, Haltbarkeit oder Sicherheit einhergehen.\nEine kurze Korrektur der Kurbelstellung ist weiterhin möglich und ein herabfallen in Richtung Speichen ist bei korrekter Einstellung ausgeschlossen.\nBei weiteren Fragen stehen wir euch natürlich gerne zur Verfügung.", "type": "Unbearbeitet zurück"}, {"id": "Antrieb_R164", "heading": "Verschleiß \"E-Bike Bandbreite\"", "body": "Die Kassette zeigt einen massiven Verschleiß im unteren Bereich der Kassette, der obere Bereich ist quasi ungenutzt.\nEin Ersatz im Rahmen der Garantie/ Kulanz ist hier leider nicht möglich.\nFür eine höhere Laufleistung empfiehlt sich die Bandbreite der Kassette möglichst komplett zu nutzen und die Größe des Kettenblatts entsprechend anzupassen.\nKassette zurück.", "full": "Verschleiß \"E-Bike Bandbreite\"\nDie Kassette zeigt einen massiven Verschleiß im unteren Bereich der Kassette, der obere Bereich ist quasi ungenutzt.\nEin Ersatz im Rahmen der Garantie/ Kulanz ist hier leider nicht möglich.\nFür eine höhere Laufleistung empfiehlt sich die Bandbreite der Kassette möglichst komplett zu nutzen und die Größe des Kettenblatts entsprechend anzupassen.\nKassette zurück.", "type": "Unbearbeitet zurück"}, {"id": "Antrieb_R142", "heading": "Service Austausch Hebelblatt inkl. Elektronikeinheit", "body": "Das Hebelblatt wurde inklusive der Elektronik kostenpflichtig ausgetauscht.\nDie Kontakte im Batteriefach waren verbogen. Der Batteriefachdeckel muss beim Aufsetzen mit den entsprechenden Markierungen fluchten und dann erst im Uhrzeigersinn fest gezogen werden.\nIst dies nicht gegeben, verbiegen die Kontakte", "full": "Service Austausch Hebelblatt inkl. Elektronikeinheit\nDas Hebelblatt wurde inklusive der Elektronik kostenpflichtig ausgetauscht.\nDie Kontakte im Batteriefach waren verbogen. Der Batteriefachdeckel muss beim Aufsetzen mit den entsprechenden Markierungen fluchten und dann erst im Uhrzeigersinn fest gezogen werden.\nIst dies nicht gegeben, verbiegen die Kontakte", "type": "Drivetrain"}, {"id": "Antrieb_R143", "heading": "Kostenpflichtiger Austausch", "body": "xx wurde zum Kulanzpreis ausgetauscht.", "full": "Kostenpflichtiger Austausch\nxx wurde zum Kulanzpreis ausgetauscht.", "type": "Drivetrain"}, {"id": "Antrieb_R133", "heading": "Demontage/ Montage Hinterrad T-Type Bike", "body": "Wenn alle Einstellungen vorgenommen wurden und irgendwann Mal zwecks Schlauchwechsel/Transport etc. das Hinterrad demontiert wurde, darf das Laufrad NICHT wieder festgezogen werden, während das Schaltwerk im Cage Lock oder im SetUp Lock ist. Es muss im RideMode angezogen werden, da man sonst die zuvor eingestellten Positionen wieder verfälscht.", "full": "Demontage/ Montage Hinterrad T-Type Bike\nWenn alle Einstellungen vorgenommen wurden und irgendwann Mal zwecks Schlauchwechsel/Transport etc. das Hinterrad demontiert wurde, darf das Laufrad NICHT wieder festgezogen werden, während das Schaltwerk im Cage Lock oder im SetUp Lock ist. Es muss im RideMode angezogen werden, da man sonst die zuvor eingestellten Positionen wieder verfälscht.", "type": "Hinweise"}, {"id": "Antrieb_R134", "heading": "Nicht-Verwendung Carbonpaste B-Bolt", "body": "Dem Kunden sollte DRINGEND nahe gelegt werden, keine Carbon Montagepaste mehr am B-Bolt zu verwenden. Siehe Anleitung.", "full": "Nicht-Verwendung Carbonpaste B-Bolt\nDem Kunden sollte DRINGEND nahe gelegt werden, keine Carbon Montagepaste mehr am B-Bolt zu verwenden. Siehe Anleitung.", "type": "Hinweise"}, {"id": "Antrieb_R135", "heading": "Re-set elektronisches Bauteil", "body": "Bei diesem Fehlerbild kann es helfen, wenn man elektronische Komponenten einem re-set unterzieht. Um ein diesen Re-set vorzunehmen, muss der Akku aus dem Produkt entfernt werden.\nDie 2 darunter liegenden Pins werden mit einem metallischen Gegenstand zeitgleich herunter gedrückt. Dadurch wird die restliche Spannung frei gelassen. Danach wird der Akku eingesetzt, während der AXS Button an dem jeweiligen Bauteil gedrückt wird. Dieser fängt an zu blinken.\nWährend dieses blinkt, muss dann entsprechend die aktuellste Firmware über die AXS-App aufgespielt werden.\nSollten nach wie vor Probleme mit dem Bauteil auftreten, könnt ihr gerne nochmals Kontakt mit uns aufnehmen.\nMit freundlichen Grüßen", "full": "Re-set elektronisches Bauteil\nBei diesem Fehlerbild kann es helfen, wenn man elektronische Komponenten einem re-set unterzieht. Um ein diesen Re-set vorzunehmen, muss der Akku aus dem Produkt entfernt werden.\nDie 2 darunter liegenden Pins werden mit einem metallischen Gegenstand zeitgleich herunter gedrückt. Dadurch wird die restliche Spannung frei gelassen. Danach wird der Akku eingesetzt, während der AXS Button an dem jeweiligen Bauteil gedrückt wird. Dieser fängt an zu blinken.\nWährend dieses blinkt, muss dann entsprechend die aktuellste Firmware über die AXS-App aufgespielt werden.\nSollten nach wie vor Probleme mit dem Bauteil auftreten, könnt ihr gerne nochmals Kontakt mit uns aufnehmen.\nMit freundlichen Grüßen", "type": "Hinweise"}, {"id": "Antrieb_R136", "heading": "Akku aufwecken", "body": "Lieber Partner,\nbitte versucht die Batterie wieder „aufzuwecken“ diese ist vermutlich tiefenentladen, geht dazu wie folgt vor:\n1. Ladekabel an das Ladegerät anschließen und Batterie einsetzen\n2. Ladegerät an Adapter Steckdose oder Laptop anschließen\n3. Wenn die LED rot aufleuchtet, Akku entnehmen und nach 5 Sekunden erneuert einsetzen\n5. Vorgehen  8-10 mal wiederholen bis die LED auf orange springt\n6. Akku vollständig aufladen\nSollte dies nicht zum Erfolg führen, bitte nochmals Kontakt zu uns aufnehmen.", "full": "Akku aufwecken\nLieber Partner,\nbitte versucht die Batterie wieder „aufzuwecken“ diese ist vermutlich tiefenentladen, geht dazu wie folgt vor:\n1. Ladekabel an das Ladegerät anschließen und Batterie einsetzen\n2. Ladegerät an Adapter Steckdose oder Laptop anschließen\n3. Wenn die LED rot aufleuchtet, Akku entnehmen und nach 5 Sekunden erneuert einsetzen\n5. Vorgehen  8-10 mal wiederholen bis die LED auf orange springt\n6. Akku vollständig aufladen\nSollte dies nicht zum Erfolg führen, bitte nochmals Kontakt zu uns aufnehmen.", "type": "Hinweise"}, {"id": "Antrieb_R137", "heading": "Korrekte Batterie verbauen", "body": "Um eine dauerhafte Beschädigung des Leistungsmessers durch Korrosion zu vermeiden, sollten AUSSCHLIESSLICH nicht wiederaufladbare AAA LithiumBatterien. Verwenden Sie in dem Leistungsmesser KEINE Alkali-Batterien bzw. aufladbare Lithium-Ionen- (Li-Ionen) oder NickelMetallhybrid (Ni-MH)-Akkus.", "full": "Korrekte Batterie verbauen\nUm eine dauerhafte Beschädigung des Leistungsmessers durch Korrosion zu vermeiden, sollten AUSSCHLIESSLICH nicht wiederaufladbare AAA LithiumBatterien. Verwenden Sie in dem Leistungsmesser KEINE Alkali-Batterien bzw. aufladbare Lithium-Ionen- (Li-Ionen) oder NickelMetallhybrid (Ni-MH)-Akkus.", "type": "Hinweise"}, {"id": "Antrieb_R138", "heading": "SLED Powermessung", "body": "Bitte beachtet, dass Powermeter dieser Bauart die Wattwerte über die Welle messen. Bei Fahrten über Unebenheiten können die Messwerte somit variieren.", "full": "SLED Powermessung\nBitte beachtet, dass Powermeter dieser Bauart die Wattwerte über die Welle messen. Bei Fahrten über Unebenheiten können die Messwerte somit variieren.", "type": "Hinweise"}, {"id": "Antrieb_R139", "heading": "Vorzeitiger Verschleiß von Kettenblatt/ Kassette bei Hard Chrome Ketten", "body": "Die Kassette zeigt einen massiven Verschleiß im unteren Bereich der Kassette, der obere Bereich ist quasi ungenutzt. / Das 33T Ritzel zeigt deutlichen Verschleiß.\nEin Ersatz im Rahmen der Garantie ist hier leider nicht möglich.\nFür eine höhere Laufleistung empfiehlt sich die Bandbreite des Antriebs möglichst komplett zu nutzen und die Übersetzung entsprechend anzupassen.\nFür eine Auswertung empfiehlt sich bei AXS Antrieben die SRAM AXS App.\nWir empfehlen einen Tausch der Kette vor 0.8% Längung.\nWurden einzelne Gänge sehr häufig genutzt, läuft das entsprechende Kettenblatt/ Ritzel schneller auf die Kette ein und wird unter Umständen nicht mehr mit einer neuen Kette harmonieren.\nHier kann durch die Nutzung der alten Kette häufig noch eine sehr hohe Laufleistung erreicht werden.\nUnsere Hard Chrome Ketten (X01/XX1 Eagle, Flattop, T-Type) weisen eine sehr hohe Labensdauer auf und können häufig den ganzen Verschleißzyklus des Antriebs genutzt werden.", "full": "Vorzeitiger Verschleiß von Kettenblatt/ Kassette bei Hard Chrome Ketten\nDie Kassette zeigt einen massiven Verschleiß im unteren Bereich der Kassette, der obere Bereich ist quasi ungenutzt. / Das 33T Ritzel zeigt deutlichen Verschleiß.\nEin Ersatz im Rahmen der Garantie ist hier leider nicht möglich.\nFür eine höhere Laufleistung empfiehlt sich die Bandbreite des Antriebs möglichst komplett zu nutzen und die Übersetzung entsprechend anzupassen.\nFür eine Auswertung empfiehlt sich bei AXS Antrieben die SRAM AXS App.\nWir empfehlen einen Tausch der Kette vor 0.8% Längung.\nWurden einzelne Gänge sehr häufig genutzt, läuft das entsprechende Kettenblatt/ Ritzel schneller auf die Kette ein und wird unter Umständen nicht mehr mit einer neuen Kette harmonieren.\nHier kann durch die Nutzung der alten Kette häufig noch eine sehr hohe Laufleistung erreicht werden.\nUnsere Hard Chrome Ketten (X01/XX1 Eagle, Flattop, T-Type) weisen eine sehr hohe Labensdauer auf und können häufig den ganzen Verschleißzyklus des Antriebs genutzt werden.", "type": "Hinweise"}, {"id": "Antrieb_R140", "heading": "T-TYPE Detailabfrage", "body": "Bevor wir den Auftrag bearbeiten können, benötigen wir zwecks Qualitätssicherung und Ursachenermittlung noch folgende Informationen:\n1.Fahrrad Hersteller + Modell + Rahmengröße\n2.MicroAdjust Position des Schaltwerks?\n3.Gewählte Setup Key Position (A / B) bei der Montage?\n4.Wo ist das Problem aufgefallen (Montageständer / während des Fahrbetriebs)?\n5.Was genau ist das Problem und auf welchem Ritzel ( Zähnezahl) tritt dieses auf?\n6.Behob ein anderes Schaltwerk das Problem?\n7.Behob eine andere Kassette das Problem?\nVielen Dank\nMit freundlichen Grüßen", "full": "T-TYPE Detailabfrage\nBevor wir den Auftrag bearbeiten können, benötigen wir zwecks Qualitätssicherung und Ursachenermittlung noch folgende Informationen:\n1.Fahrrad Hersteller + Modell + Rahmengröße\n2.MicroAdjust Position des Schaltwerks?\n3.Gewählte Setup Key Position (A / B) bei der Montage?\n4.Wo ist das Problem aufgefallen (Montageständer / während des Fahrbetriebs)?\n5.Was genau ist das Problem und auf welchem Ritzel ( Zähnezahl) tritt dieses auf?\n6.Behob ein anderes Schaltwerk das Problem?\n7.Behob eine andere Kassette das Problem?\nVielen Dank\nMit freundlichen Grüßen", "type": "Hinweise"}, {"id": "Antrieb_R141", "heading": "Eagle 70/ 90 Detailabfrage Kettenabwurf", "body": "Lieber Partner,\nZur Bearbeitung der Anfrage benötigen wir noch ein paar Informationen:\n- Ist der Abwurf nur im Schaltvorgang (dynamisch) oder auch wenn bereits im 52er Ritzel?\n- Besteht eine generelle schlechte Schaltperformance, oder „nur“ der Abwurf nach hinten? \nAls Hinweis dazu: Der Kettenabwurf wird begünstigt, indem man den Trigger auch nach dem Schaltvorgang noch gedrückt hält. Wir halten dazu an, nur den Schaltimpuls zu geben und den Trigger dann los zu lassen und nicht weiter gedrückt zu halten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "full": "Eagle 70/ 90 Detailabfrage Kettenabwurf\nLieber Partner,\nZur Bearbeitung der Anfrage benötigen wir noch ein paar Informationen:\n- Ist der Abwurf nur im Schaltvorgang (dynamisch) oder auch wenn bereits im 52er Ritzel?\n- Besteht eine generelle schlechte Schaltperformance, oder „nur“ der Abwurf nach hinten? \nAls Hinweis dazu: Der Kettenabwurf wird begünstigt, indem man den Trigger auch nach dem Schaltvorgang noch gedrückt hält. Wir halten dazu an, nur den Schaltimpuls zu geben und den Trigger dann los zu lassen und nicht weiter gedrückt zu halten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "type": "Hinweise"}], "Bremsen": [{"id": "Bremsen_R189", "heading": "KVA Austausch", "body": "Lieber Partner,\nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA Austausch\nLieber Partner,\nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Bremsen_R190", "heading": "KVA aufgequollene Dichtung", "body": "Lieber Partner,\nauf Grund von aufgequollenen Dichtungen, welche erfahrungsgemäß auf herstellerfremde Flüssigkeiten, wie Reiniger oder sogar das falsche Bremsmedium zurück zu führen sind, muss das Produkt kostenpflichtig ausgetauscht werden. Andere Hersteller benutzen andere Additive in ihren Flüssigkeiten, welche zu einer Inkompatibilität mit unseren Produkten führen können. Als Folge quillen die Dichtungen auf.Der Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA aufgequollene Dichtung\nLieber Partner,\nauf Grund von aufgequollenen Dichtungen, welche erfahrungsgemäß auf herstellerfremde Flüssigkeiten, wie Reiniger oder sogar das falsche Bremsmedium zurück zu führen sind, muss das Produkt kostenpflichtig ausgetauscht werden. Andere Hersteller benutzen andere Additive in ihren Flüssigkeiten, welche zu einer Inkompatibilität mit unseren Produkten führen können. Als Folge quillen die Dichtungen auf.Der Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Bremsen_R191", "heading": "KVA - Keine Garantie möglich\nLieber Partner,", "body": "für og. Produkt können wir keine kostenlose Instandsetzung bzw. Austausch anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service/ Austausch notwendig. Diesen können wir euch zum Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm Schäden zu vermeiden weist den Kunden bitte auf unsere empfohlenen Pflege-/ und Wartungshinweise hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA - Keine Garantie möglich\nLieber Partner,\nfür og. Produkt können wir keine kostenlose Instandsetzung bzw. Austausch anbieten.\nAuf Grund des Alters, Verschleiß und Verschmutzung ist hier ein Service/ Austausch notwendig. Diesen können wir euch zum Kulanzpreis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm Schäden zu vermeiden weist den Kunden bitte auf unsere empfohlenen Pflege-/ und Wartungshinweise hin.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Bremsen_R192", "heading": "Erinnerung 24h Frist", "body": "Lieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "full": "Erinnerung 24h Frist\nLieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "type": "KVA und Rücksendung"}, {"id": "Bremsen_R193", "heading": "Rücksendung auf Kundenwunsch", "body": "Produkt nach KVA auf Kundenwunsch unbearbeitet zurück.", "full": "Rücksendung auf Kundenwunsch\nProdukt nach KVA auf Kundenwunsch unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Bremsen_R194", "heading": "Rücksendung keine Rückmeldung auf KVA oder Anfrage", "body": "Da wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "full": "Rücksendung keine Rückmeldung auf KVA oder Anfrage\nDa wir auch nach mehrfacher Kontaktaufnahme leider keine Rückmeldung auf unsere Anfrage bekommen haben, schicken wir das Produkt unbearbeitet zurück.", "type": "KVA und Rücksendung"}, {"id": "Bremsen_R168", "heading": "Bremssattel-Überarbeitung", "body": "Bremssattel im Rahmen der Garantie/ Kulanz überarbeitet und auf Funktion geprüft", "full": "Bremssattel-Überarbeitung\nBremssattel im Rahmen der Garantie/ Kulanz überarbeitet und auf Funktion geprüft", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R169", "heading": "Bremssattel Maven gereinigt", "body": "Bremssattel im Rahmen der Garantie überarbeitet und auf Funktion geprüft. Dichtungen geprüft und Bremssattel gereinigt.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "full": "Bremssattel Maven gereinigt\nBremssattel im Rahmen der Garantie überarbeitet und auf Funktion geprüft. Dichtungen geprüft und Bremssattel gereinigt.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R170", "heading": "Maven entlüftet, lockere Überwurfmutter\nBremssystem geprüft, montiert, befüllt und entlüftet;", "body": "Keine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nHINWEIS: Die Drehmomente an Hebel und Sattel wurden an der Überwurfmutter nicht eingehalten. Sie müssen mit 8Nm angezogen werden. Dies war nicht gegeben und beeinflusst das Bremsverhalten negativ.", "full": "Maven entlüftet, lockere Überwurfmutter\nBremssystem geprüft, montiert, befüllt und entlüftet;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nHINWEIS: Die Drehmomente an Hebel und Sattel wurden an der Überwurfmutter nicht eingehalten. Sie müssen mit 8Nm angezogen werden. Dies war nicht gegeben und beeinflusst das Bremsverhalten negativ.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R171", "heading": "Hebeltausch Kulanz", "body": "Hebel im Rahmen der Kulanz ausgetauscht.\nBremse entlüftet und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "full": "Hebeltausch Kulanz\nHebel im Rahmen der Kulanz ausgetauscht.\nBremse entlüftet und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R172", "heading": "Hebeltausch Garantie", "body": "Hebel im Rahmen der Garantie getauscht.\nBremse entlüftet, gereinigt und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "full": "Hebeltausch Garantie\nHebel im Rahmen der Garantie getauscht.\nBremse entlüftet, gereinigt und auf Funktion geprüft.\nLeichte Gebrauchsspuren vorhanden. Keine Auswirkungen auf die Funktion", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R173", "heading": "Hebeltausch Upgrade auf RSC", "body": "Der Hebel wurde im Rahmen der Kulanz/ Garantie ausgetauscht und in diesem Zuge auf RSC upgegradet. Es werden zwei Hebel versandt, damit der Kunde rechts wie links gleiche Einstellmöglichkeiten hat.", "full": "Hebeltausch Upgrade auf RSC\nDer Hebel wurde im Rahmen der Kulanz/ Garantie ausgetauscht und in diesem Zuge auf RSC upgegradet. Es werden zwei Hebel versandt, damit der Kunde rechts wie links gleiche Einstellmöglichkeiten hat.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R174", "heading": "Vorabaustausch Hebel Garantie", "body": "Vorab-Ersatzteillieferung im Rahmen der Garantie.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) bei Ihrer nächsten Lieferung zur Entlastung an uns zurück.", "full": "Vorabaustausch Hebel Garantie\nVorab-Ersatzteillieferung im Rahmen der Garantie.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) bei Ihrer nächsten Lieferung zur Entlastung an uns zurück.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R175", "heading": "Vorabaustausch Hebel Kulanz", "body": "Vorab-Ersatzteillieferung im Rahmen der Kulanz.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) bei Ihrer nächsten Lieferung zur Entlastung an uns zurück.", "full": "Vorabaustausch Hebel Kulanz\nVorab-Ersatzteillieferung im Rahmen der Kulanz.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) bei Ihrer nächsten Lieferung zur Entlastung an uns zurück.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R176", "heading": "Road Hebel", "body": "", "full": "Road Hebel", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R177", "heading": "Hydro Reparatur - Ausgleichsblase", "body": "Ausgleichsblase im Rahmen der Kulanz erneuert.\nBremse entlüftet, gereinigt und auf Funktion geprüft.\nUm Schäden zu vermeiden empfehlen wir einen regelmäßigen Austausch der Bremsflüssigkeit, für maximale Performance einmal Jährlich.", "full": "Hydro Reparatur - Ausgleichsblase\nAusgleichsblase im Rahmen der Kulanz erneuert.\nBremse entlüftet, gereinigt und auf Funktion geprüft.\nUm Schäden zu vermeiden empfehlen wir einen regelmäßigen Austausch der Bremsflüssigkeit, für maximale Performance einmal Jährlich.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Bremsen_R165", "heading": "Kostenpflichtiger Austausch", "body": "xx wurde zum Kulanzpreis ausgetauscht.", "full": "Kostenpflichtiger Austausch\nxx wurde zum Kulanzpreis ausgetauscht.", "type": "Service"}, {"id": "Bremsen_R166", "heading": "Hydro Road Reparatur", "body": "Bremse im Rahmen der Garantie instand gesetzt.\nHebel zerlegt und gereinigt.\nLever Internal sowie Ausgleichsblase erneuert und geschmiert.\nBremse komplett entlüftet, gereinigt und auf Funktion geprüft.", "full": "Hydro Road Reparatur\nBremse im Rahmen der Garantie instand gesetzt.\nHebel zerlegt und gereinigt.\nLever Internal sowie Ausgleichsblase erneuert und geschmiert.\nBremse komplett entlüftet, gereinigt und auf Funktion geprüft.", "type": "Service"}, {"id": "Bremsen_R167", "heading": "Hydro Road Reparatur - Kostenpflichtig", "body": "Schalt-/ Bremshebel kostenpflichtig instand gesetzt.\nHebel zerlegt und gereinigt.\nLever Internal sowie Ausgleichsblase erneuert und geschmiert.\nSchaltgetriebe gereinigt, neu geschmiert und auf Funktion geprüft.\nBremse komplett entlüftet, gereinigt und auf Funktion geprüft.", "full": "Hydro Road Reparatur - Kostenpflichtig\nSchalt-/ Bremshebel kostenpflichtig instand gesetzt.\nHebel zerlegt und gereinigt.\nLever Internal sowie Ausgleichsblase erneuert und geschmiert.\nSchaltgetriebe gereinigt, neu geschmiert und auf Funktion geprüft.\nBremse komplett entlüftet, gereinigt und auf Funktion geprüft.", "type": "Service"}, {"id": "Bremsen_R195", "heading": "Keine Mängel, korrekte Entlüftung", "body": "Bremssystem geprüft; entlüftet und Kolben mobilisiert.\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nSowohl Sattel und Leitung als auch Hebel sollten gemäß Anleitung korrekt entlüftet werden.\nDie Leitung darf innerhalb des Rahmens nicht geknickt werden.\nDie Kolben müssen stets mobilisiert werden.", "full": "Keine Mängel, korrekte Entlüftung\nBremssystem geprüft; entlüftet und Kolben mobilisiert.\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nSowohl Sattel und Leitung als auch Hebel sollten gemäß Anleitung korrekt entlüftet werden.\nDie Leitung darf innerhalb des Rahmens nicht geknickt werden.\nDie Kolben müssen stets mobilisiert werden.", "type": "Kein Mängel feststellbar"}, {"id": "Bremsen_R196", "heading": "Keine Mängel, Maven Produktionsrückstände", "body": "Bremssattel inkl.  Hebel entlüftet und gehangen. Kein Mineralölaustritt oder Druckpunktverlust.\nEs handelt sich nicht um austretendes Öl, sondern um Rückstände aus der Produktion. Bremssattel gereinigt.\nBremssystem geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen. Bremse geht inkl. Zubehör zurück.", "full": "Keine Mängel, Maven Produktionsrückstände\nBremssattel inkl.  Hebel entlüftet und gehangen. Kein Mineralölaustritt oder Druckpunktverlust.\nEs handelt sich nicht um austretendes Öl, sondern um Rückstände aus der Produktion. Bremssattel gereinigt.\nBremssystem geprüft;\nKeine Mängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen. Bremse geht inkl. Zubehör zurück.", "type": "Kein Mängel feststellbar"}, {"id": "Bremsen_R178", "heading": "Maven wandernden Druckpunkt überprüfen", "body": "Bei oben genanntem Fehlerbild, ist eine mögliche Ursache, dass die Überwurfmutter am Hebel/ Bremssattel nicht ordnungsgemäß angezogen wurde. Gemäß Anleitung, sollte diese mit 8Nm angezogen werden. Bitte stellt sicher, dass dies erfüllt wurde. \nZusätzlich kann ein wandernder Druckpunt auch durch in fehlerhaftes Entlüften entstehen. Das PadAdvancement/ Piston Massage muss zwangsweise nach Anleitung durchgeführt werden. Am Ende dessen empfehlen wir zusätzlich, den Druckpunkt mit eingebautem BleedBlock zu testen. Der Hebel darf nicht mit montierten Belägen separat entlüftet werden, dies würde zu einer Überfüllung des Systems führen.\nDie Beläge können dann eingebaut werden, inkl. einer Transportsicherung und der Hebel kann dann einige Male gezogen werden. Das führt dazu, dass die Kolben gleichmäßig ausfahren.\nSollte das Problem dennoch bestehen, könnt ihr die Bremse einsenden (mindestens Hebel und Sattel, wenn möglich mit Leitung).", "full": "Maven wandernden Druckpunkt überprüfen\nBei oben genanntem Fehlerbild, ist eine mögliche Ursache, dass die Überwurfmutter am Hebel/ Bremssattel nicht ordnungsgemäß angezogen wurde. Gemäß Anleitung, sollte diese mit 8Nm angezogen werden. Bitte stellt sicher, dass dies erfüllt wurde. \nZusätzlich kann ein wandernder Druckpunt auch durch in fehlerhaftes Entlüften entstehen. Das PadAdvancement/ Piston Massage muss zwangsweise nach Anleitung durchgeführt werden. Am Ende dessen empfehlen wir zusätzlich, den Druckpunkt mit eingebautem BleedBlock zu testen. Der Hebel darf nicht mit montierten Belägen separat entlüftet werden, dies würde zu einer Überfüllung des Systems führen.\nDie Beläge können dann eingebaut werden, inkl. einer Transportsicherung und der Hebel kann dann einige Male gezogen werden. Das führt dazu, dass die Kolben gleichmäßig ausfahren.\nSollte das Problem dennoch bestehen, könnt ihr die Bremse einsenden (mindestens Hebel und Sattel, wenn möglich mit Leitung).", "type": "Hinweise"}, {"id": "Bremsen_R179", "heading": "Maven Leaking HEBEL überprüfen", "body": "Um festzustellen, ob es sich um einen wiederkehrenden Ölaustritt handelt oder nicht, ratet dem Kunden folgendes:\n1) Ziehe die Überwurfmutter auf 8 Nm an, sollte die verölte Stelle in der Nähe der Überwurfmutter liegen.\n2) Reinige die Bremse mit Isopropylalkohol.\n3) Stelle den Hebelweg ganz nach Außen. Denke daran, die Anzahl der Klicks zu zählen oder notiere die vorher gemessene Reichweite.\n4) Ziehe den Hebel mit 2 Fingern im Fahrradständer 2-3 Sekunden lang bis zu 5 Mal kräftig durch. Ziehe den Hebel nicht ganz bis zum Lenker.\n5) Reinige die Bremse noch 1 Mal mit Isopropylalkohol.\n6) Ziehe mit 2 Fingern 2-3 Sekunden lang bis zu 5 Mal kräftig am Hebel während das Bike noch im Montageständer hängt. Ziehe den Hebel dabei nicht ganz bis zum Lenker.\n7) Wenn das Öl immer noch austritt, tausche das betroffene Produkt aus. Ist dies nicht der Fall, stelle die Reichweite auf die in Schritt 3 gemessene Ausgangsposition ein.", "full": "Maven Leaking HEBEL überprüfen\nUm festzustellen, ob es sich um einen wiederkehrenden Ölaustritt handelt oder nicht, ratet dem Kunden folgendes:\n1) Ziehe die Überwurfmutter auf 8 Nm an, sollte die verölte Stelle in der Nähe der Überwurfmutter liegen.\n2) Reinige die Bremse mit Isopropylalkohol.\n3) Stelle den Hebelweg ganz nach Außen. Denke daran, die Anzahl der Klicks zu zählen oder notiere die vorher gemessene Reichweite.\n4) Ziehe den Hebel mit 2 Fingern im Fahrradständer 2-3 Sekunden lang bis zu 5 Mal kräftig durch. Ziehe den Hebel nicht ganz bis zum Lenker.\n5) Reinige die Bremse noch 1 Mal mit Isopropylalkohol.\n6) Ziehe mit 2 Fingern 2-3 Sekunden lang bis zu 5 Mal kräftig am Hebel während das Bike noch im Montageständer hängt. Ziehe den Hebel dabei nicht ganz bis zum Lenker.\n7) Wenn das Öl immer noch austritt, tausche das betroffene Produkt aus. Ist dies nicht der Fall, stelle die Reichweite auf die in Schritt 3 gemessene Ausgangsposition ein.", "type": "Hinweise"}, {"id": "Bremsen_R180", "heading": "Maven Leaking BREMSSATTEL überprüfen", "body": "Es handelt sich in der Regel nicht um austretendes Öl, sondern um Rückstände aus der Produktion. Unser Öl ist grün, insofern die Flüssigkeit an der Bremssattelnaht nicht auch grün ist, handelt es sich nicht um austretendes Öl.\nDie Reinigung des Sattels wird wie folgt durchgeführt:\n1) Baue die Beläge aus und setze unseren Bleedblock ein\n2) Reinige die Bremse mit Isopropylalkohol\n3) Umfasse den Sattel mit einem Tuch und entferne Überreste mit einer Druckluftpistole\n4) Wiederhole den Vorgang der Reinigung nochmals\n5) Der Bleedblock sitzt immernoch im Bremssattel; ziehe den Hebel und schaue nach, ob die Naht immernoch Blasen wirft", "full": "Maven Leaking BREMSSATTEL überprüfen\nEs handelt sich in der Regel nicht um austretendes Öl, sondern um Rückstände aus der Produktion. Unser Öl ist grün, insofern die Flüssigkeit an der Bremssattelnaht nicht auch grün ist, handelt es sich nicht um austretendes Öl.\nDie Reinigung des Sattels wird wie folgt durchgeführt:\n1) Baue die Beläge aus und setze unseren Bleedblock ein\n2) Reinige die Bremse mit Isopropylalkohol\n3) Umfasse den Sattel mit einem Tuch und entferne Überreste mit einer Druckluftpistole\n4) Wiederhole den Vorgang der Reinigung nochmals\n5) Der Bleedblock sitzt immernoch im Bremssattel; ziehe den Hebel und schaue nach, ob die Naht immernoch Blasen wirft", "type": "Hinweise"}, {"id": "Bremsen_R181", "heading": "Justieren des Abstands der Scheibenbremsbeläge PAD ADVANCEMENT", "body": "Hinweis:\nKeine DOT-Bremsflüssigkeit und kein Schmierfett auf Bremssattelkolben auftragen, wenn  Wartungsmaßnahmen durchgeführt werden.\nDie Verwendung von DOT-Bremsflüssigkeit oder Schmierfett kann die Bremsleistung beeinträchtigen und zum Schleifen der Bremsscheibe führen.\nZum Justieren des Bremsbelagabstands das folgende Verfahren durchgeführt werden:\n-Entfernen des Laufrads von dem betroffenen Bremssattel. Platziere die 2,8-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen.\n-Ziehe den Bremshebel 5 Mal kräftig (ca. 10 kg).\n-Entferne den Belagspreizer aus dem Bremssattel und platziere die 2,4-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen.\n-Ziehe den Bremshebel 5 Mal leicht (ca. 2 kg oder weniger).\n-Entferne den SRAM-Belagspreizer.\n-Einbau des Laufrads und mittige Zentrierung des Bremssattels", "full": "Justieren des Abstands der Scheibenbremsbeläge PAD ADVANCEMENT\nHinweis:\nKeine DOT-Bremsflüssigkeit und kein Schmierfett auf Bremssattelkolben auftragen, wenn  Wartungsmaßnahmen durchgeführt werden.\nDie Verwendung von DOT-Bremsflüssigkeit oder Schmierfett kann die Bremsleistung beeinträchtigen und zum Schleifen der Bremsscheibe führen.\nZum Justieren des Bremsbelagabstands das folgende Verfahren durchgeführt werden:\n-Entfernen des Laufrads von dem betroffenen Bremssattel. Platziere die 2,8-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen.\n-Ziehe den Bremshebel 5 Mal kräftig (ca. 10 kg).\n-Entferne den Belagspreizer aus dem Bremssattel und platziere die 2,4-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen.\n-Ziehe den Bremshebel 5 Mal leicht (ca. 2 kg oder weniger).\n-Entferne den SRAM-Belagspreizer.\n-Einbau des Laufrads und mittige Zentrierung des Bremssattels", "type": "Hinweise"}, {"id": "Bremsen_R182", "heading": "Justieren der Rückstellung von Scheibenbremsbeläge", "body": "Wenn der Freiraum zwischen den Bremsbelägen und der Bremsscheibe nach Durchführung des Verfahrens zum Justieren des Belagabstands immer noch zu gering ist, führe das folgende Verfahren aus, um die Rückstelldistanz zwischen den Bremssattelkolben zu justieren:\n-Entferne das Laufrad von dem betroffenen Bremssattel.\n-Platziere die 2,8-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen und entfernen diesen, ohne den Bremshebel zu ziehen.\n-Platziere die 2,4-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen.\n-Ziehe den Bremshebel 5 Mal leicht (ca. 1,8 kg oder weniger).\n-Lass das System für 12 bis 24 Stunden unverändert, damit es sich setzt. Entferne den SRAM-Belagspreizer.\n-Baue das Laufrad wieder ein und zentriere den Bremssattel mittig", "full": "Justieren der Rückstellung von Scheibenbremsbeläge\nWenn der Freiraum zwischen den Bremsbelägen und der Bremsscheibe nach Durchführung des Verfahrens zum Justieren des Belagabstands immer noch zu gering ist, führe das folgende Verfahren aus, um die Rückstelldistanz zwischen den Bremssattelkolben zu justieren:\n-Entferne das Laufrad von dem betroffenen Bremssattel.\n-Platziere die 2,8-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen und entfernen diesen, ohne den Bremshebel zu ziehen.\n-Platziere die 2,4-mm-Seite eines SRAM-Belagspreizers zwischen den Bremsbelägen.\n-Ziehe den Bremshebel 5 Mal leicht (ca. 1,8 kg oder weniger).\n-Lass das System für 12 bis 24 Stunden unverändert, damit es sich setzt. Entferne den SRAM-Belagspreizer.\n-Baue das Laufrad wieder ein und zentriere den Bremssattel mittig", "type": "Hinweise"}, {"id": "Bremsen_R183", "heading": "Verwendung von Mineralöl MTB Bremsen", "body": "Auf Grund der Verwendung von Mineralöl ist die Bremse irreparabel Beschädigt.\nDie Dichtungen zeigen klare Symptome dafür auf Grund der Oberfläche und Verformung.\nUm eine sichere Funktion wieder herzustellen wäre der Tausch aller Dichtungen sowie der Leitung nötig. Dazu müsste alles Bauteile gründlich gereinigt werden. Dies kann durch den STS nicht angeboten werden. Alternativ könnt ihr euch an unsere Servicepartner wenden.\nBremse unbearbeitet zurück.\nUm Schäden zu vermeiden, beachtet bitte, dass alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal nach Anleitung durchgeführt werden sollten.", "full": "Verwendung von Mineralöl MTB Bremsen\nAuf Grund der Verwendung von Mineralöl ist die Bremse irreparabel Beschädigt.\nDie Dichtungen zeigen klare Symptome dafür auf Grund der Oberfläche und Verformung.\nUm eine sichere Funktion wieder herzustellen wäre der Tausch aller Dichtungen sowie der Leitung nötig. Dazu müsste alles Bauteile gründlich gereinigt werden. Dies kann durch den STS nicht angeboten werden. Alternativ könnt ihr euch an unsere Servicepartner wenden.\nBremse unbearbeitet zurück.\nUm Schäden zu vermeiden, beachtet bitte, dass alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal nach Anleitung durchgeführt werden sollten.", "type": "Hinweise"}, {"id": "Bremsen_R184", "heading": "Verwendung von Mineralöl RR Bremsen", "body": "Auf Grund der Verwendung von Mineralöl ist die Bremse irreparabel Beschädigt.\nDie Dichtungen zeigen klare Symptome durch Struktur und Verformung.\nDa es sich hier um ein Kunststoffgehäuse handelt, welches wie die Dichtungen und Leitung auf DOT 5.1 Bremsflüssigkeit ausgelegt ist, raten wir aus Sicherheitsgründen von einer weiteren Nutzung ab und empfehlen die Bremse komplett zu ersetzten.\nBremse unbearbeitet zurück.\nUm Schäden zu vermeiden, beachtet bitte, dass alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal nach Anleitung durchgeführt werden sollten.", "full": "Verwendung von Mineralöl RR Bremsen\nAuf Grund der Verwendung von Mineralöl ist die Bremse irreparabel Beschädigt.\nDie Dichtungen zeigen klare Symptome durch Struktur und Verformung.\nDa es sich hier um ein Kunststoffgehäuse handelt, welches wie die Dichtungen und Leitung auf DOT 5.1 Bremsflüssigkeit ausgelegt ist, raten wir aus Sicherheitsgründen von einer weiteren Nutzung ab und empfehlen die Bremse komplett zu ersetzten.\nBremse unbearbeitet zurück.\nUm Schäden zu vermeiden, beachtet bitte, dass alle Reparatur- und Wartungsarbeiten im Zweifelsfall nur durch geschultes Fachpersonal nach Anleitung durchgeführt werden sollten.", "type": "Hinweise"}, {"id": "Bremsen_R185", "heading": "Bremsen überhitzt", "body": "Die Bremsanlage wurde geprüft;\nEs sind keine Produktmängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEine Neubefüllung sowie Entlüftung der Bremse zeigte, dass sich übermäßig Luft in dem System befand, dies beeinflusst neben dem Alter der Bremsflüssigkeit natürlich deutlich die Performance sowie Druckstabilität.\nDer Zustand der Bremsscheiben deutet auf eine massive Überhitzung hin, dies kann durch eine lange Dauerbremsung unter hoher Last auftreten.\nWie alle Bremssysteme und im MTB gebrauch auch üblich sollte die Bremse zwischendurch gelöst werden um eine Rückstellung und somit Kühlung zu gewährleisten.\nFür eine maximale Performance sowie Hitzestabilität empfehlen wir die Flüssigkeit Jährlich zu erneuern.\nFür mehr Standfestigkeit empfehlen wir die Verwendung von größeren Bremsscheiben.\nDie Bremsanlage wurde im Rahmen der Kulanz neu befüllt und entlüftet, des Weiteren wurden die Bremsbeläge einmalig kostenfrei erneuert.\nEin Tausch der Bremsscheiben und ein entsprechender Einbremsvorgang ist hier unabbringlich.", "full": "Bremsen überhitzt\nDie Bremsanlage wurde geprüft;\nEs sind keine Produktmängel feststellbar.\nAlle Funktionen entsprechen unseren Spezifikationen.\nEine Neubefüllung sowie Entlüftung der Bremse zeigte, dass sich übermäßig Luft in dem System befand, dies beeinflusst neben dem Alter der Bremsflüssigkeit natürlich deutlich die Performance sowie Druckstabilität.\nDer Zustand der Bremsscheiben deutet auf eine massive Überhitzung hin, dies kann durch eine lange Dauerbremsung unter hoher Last auftreten.\nWie alle Bremssysteme und im MTB gebrauch auch üblich sollte die Bremse zwischendurch gelöst werden um eine Rückstellung und somit Kühlung zu gewährleisten.\nFür eine maximale Performance sowie Hitzestabilität empfehlen wir die Flüssigkeit Jährlich zu erneuern.\nFür mehr Standfestigkeit empfehlen wir die Verwendung von größeren Bremsscheiben.\nDie Bremsanlage wurde im Rahmen der Kulanz neu befüllt und entlüftet, des Weiteren wurden die Bremsbeläge einmalig kostenfrei erneuert.\nEin Tausch der Bremsscheiben und ein entsprechender Einbremsvorgang ist hier unabbringlich.", "type": "Hinweise"}, {"id": "Bremsen_R186", "heading": "Monoblock zu 2 Piece Caliper Montage", "body": "Für die Montage des 2Piece Bremssattels entfernen Sie den verpressten Leitungsabgang und verwenden sie das mitgelieferte Kürzungskit mit Kompressionsmutter.", "full": "Monoblock zu 2 Piece Caliper Montage\nFür die Montage des 2Piece Bremssattels entfernen Sie den verpressten Leitungsabgang und verwenden sie das mitgelieferte Kürzungskit mit Kompressionsmutter.", "type": "Hinweise"}, {"id": "Bremsen_R187", "heading": "Geräusche/Quitschen/Stottern", "body": "Oft resultiert ein Quietschen / Rubbeln aus mehreren Faktoren wie z.B falsches Einbremsen, zu loose/ schlecht spannende Schnellspanner etc.\nScheiben wie z.B. die Centerline Scheiben sind so designed, das diese Geräusche minimiert werden. (Design der Fräsungen, Rundes Außenprofil)\nEin Tausch der Scheiben im Rahmen der Garantie ist hier leider nicht möglich.", "full": "Geräusche/Quitschen/Stottern\nOft resultiert ein Quietschen / Rubbeln aus mehreren Faktoren wie z.B falsches Einbremsen, zu loose/ schlecht spannende Schnellspanner etc.\nScheiben wie z.B. die Centerline Scheiben sind so designed, das diese Geräusche minimiert werden. (Design der Fräsungen, Rundes Außenprofil)\nEin Tausch der Scheiben im Rahmen der Garantie ist hier leider nicht möglich.", "type": "Hinweise"}, {"id": "Bremsen_R188", "heading": "Reinigung Bremshebel", "body": "Der Bremshebel sollte bei jeder Entlüftung / Kontakt mit Bremsflüssigkeit ordnungsgemäß gereinigt werden, um Beschädigungen an Dichtungen und Hebel zu verhindern.\nZudem sollten keine aggressiven Reiniger verwendet werden, da auch diese die Dichtungen angreifen können.\nBeachtet bitte die korrekte Entfernung bei DOT-Rückständen und Mineralöl-Rückständen, welche sich grundlegend unterscheidet.", "full": "Reinigung Bremshebel\nDer Bremshebel sollte bei jeder Entlüftung / Kontakt mit Bremsflüssigkeit ordnungsgemäß gereinigt werden, um Beschädigungen an Dichtungen und Hebel zu verhindern.\nZudem sollten keine aggressiven Reiniger verwendet werden, da auch diese die Dichtungen angreifen können.\nBeachtet bitte die korrekte Entfernung bei DOT-Rückständen und Mineralöl-Rückständen, welche sich grundlegend unterscheidet.", "type": "Hinweise"}], "Eagle Powertrain": [{"id": "EaglePowertrain_R200", "heading": "Motor laut", "body": "Wir benötigen folgende Infos/ Dokumente:\nRechnung\nEagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nVideo von Motor während der Fahrt\nDiagnosebericht\n\n⟦Hinweis: Nach Prüfung aller erfragten Daten durch das Powertrain Team, wird ggf. der Motor angefordert⟧", "full": "Motor laut\nWir benötigen folgende Infos/ Dokumente:\nRechnung\nEagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nVideo von Motor während der Fahrt\nDiagnosebericht\n\n⟦Hinweis: Nach Prüfung aller erfragten Daten durch das Powertrain Team, wird ggf. der Motor angefordert⟧", "type": "Auftragsbearbeitung"}, {"id": "EaglePowertrain_R201", "heading": "Display Pixelfehler", "body": "Eagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nFoto\nDiagnosebericht\nRechnung\n\n⟦Hinweis: Display wird angefordert⟧", "full": "Display Pixelfehler\nEagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nFoto\nDiagnosebericht\nRechnung\n\n⟦Hinweis: Display wird angefordert⟧", "type": "Auftragsbearbeitung"}, {"id": "EaglePowertrain_R202", "heading": "Display außer Funktiom", "body": "Wir benötigen fogende Infos/ Dokumente:\nRechnung\nDiagnosebericht \n\n⟦Hinweis: Display wird angefordert⟧", "full": "Display außer Funktiom\nWir benötigen fogende Infos/ Dokumente:\nRechnung\nDiagnosebericht \n\n⟦Hinweis: Display wird angefordert⟧", "type": "Auftragsbearbeitung"}, {"id": "EaglePowertrain_R203", "heading": "Batterie-Fehler", "body": "Wir benötigen folgende Infos/ Dokumente:\nRechnung\nEagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nDiagnosebericht\nZu beachten ist der \"Battery Warranty Guide\"  (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\n⟦Hinweis:  Prüfung aller erfragten Daten durch das Powertrain Team⟧", "full": "Batterie-Fehler\nWir benötigen folgende Infos/ Dokumente:\nRechnung\nEagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nDiagnosebericht\nZu beachten ist der \"Battery Warranty Guide\"  (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\n⟦Hinweis:  Prüfung aller erfragten Daten durch das Powertrain Team⟧", "type": "Auftragsbearbeitung"}, {"id": "EaglePowertrain_R204", "heading": "System startet nicht/ Wake Up Issue", "body": "Wir benötigen folgende Infos/ Dokumente:\nRechnung\nEagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nGibt es einen Range Extender? Ja/Nein\nFirmware aktuell? (zu prüfen über Diagnosetool) Ja/Nein\nDiagnosebericht\nHinweis:  Falls kein Range Extender vorbaut ist wie folgt vorgehen:\nHauptakku aus-/ und wieder einbauen. \nFalls das Bike dann direkt wieder startet: Chargeport demontieren und das System 2h stehen lassen.\nAnschließend versuchen, das Bike zu starten.\nLässt es sich starten: Charge Port und Display anfordern. \n⟦Sollte sich das Bike nicht starten lassen: Powertrain Team mit einbinden.⟧", "full": "System startet nicht/ Wake Up Issue\nWir benötigen folgende Infos/ Dokumente:\nRechnung\nEagle Powertrain Claim Form (zu finden im B2b Portal b2b.sram.com in der Kachel \"Eagle Powertrain\", erste Zeile)\nSeriennummer\nGibt es einen Range Extender? Ja/Nein\nFirmware aktuell? (zu prüfen über Diagnosetool) Ja/Nein\nDiagnosebericht\nHinweis:  Falls kein Range Extender vorbaut ist wie folgt vorgehen:\nHauptakku aus-/ und wieder einbauen. \nFalls das Bike dann direkt wieder startet: Chargeport demontieren und das System 2h stehen lassen.\nAnschließend versuchen, das Bike zu starten.\nLässt es sich starten: Charge Port und Display anfordern. \n⟦Sollte sich das Bike nicht starten lassen: Powertrain Team mit einbinden.⟧", "type": "Auftragsbearbeitung"}, {"id": "EaglePowertrain_R197", "heading": "System Koppeln", "body": "Display AXS Taste -> Schaltwerk -> Pod R -> Pod L-> Reverb AXS -> Schaltwerk", "full": "System Koppeln\nDisplay AXS Taste -> Schaltwerk -> Pod R -> Pod L-> Reverb AXS -> Schaltwerk", "type": "Allgemeine Hinweise"}, {"id": "EaglePowertrain_R198", "heading": "Beschaffung Diagnosetool", "body": "Das Diagnosetool (00.3018.383.002) ist beim Großhandel zu bestellen (SportImport, Winora oder Hartje)\nDie Software ist über das B2B Portal im Bereich \"Powertrain\" herunterzuladen.", "full": "Beschaffung Diagnosetool\nDas Diagnosetool (00.3018.383.002) ist beim Großhandel zu bestellen (SportImport, Winora oder Hartje)\nDie Software ist über das B2B Portal im Bereich \"Powertrain\" herunterzuladen.", "type": "Allgemeine Hinweise"}, {"id": "EaglePowertrain_R199", "heading": "Steckverbindung und Freigegebene Schmierstoffe", "body": "Grundsätzlich Steckerverbindungen und Kabel auf Beschädigungen und Korrosion Prüfen. Falls vorhanden müssen diese ersetzt werden.\nZugelassene dielektrische Fette sind Fuchs Nyogel 760G, Hanseline Terminal Grease und LCR Corrosion Block Grease.\nBitte beachtet unser Powertrain User Manual. S.83\nDielektrisches Fett muss an allen Steckerkontakten vorhanden sein (Stifte des Akkusteckers, des Steckers der Antriebseinheit, des Geschwindigkeitssensor-Steckers und des Displaysteckers)", "full": "Steckverbindung und Freigegebene Schmierstoffe\nGrundsätzlich Steckerverbindungen und Kabel auf Beschädigungen und Korrosion Prüfen. Falls vorhanden müssen diese ersetzt werden.\nZugelassene dielektrische Fette sind Fuchs Nyogel 760G, Hanseline Terminal Grease und LCR Corrosion Block Grease.\nBitte beachtet unser Powertrain User Manual. S.83\nDielektrisches Fett muss an allen Steckerkontakten vorhanden sein (Stifte des Akkusteckers, des Steckers der Antriebseinheit, des Geschwindigkeitssensor-Steckers und des Displaysteckers)", "type": "Allgemeine Hinweise"}], "Laufräder": [{"id": "Laufrder_R221", "heading": "KVA Austausch", "body": "Lieber Partner,\nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA Austausch\nLieber Partner,\nder Austausch für og. Produkt beläuft sich auf Kosten von € netto zzgl. 6,50€ Versandkosten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Laufrder_R222", "heading": "KVA - Keine Garantie möglich (Verschleiß) - Nabenservice", "body": "Lieber Partner,\nfür og. Produkt können wir leider keine kostenlose Instandsetzung anbieten.\nDie Lager sind Verschleißteile und daher nicht von der Garantie abgedeckt.\nWir können euch einen Nabenservice zum Preis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "full": "KVA - Keine Garantie möglich (Verschleiß) - Nabenservice\nLieber Partner,\nfür og. Produkt können wir leider keine kostenlose Instandsetzung anbieten.\nDie Lager sind Verschleißteile und daher nicht von der Garantie abgedeckt.\nWir können euch einen Nabenservice zum Preis von xx€ netto zzgl. 6,50 € Versandkosten anbieten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.\nMit freundlichen Grüßen", "type": "KVA und Rücksendung"}, {"id": "Laufrder_R223", "heading": "Erinnerung 24h Frist", "body": "Lieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "full": "Erinnerung 24h Frist\nLieber Partner,\nbitte beachtet, dass wir ohne Rückmeldung zu unserer Anfrage innerhalb 24h, leider gezwungen sind das Produkt unbearbeitet zurückzusenden.\nBei Fragen stehen wir euch auch gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "type": "KVA und Rücksendung"}, {"id": "Laufrder_R207", "heading": "Lagertausch im Rahmen der Garantie/Kulanz", "body": "Austausch aller Lager und der Achse im Rahmen der Kulanz.\nBitte unsere Garantiebestimmungen für Verschleißteile/Lager beachten.", "full": "Lagertausch im Rahmen der Garantie/Kulanz\nAustausch aller Lager und der Achse im Rahmen der Kulanz.\nBitte unsere Garantiebestimmungen für Verschleißteile/Lager beachten.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Laufrder_R208", "heading": "Austausch Garantie", "body": "Laufrad im Rahmmen der Garantie ausgetauscht.", "full": "Austausch Garantie\nLaufrad im Rahmmen der Garantie ausgetauscht.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Laufrder_R209", "heading": "Laufrad zentriert", "body": "Laufrad im Rahmen der Garantie/Kulanz überarbeitet. Nabe und Felge geprüft. Laufrad zentriert und Nabe geschmiert.", "full": "Laufrad zentriert\nLaufrad im Rahmen der Garantie/Kulanz überarbeitet. Nabe und Felge geprüft. Laufrad zentriert und Nabe geschmiert.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Laufrder_R210", "heading": "Laufrad neu eingespeicht", "body": "Laufrad im Rahmen der Garantie/Kulanz überarbeitet. Laufrad neu eingespeicht. Alle Speichen und -nippel getauscht.\nFelgenband erneuert.", "full": "Laufrad neu eingespeicht\nLaufrad im Rahmen der Garantie/Kulanz überarbeitet. Laufrad neu eingespeicht. Alle Speichen und -nippel getauscht.\nFelgenband erneuert.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Laufrder_R211", "heading": "SRAM IM3", "body": "Getriebe geprüft.\nSchaltblech im Rahmen der Kulanz ausgetauscht.\nGetriebe gereinigt, neu geschmiert und auf Funktion geprüft.\nBefestigungsteile anbei zurück.\nKassette anbei zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "full": "SRAM IM3\nGetriebe geprüft.\nSchaltblech im Rahmen der Kulanz ausgetauscht.\nGetriebe gereinigt, neu geschmiert und auf Funktion geprüft.\nBefestigungsteile anbei zurück.\nKassette anbei zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "Laufrder_R216", "heading": "Verschleißteile Lager etc", "body": "Hier ist leider kein Austausch im Rahmen der Garantie/Kulanz möglich.\nNormaler Verschleiß und Abnutzung sind von der Garantie ausgeschlossen.\nBitte weist den Kunden auf unsere Garantiebestimmungen hin.\nBauteil unbearbeitet zurück.", "full": "Verschleißteile Lager etc\nHier ist leider kein Austausch im Rahmen der Garantie/Kulanz möglich.\nNormaler Verschleiß und Abnutzung sind von der Garantie ausgeschlossen.\nBitte weist den Kunden auf unsere Garantiebestimmungen hin.\nBauteil unbearbeitet zurück.", "type": "Unbearbeitet zurück"}, {"id": "Laufrder_R217", "heading": "Unfallschaden", "body": "Wir raten von der weiteren Verwendung des Produktes dringend ab.\nDurch den Unfall können Haarrisse im Material und/oder andere nicht offensichtliche Beschädigungen vorliegen, welche zu Stürzen, Verletzungen oder Schlimmeren führen können.\nSollte das Produkt dennoch, entgegen unserer Empfehlung, weiterhin benutzt werden, ist jegliche Haftung unsererseits, als Hersteller und/oder die Gewährleistung ausgeschlossen.", "full": "Unfallschaden\nWir raten von der weiteren Verwendung des Produktes dringend ab.\nDurch den Unfall können Haarrisse im Material und/oder andere nicht offensichtliche Beschädigungen vorliegen, welche zu Stürzen, Verletzungen oder Schlimmeren führen können.\nSollte das Produkt dennoch, entgegen unserer Empfehlung, weiterhin benutzt werden, ist jegliche Haftung unsererseits, als Hersteller und/oder die Gewährleistung ausgeschlossen.", "type": "Unbearbeitet zurück"}, {"id": "Laufrder_R218", "heading": "Wirtschaftlicher/ Irreparabler Totalsschaden", "body": "Auf Grund von irreparablen Schäden (an Bauteil X) und entsprechend fehlender Ersatzteilverfügbarkeit können wir hier leider keine instandsetzung mehr anbieten.\nProdukt unbearbeitet zurück.\nUm Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.", "full": "Wirtschaftlicher/ Irreparabler Totalsschaden\nAuf Grund von irreparablen Schäden (an Bauteil X) und entsprechend fehlender Ersatzteilverfügbarkeit können wir hier leider keine instandsetzung mehr anbieten.\nProdukt unbearbeitet zurück.\nUm Schäden zu vermeiden, weist den Kunden bitte dringend auf unsere empfohlenen Wartungsintervalle hin.", "type": "Unbearbeitet zurück"}, {"id": "Laufrder_R219", "heading": "Verschleißteile Lager etc.", "body": "Hier ist leider kein Austausch im Rahmen der Garantie/Kulanz möglich.\nNormaler Verschleiß und Abnutzung sind von der Garantie ausgeschlossen.\nBitte weist den Kunden auf unsere Garantiebestimmungen hin.", "full": "Verschleißteile Lager etc.\nHier ist leider kein Austausch im Rahmen der Garantie/Kulanz möglich.\nNormaler Verschleiß und Abnutzung sind von der Garantie ausgeschlossen.\nBitte weist den Kunden auf unsere Garantiebestimmungen hin.", "type": "Unbearbeitet zurück"}, {"id": "Laufrder_R220", "heading": "G8/G9/DD/S7/P5", "body": "Leider können über den DSD keine Reparaturen an Getriebe-Naben mehr durchgeführt werden.\nBitte wenden sie sich an die Großhändler um Reparaturen durchführen zu lassen.\nBauteil unbearbeitet zurück.", "full": "G8/G9/DD/S7/P5\nLeider können über den DSD keine Reparaturen an Getriebe-Naben mehr durchgeführt werden.\nBitte wenden sie sich an die Großhändler um Reparaturen durchführen zu lassen.\nBauteil unbearbeitet zurück.", "type": "Unbearbeitet zurück"}, {"id": "Laufrder_R205", "heading": "Nabenservice", "body": "Kostenpflichtigen Nabenservice durchgeführt.\nNabenkörper gereinigt und Lager ausgetauscht.\nLagerspiel und Lagerlauf geprüft.", "full": "Nabenservice\nKostenpflichtigen Nabenservice durchgeführt.\nNabenkörper gereinigt und Lager ausgetauscht.\nLagerspiel und Lagerlauf geprüft.", "type": "Wheels"}, {"id": "Laufrder_R206", "heading": "DD3 Nabenservice", "body": "Nabe zerlegt, gereinigt und neu geschmiert.\nFunktionsprüfung durchgeführt.\nSchaltstift und Anbauteile zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "full": "DD3 Nabenservice\nNabe zerlegt, gereinigt und neu geschmiert.\nFunktionsprüfung durchgeführt.\nSchaltstift und Anbauteile zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "type": "Wheels"}, {"id": "Laufrder_R212", "heading": "ZIPP Oberflächenfinish", "body": "Es gibt keine strukturellen Bedenken, da die Oberfläche nur eine geringfügige kosmetische Variation zeigt, die gelegentlich in Verbundwerkstoffen auftritt.\nDies fällt unter unsere kosmetischen Spezifikationen und bedarf keinen Ersatz/Austausch im Rahmen der Garantie.", "full": "ZIPP Oberflächenfinish\nEs gibt keine strukturellen Bedenken, da die Oberfläche nur eine geringfügige kosmetische Variation zeigt, die gelegentlich in Verbundwerkstoffen auftritt.\nDies fällt unter unsere kosmetischen Spezifikationen und bedarf keinen Ersatz/Austausch im Rahmen der Garantie.", "type": "Hinweise"}, {"id": "Laufrder_R213", "heading": "Austausch Felgenbremsbeläge", "body": "Die Verwendung von eingefärbten Bremsbelägen kann zu Verfärbungen der Bremsfläche der Felge führen, die von der Garantie nicht gedeckt sind.  Für Carbonfelgen oder Aluminiumfelgen sollten nur kompatible Bremsbeläge verwendet werden.", "full": "Austausch Felgenbremsbeläge\nDie Verwendung von eingefärbten Bremsbelägen kann zu Verfärbungen der Bremsfläche der Felge führen, die von der Garantie nicht gedeckt sind.  Für Carbonfelgen oder Aluminiumfelgen sollten nur kompatible Bremsbeläge verwendet werden.", "type": "Hinweise"}, {"id": "Laufrder_R214", "heading": "Reinigungshinweise", "body": "Zur Reinigung sollten keine Hochdruckreinger verwendet werden.\nDie Laufräder sollten NUR mit Wasser und Seife gereinigt werden. Die Verwendung von chemischen Reinigungsmitteln kann zur Beschädigung der Zipp ImPressGrafiken führen.", "full": "Reinigungshinweise\nZur Reinigung sollten keine Hochdruckreinger verwendet werden.\nDie Laufräder sollten NUR mit Wasser und Seife gereinigt werden. Die Verwendung von chemischen Reinigungsmitteln kann zur Beschädigung der Zipp ImPressGrafiken führen.", "type": "Hinweise"}, {"id": "Laufrder_R215", "heading": "Verwendung ZIPP Laufräder und Freigaben", "body": "Zipp Rennrad-Laufräder erfüllen die Anforderungen gemäß ASTM F2043-13 5.1.4, Kategorie 1. Dabei handelt es sich um Einsatzbedingungen für Fahrräder auf einer befestigten Oberfläche, auf der die Reifen permanenten Bodenkontakt haben. \nDie Laufräder der Zipp 101 XPLR-, 202- und 303-Serie erfüllen die Anforderungen gemäß ASTM F2043-13 5.1.4, Kategorie 1 und 2. Dabei handelt es sich um Einsatzbedingungen für Fahrräder, die Untergründe der Kategorie 1 sowie unbefestigte und Schotterstraßen und Trails mit moderater Schwierigkeit umfassen. \nUnter diesen Bedingungen kann es in rauerem Gelände zu kurzzeitigem Verlust des Bodenkontakts der Reifen kommen. Sprünge (Drops) sollten auf eine Höhe von maximal 15 cm beschränkt werden. 303 XPLR-Laufräder (S und SW) haben eine maximale Gewichtsgrenze von 129 kg. \nAlle Zipp-Rennrad-Laufräder sind für ein Systemgewicht (Fahrrad, Fahrer und Ausrüstung) von maximal 115 kg ausgelegt. Zipp-Laufräder dürfen nicht auf Rollentrainern verwendet werden, bei denen das Fahrrad nur an der Vorderradfelge oder am Vorderreifen nicht aber am Fahrradheck fixiert wird.", "full": "Verwendung ZIPP Laufräder und Freigaben\nZipp Rennrad-Laufräder erfüllen die Anforderungen gemäß ASTM F2043-13 5.1.4, Kategorie 1. Dabei handelt es sich um Einsatzbedingungen für Fahrräder auf einer befestigten Oberfläche, auf der die Reifen permanenten Bodenkontakt haben. \nDie Laufräder der Zipp 101 XPLR-, 202- und 303-Serie erfüllen die Anforderungen gemäß ASTM F2043-13 5.1.4, Kategorie 1 und 2. Dabei handelt es sich um Einsatzbedingungen für Fahrräder, die Untergründe der Kategorie 1 sowie unbefestigte und Schotterstraßen und Trails mit moderater Schwierigkeit umfassen. \nUnter diesen Bedingungen kann es in rauerem Gelände zu kurzzeitigem Verlust des Bodenkontakts der Reifen kommen. Sprünge (Drops) sollten auf eine Höhe von maximal 15 cm beschränkt werden. 303 XPLR-Laufräder (S und SW) haben eine maximale Gewichtsgrenze von 129 kg. \nAlle Zipp-Rennrad-Laufräder sind für ein Systemgewicht (Fahrrad, Fahrer und Ausrüstung) von maximal 115 kg ausgelegt. Zipp-Laufräder dürfen nicht auf Rollentrainern verwendet werden, bei denen das Fahrrad nur an der Vorderradfelge oder am Vorderreifen nicht aber am Fahrradheck fixiert wird.", "type": "Hinweise"}], "SRAM IGH": [{"id": "SRAMIGH_R224", "heading": "SRAM IM3", "body": "Getriebe geprüft.\nSchaltblech im Rahmen der Kulanz ausgetauscht.\nGetriebe gereinigt, neu geschmiert und auf Funktion geprüft.\nBefestigungsteile anbei zurück.\nKassette anbei zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "full": "SRAM IM3\nGetriebe geprüft.\nSchaltblech im Rahmen der Kulanz ausgetauscht.\nGetriebe gereinigt, neu geschmiert und auf Funktion geprüft.\nBefestigungsteile anbei zurück.\nKassette anbei zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "type": "Garantie-/ Kulanzbearbeitung"}, {"id": "SRAMIGH_R225", "heading": "DD3", "body": "Nabe zerlegt, gereinigt und neu geschmiert.\nFunktionsprüfung durchgeführt.\nSchaltstift und Anbauteile zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "full": "DD3\nNabe zerlegt, gereinigt und neu geschmiert.\nFunktionsprüfung durchgeführt.\nSchaltstift und Anbauteile zurück.\nSchaltstift durch unzureichende Verpackung verbogen.", "type": "Service"}, {"id": "SRAMIGH_R226", "heading": "Automatix", "body": "Nabe auf Funktion geprüft.\nKein defekt festgestellt.\nDas (klappern) in der Nabe ist Konstruktionsbedingt.\nDurch die Fliehkraftsperrklinken können Geräusche auftreten, die die Funktion nicht beeinträchtigen.", "full": "Automatix\nNabe auf Funktion geprüft.\nKein defekt festgestellt.\nDas (klappern) in der Nabe ist Konstruktionsbedingt.\nDurch die Fliehkraftsperrklinken können Geräusche auftreten, die die Funktion nicht beeinträchtigen.", "type": "Kein Mängel feststellbar"}, {"id": "SRAMIGH_R227", "heading": "Verschleißteile Lager etc.", "body": "Hier ist leider kein Austausch im Rahmen der Garantie/Kulanz möglich.\nNormaler Verschleiß und Abnutzung sind von der Garantie ausgeschlossen.\nBitte weist den Kunden auf unsere Garantiebestimmungen hin.", "full": "Verschleißteile Lager etc.\nHier ist leider kein Austausch im Rahmen der Garantie/Kulanz möglich.\nNormaler Verschleiß und Abnutzung sind von der Garantie ausgeschlossen.\nBitte weist den Kunden auf unsere Garantiebestimmungen hin.", "type": "Unbearbeitet zurück"}, {"id": "SRAMIGH_R228", "heading": "G8/G9/DD/S7/P5", "body": "Bauteil unbearbeitet zurück.\nLeider können über den DSD keine Reparaturen an Getriebe-Naben mehr durchgeführt werden.\nBitte wenden sie sich an die Großhändler um Reparaturen durchführen zu lassen.", "full": "G8/G9/DD/S7/P5\nBauteil unbearbeitet zurück.\nLeider können über den DSD keine Reparaturen an Getriebe-Naben mehr durchgeführt werden.\nBitte wenden sie sich an die Großhändler um Reparaturen durchführen zu lassen.", "type": "Unbearbeitet zurück"}], "RA Bearbeitung": [{"id": "RABearbeitung_R262", "heading": "Bremse\nEinsendung Brems-/Schalthebel Battery drain", "body": "Lieber Partner,\nsollte der Defekt durch die Kontakte entstanden sein, müssen wir Kosten von netto 109,50€ berechnen zzgl. 6,50€ Versandkosten.\nBitte klärt die Kostenfreigabe mit dem Kunden und sendet den Hebel zwecks Prüfung / Reparatur zu uns ein.", "full": "Bremse\nEinsendung Brems-/Schalthebel Battery drain\nLieber Partner,\nsollte der Defekt durch die Kontakte entstanden sein, müssen wir Kosten von netto 109,50€ berechnen zzgl. 6,50€ Versandkosten.\nBitte klärt die Kostenfreigabe mit dem Kunden und sendet den Hebel zwecks Prüfung / Reparatur zu uns ein.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R263", "heading": "PACELINE X Geräusche/knistern", "body": "Bei sehr heiß gewordenen Bremsscheiben, dieses Typs, sind diese Geräusche normal. Die Stahlbremsfläche und der Alurotor haben unterschiedliche Wärmeleitungskoeffizienten. Dadurch verläuft die Temperaturveränderung unterschiedlich schnell, was zu klirrenden Geräuschen führen kann. Die Funktion wird dadurch nicht beeinträchtigt.\nReine Stahl Bremsscheiben (Paceline oder HS2) haben diesen Effekt nicht, sind jedoch schwerer.\nEinen Austausch im Rahmen der Garantie können wir hier nicht anbieten", "full": "PACELINE X Geräusche/knistern\nBei sehr heiß gewordenen Bremsscheiben, dieses Typs, sind diese Geräusche normal. Die Stahlbremsfläche und der Alurotor haben unterschiedliche Wärmeleitungskoeffizienten. Dadurch verläuft die Temperaturveränderung unterschiedlich schnell, was zu klirrenden Geräuschen führen kann. Die Funktion wird dadurch nicht beeinträchtigt.\nReine Stahl Bremsscheiben (Paceline oder HS2) haben diesen Effekt nicht, sind jedoch schwerer.\nEinen Austausch im Rahmen der Garantie können wir hier nicht anbieten", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R264", "heading": "Bremsen schleifgeräusche", "body": "Lieber Partner,\nvielen Dank für die Rückmeldung und die Schilderung der von euch wahrgenommenen Schleifgeräusche im Bereich der Bremsscheiben beim Kurvenfahren. \nWir möchten  darüber informieren, dass ein temporäres Schleifen der Bremsscheiben an den Bremsbelägen, insbesondere bei Kurvenfahrt oder bei stark verwindungsfreudigen Rahmen bzw. Gabeln, bauartbedingt ist.Dies tritt auf, wenn sich die Bremsscheibe unter seitlicher Belastung leicht verzieht und dabei kurzzeitig Kontakt mit den Belägen bekommt.\nDieses Verhalten ist: physikalisch erklärbar durch die Kombination aus Scheibenflex, Rahmensteifigkeit und Bremsaufbau,nicht sicherheitsrelevant,und stellt keinen Produktmangel dar. Selbst bei exakt justierter Bremse und gerader Scheibe kann es unter bestimmten Umständen – z. B. bei aggressiver Fahrweise, leichten Laufrädern, Carbon- oder Aluminiumrahmen sowie wärmebedingter Materialausdehnung – zu diesem Effekt kommen. Solange die Funktion der Bremse nicht beeinträchtigt ist, besteht aus technischer Sicht kein Anspruch auf Nachbesserung oder Ersatz. Eine mechanische oder konstruktive Abhilfe ist in der Regel nicht erforderlich und würde sich im Rahmen der Toleranzen bewegen, die bei modernen High-Performance-Bremssystemen üblich sind. Wir danken für euer Verständnis und stehen bei weiteren Fragen gerne zur Verfügung.", "full": "Bremsen schleifgeräusche\nLieber Partner,\nvielen Dank für die Rückmeldung und die Schilderung der von euch wahrgenommenen Schleifgeräusche im Bereich der Bremsscheiben beim Kurvenfahren. \nWir möchten  darüber informieren, dass ein temporäres Schleifen der Bremsscheiben an den Bremsbelägen, insbesondere bei Kurvenfahrt oder bei stark verwindungsfreudigen Rahmen bzw. Gabeln, bauartbedingt ist.Dies tritt auf, wenn sich die Bremsscheibe unter seitlicher Belastung leicht verzieht und dabei kurzzeitig Kontakt mit den Belägen bekommt.\nDieses Verhalten ist: physikalisch erklärbar durch die Kombination aus Scheibenflex, Rahmensteifigkeit und Bremsaufbau,nicht sicherheitsrelevant,und stellt keinen Produktmangel dar. Selbst bei exakt justierter Bremse und gerader Scheibe kann es unter bestimmten Umständen – z. B. bei aggressiver Fahrweise, leichten Laufrädern, Carbon- oder Aluminiumrahmen sowie wärmebedingter Materialausdehnung – zu diesem Effekt kommen. Solange die Funktion der Bremse nicht beeinträchtigt ist, besteht aus technischer Sicht kein Anspruch auf Nachbesserung oder Ersatz. Eine mechanische oder konstruktive Abhilfe ist in der Regel nicht erforderlich und würde sich im Rahmen der Toleranzen bewegen, die bei modernen High-Performance-Bremssystemen üblich sind. Wir danken für euer Verständnis und stehen bei weiteren Fragen gerne zur Verfügung.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R265", "heading": "Bremsen Geräusche/Quietschen", "body": "Lieber Partner,\nvielen Dank für eure Rückmeldung zur verbauten Bremsanlage.\nWir möchten an dieser Stelle darauf hinweisen, dass bei hydraulischen Scheibenbremsen im Mountainbike-Bereich unter bestimmten Bedingungen Geräuschentwicklungen wie Quietschen, Vibrationen oder Ruckeln auftreten können.\nDiese Phänomene stellen keinen Produktmangel dar und können verschiedene Ursachen haben.\nDie häufigsten Einflussfaktoren sind: die Art und Weise der Einbremsung von Bremsscheibe und Bremsbelägen, der verwendete Rahmentyp (z. B. Aluminium, Carbon), das spezifische Bremsenmodell, Umwelteinflüsse wie Feuchtigkeit, Schmutz oder Temperatur,sowie Montage- und Anbaubedingungen (z. B. Rahmenresonanz oder Belagwahl). Sofern die Funktion der Bremse – also die Bremskraft und Dosierbarkeit – nicht beeinträchtigt ist, besteht kein technischer Handlungsbedarf. Die beschriebene Geräuschentwicklung ist in solchen Fällen rein akustischer Natur und hat keinen Einfluss auf die Sicherheit oder Leistungsfähigkeit des Produkts. Für eine optimale Performance empfehlen wir stets die korrekte Einbremsprozedur gemäß unserer Anleitung sowie die Verwendung unserer freigegebenen Komponenten.\nVielen Dank für euer Verständnis.", "full": "Bremsen Geräusche/Quietschen\nLieber Partner,\nvielen Dank für eure Rückmeldung zur verbauten Bremsanlage.\nWir möchten an dieser Stelle darauf hinweisen, dass bei hydraulischen Scheibenbremsen im Mountainbike-Bereich unter bestimmten Bedingungen Geräuschentwicklungen wie Quietschen, Vibrationen oder Ruckeln auftreten können.\nDiese Phänomene stellen keinen Produktmangel dar und können verschiedene Ursachen haben.\nDie häufigsten Einflussfaktoren sind: die Art und Weise der Einbremsung von Bremsscheibe und Bremsbelägen, der verwendete Rahmentyp (z. B. Aluminium, Carbon), das spezifische Bremsenmodell, Umwelteinflüsse wie Feuchtigkeit, Schmutz oder Temperatur,sowie Montage- und Anbaubedingungen (z. B. Rahmenresonanz oder Belagwahl). Sofern die Funktion der Bremse – also die Bremskraft und Dosierbarkeit – nicht beeinträchtigt ist, besteht kein technischer Handlungsbedarf. Die beschriebene Geräuschentwicklung ist in solchen Fällen rein akustischer Natur und hat keinen Einfluss auf die Sicherheit oder Leistungsfähigkeit des Produkts. Für eine optimale Performance empfehlen wir stets die korrekte Einbremsprozedur gemäß unserer Anleitung sowie die Verwendung unserer freigegebenen Komponenten.\nVielen Dank für euer Verständnis.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R266", "heading": "Drivetrain: Akku aufwecken", "body": "Lieber Partner,\nbitte versucht die Batterie wieder „aufzuwecken“ diese ist vermutlich tiefenentladen, geht dazu wie folgt vor:\n1. Ladekabel an das Ladegerät anschließen und Batterie einsetzen\n2. Ladegerät an Adapter Steckdose oder Laptop anschließen\n3. Wenn die LED rot aufleuchtet, Akku entnehmen und nach 5 Sekunden erneuert einsetzen\n5. Vorgehen  8-10 mal wiederholen bis die LED auf orange springt\n6. Akku vollständig aufladen\nSollte dies nicht zum Erfolg führen, bitte nochmals Kontakt zu uns aufnehmen.", "full": "Drivetrain: Akku aufwecken\nLieber Partner,\nbitte versucht die Batterie wieder „aufzuwecken“ diese ist vermutlich tiefenentladen, geht dazu wie folgt vor:\n1. Ladekabel an das Ladegerät anschließen und Batterie einsetzen\n2. Ladegerät an Adapter Steckdose oder Laptop anschließen\n3. Wenn die LED rot aufleuchtet, Akku entnehmen und nach 5 Sekunden erneuert einsetzen\n5. Vorgehen  8-10 mal wiederholen bis die LED auf orange springt\n6. Akku vollständig aufladen\nSollte dies nicht zum Erfolg führen, bitte nochmals Kontakt zu uns aufnehmen.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R267", "heading": "Reset AXS Produkte", "body": "Lieber Partner,\nbei diesem Fehlerbild kann es helfen, wenn man elektronische Komponenten einem Reset unterzieht. Dafür muss der Akku aus dem Produkt entfernt werden. \nDie 2 darunter liegenden Pins werden mit einem metallischen Gegenstand zeitgleich heruntergedrückt. Dadurch wird die restliche Spannung frei gelassen. Danach wird der Akku eingesetzt, während der AXS Button an dem jeweiligen Bauteil gedrückt und gehalten wird. Die LED fängt an zu blinken. Der AXS Button kann nun losgelassen werden.Während das Bauteil blinkt, muss dann entsprechend die aktuellste Firmware über die AXS-App aufgespielt werden.Sollten nach wie vor Probleme mit dem Bauteil auftreten, könnt ihr gerne nochmals Kontakt mit uns aufnehmen.", "full": "Reset AXS Produkte\nLieber Partner,\nbei diesem Fehlerbild kann es helfen, wenn man elektronische Komponenten einem Reset unterzieht. Dafür muss der Akku aus dem Produkt entfernt werden. \nDie 2 darunter liegenden Pins werden mit einem metallischen Gegenstand zeitgleich heruntergedrückt. Dadurch wird die restliche Spannung frei gelassen. Danach wird der Akku eingesetzt, während der AXS Button an dem jeweiligen Bauteil gedrückt und gehalten wird. Die LED fängt an zu blinken. Der AXS Button kann nun losgelassen werden.Während das Bauteil blinkt, muss dann entsprechend die aktuellste Firmware über die AXS-App aufgespielt werden.Sollten nach wie vor Probleme mit dem Bauteil auftreten, könnt ihr gerne nochmals Kontakt mit uns aufnehmen.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R268", "heading": "Korrekte Batterie verbauen", "body": "Um eine dauerhafte Beschädigung des Leistungsmessers durch Korrosion zu vermeiden, sollten AUSSCHLIESSLICH nicht wiederaufladbare AAA LithiumBatterien. Verwenden Sie in dem Leistungsmesser KEINE Alkali-Batterien bzw. aufladbare Lithium-Ionen- (Li-Ionen) oder NickelMetallhybrid (Ni-MH)-Akkus.", "full": "Korrekte Batterie verbauen\nUm eine dauerhafte Beschädigung des Leistungsmessers durch Korrosion zu vermeiden, sollten AUSSCHLIESSLICH nicht wiederaufladbare AAA LithiumBatterien. Verwenden Sie in dem Leistungsmesser KEINE Alkali-Batterien bzw. aufladbare Lithium-Ionen- (Li-Ionen) oder NickelMetallhybrid (Ni-MH)-Akkus.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R269", "heading": "SLED Powermessung", "body": "Bitte beachtet, dass Powermeter dieser Bauart die Wattwerte über die Welle messen. Bei Fahrten über Unebenheiten können die Messwerte somit variieren.", "full": "SLED Powermessung\nBitte beachtet, dass Powermeter dieser Bauart die Wattwerte über die Welle messen. Bei Fahrten über Unebenheiten können die Messwerte somit variieren.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R270", "heading": "T-TYPE Detailabfrage", "body": "Bevor wir den Auftrag bearbeiten können, benötigen wir zwecks Qualitätssicherung und Ursachenermittlung noch folgende Informationen:\n1.Fahrrad Hersteller + Modell + Rahmengröße\n2.MicroAdjust Position des Schaltwerks?\n3.Gewählte Setup Key Position (A / B) bei der Montage?\n4.Wo ist das Problem aufgefallen (Montageständer / während des Fahrbetriebs)?\n5.Was genau ist das Problem und auf welchem Ritzel ( Zähnezahl) tritt dieses auf?\n6.Behob ein anderes Schaltwerk das Problem?\n7.Behob eine andere Kassette das Problem?\nVielen Dank\nMit freundlichen Grüßen", "full": "T-TYPE Detailabfrage\nBevor wir den Auftrag bearbeiten können, benötigen wir zwecks Qualitätssicherung und Ursachenermittlung noch folgende Informationen:\n1.Fahrrad Hersteller + Modell + Rahmengröße\n2.MicroAdjust Position des Schaltwerks?\n3.Gewählte Setup Key Position (A / B) bei der Montage?\n4.Wo ist das Problem aufgefallen (Montageständer / während des Fahrbetriebs)?\n5.Was genau ist das Problem und auf welchem Ritzel ( Zähnezahl) tritt dieses auf?\n6.Behob ein anderes Schaltwerk das Problem?\n7.Behob eine andere Kassette das Problem?\nVielen Dank\nMit freundlichen Grüßen", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R271", "heading": "Eagle 70/ 90 Detailabfrage Kettenabwurf", "body": "Lieber Partner,\nZur Bearbeitung der Anfrage benötigen wir noch ein paar Informationen:\n- Ist der Abwurf nur im Schaltvorgang (dynamisch) oder auch wenn bereits im 52er Ritzel?\n- Besteht eine generelle schlechte Schaltperformance, oder „nur“ der Abwurf nach hinten? \nAls Hinweis dazu: Der Kettenabwurf wird begünstigt, indem man den Trigger auch nach dem Schaltvorgang noch gedrückt hält. Wir halten dazu an, nur den Schaltimpuls zu geben und den Trigger dann los zu lassen und nicht weiter gedrückt zu halten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "full": "Eagle 70/ 90 Detailabfrage Kettenabwurf\nLieber Partner,\nZur Bearbeitung der Anfrage benötigen wir noch ein paar Informationen:\n- Ist der Abwurf nur im Schaltvorgang (dynamisch) oder auch wenn bereits im 52er Ritzel?\n- Besteht eine generelle schlechte Schaltperformance, oder „nur“ der Abwurf nach hinten? \nAls Hinweis dazu: Der Kettenabwurf wird begünstigt, indem man den Trigger auch nach dem Schaltvorgang noch gedrückt hält. Wir halten dazu an, nur den Schaltimpuls zu geben und den Trigger dann los zu lassen und nicht weiter gedrückt zu halten.\nUm eine schnelle Bearbeitung zu gewährleisten, bitten wir um Rückmeldung innerhalb von 3 Werktagen.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R272", "heading": "Vorzeitiger Verschleiß von Kettenblatt/ Kassette bei Hard Chrome Ketten", "body": "Die Kassette zeigt einen massiven Verschleiß im unteren Bereich der Kassette, der obere Bereich ist quasi ungenutzt. / Das 33T Ritzel zeigt deutlichen Verschleiß.\nEin Ersatz im Rahmen der Garantie ist hier leider nicht möglich.\nFür eine höhere Laufleistung empfiehlt sich die Bandbreite des Antriebs möglichst komplett zu nutzen und die Übersetzung entsprechend anzupassen.\nFür eine Auswertung empfiehlt sich bei AXS Antrieben die SRAM AXS App.\nWir empfehlen einen Tausch der Kette vor 0.8% Längung.\nWurden einzelne Gänge sehr häufig genutzt, läuft das entsprechende Kettenblatt/ Ritzel schneller auf die Kette ein und wird unter Umständen nicht mehr mit einer neuen Kette harmonieren.\nHier kann durch die Nutzung der alten Kette häufig noch eine sehr hohe Laufleistung erreicht werden.\nUnsere Hard Chrome Ketten (X01/XX1 Eagle, Flattop, T-Type) weisen eine sehr hohe Labensdauer auf und können häufig den ganzen Verschleißzyklus des Antriebs genutzt werden.", "full": "Vorzeitiger Verschleiß von Kettenblatt/ Kassette bei Hard Chrome Ketten\nDie Kassette zeigt einen massiven Verschleiß im unteren Bereich der Kassette, der obere Bereich ist quasi ungenutzt. / Das 33T Ritzel zeigt deutlichen Verschleiß.\nEin Ersatz im Rahmen der Garantie ist hier leider nicht möglich.\nFür eine höhere Laufleistung empfiehlt sich die Bandbreite des Antriebs möglichst komplett zu nutzen und die Übersetzung entsprechend anzupassen.\nFür eine Auswertung empfiehlt sich bei AXS Antrieben die SRAM AXS App.\nWir empfehlen einen Tausch der Kette vor 0.8% Längung.\nWurden einzelne Gänge sehr häufig genutzt, läuft das entsprechende Kettenblatt/ Ritzel schneller auf die Kette ein und wird unter Umständen nicht mehr mit einer neuen Kette harmonieren.\nHier kann durch die Nutzung der alten Kette häufig noch eine sehr hohe Laufleistung erreicht werden.\nUnsere Hard Chrome Ketten (X01/XX1 Eagle, Flattop, T-Type) weisen eine sehr hohe Labensdauer auf und können häufig den ganzen Verschleißzyklus des Antriebs genutzt werden.", "type": "RA- Symptomtexte"}, {"id": "RABearbeitung_R257", "heading": "Auftrag anlegen", "body": "Bitte legt für genanntes Produkt einen Auftrag in unserem Portal auf B2b.sram.com an.\nDie Webseite sollte idealer Weise mit Chrome oder Edge genutzt werden und kann dann nach unserer Freigabe eingesandt werden.\nVielen Dank!", "full": "Auftrag anlegen\nBitte legt für genanntes Produkt einen Auftrag in unserem Portal auf B2b.sram.com an.\nDie Webseite sollte idealer Weise mit Chrome oder Edge genutzt werden und kann dann nach unserer Freigabe eingesandt werden.\nVielen Dank!", "type": "RA Hinweistexte"}, {"id": "RABearbeitung_R258", "heading": "SEPA", "body": "Lieber Partner,\num Aufträge rundum bearbeiten zu können, muss in eurem Account SEPA als Zahlungsmethode hinterlegt werden. Zahlungspflichtige Aufträge können generell nur mit einem hinterlegten SEPA Mandat bearbeitet werden. Anfallende Kosten werden seitens STS stets mit euch kommuniziert. \nBitte geht dazu in eure Kontoeinstellungen bei \"Meine Konto\" unter \"Zahlungsinformationen\" direkt in eurem B2B Konto und füllt  dort unter \"Zahlungsmethoden\" die Felder \"SEPA-Verkaufs\" und \"SEPA-Dienstleistungsmandate\" für die Erteilung des Lastschriftmandats aus.\nBitte beachtet zusätzlich, dass das Programm ausschließlich auf den Google Chrome Browser und Edge ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des Systems, unter der Verwendung anderer Internet Browser, gewährleisten.\nFür Fragen stehen wir euch natürlich gerne unter 0800/6646360 zur Verfügung.", "full": "SEPA\nLieber Partner,\num Aufträge rundum bearbeiten zu können, muss in eurem Account SEPA als Zahlungsmethode hinterlegt werden. Zahlungspflichtige Aufträge können generell nur mit einem hinterlegten SEPA Mandat bearbeitet werden. Anfallende Kosten werden seitens STS stets mit euch kommuniziert. \nBitte geht dazu in eure Kontoeinstellungen bei \"Meine Konto\" unter \"Zahlungsinformationen\" direkt in eurem B2B Konto und füllt  dort unter \"Zahlungsmethoden\" die Felder \"SEPA-Verkaufs\" und \"SEPA-Dienstleistungsmandate\" für die Erteilung des Lastschriftmandats aus.\nBitte beachtet zusätzlich, dass das Programm ausschließlich auf den Google Chrome Browser und Edge ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des Systems, unter der Verwendung anderer Internet Browser, gewährleisten.\nFür Fragen stehen wir euch natürlich gerne unter 0800/6646360 zur Verfügung.", "type": "RA Hinweistexte"}, {"id": "RABearbeitung_R259", "heading": "Rechnung beilegen/ anhängen", "body": "Lieber Partner, \nbitte beachte, dass wir für generelle Garantiebearbeitungen und um den Fall besser einschätzen zu können, zwingend einen Rechnungsnachweis benötigen. Bitte in digitaler Form anhängen oder dem Auftrag beilegen.", "full": "Rechnung beilegen/ anhängen\nLieber Partner, \nbitte beachte, dass wir für generelle Garantiebearbeitungen und um den Fall besser einschätzen zu können, zwingend einen Rechnungsnachweis benötigen. Bitte in digitaler Form anhängen oder dem Auftrag beilegen.", "type": "RA Hinweistexte"}, {"id": "RABearbeitung_R260", "heading": "Seriennummer hinterlegen", "body": "Lieber Partner, \nfür die Auftragsbearbeitung benötigen wir die Seriennummer des Produkts. Bitte diese nachtragen.", "full": "Seriennummer hinterlegen\nLieber Partner, \nfür die Auftragsbearbeitung benötigen wir die Seriennummer des Produkts. Bitte diese nachtragen.", "type": "RA Hinweistexte"}, {"id": "RABearbeitung_R261", "heading": "Bearbeitungszeit", "body": "Lieber Partner,\nderzeit haben wir __ Tage Bearbeitungszeit. Wir bitten um Geduld.\nVielen Dank und Mfg", "full": "Bearbeitungszeit\nLieber Partner,\nderzeit haben wir __ Tage Bearbeitungszeit. Wir bitten um Geduld.\nVielen Dank und Mfg", "type": "RA Hinweistexte"}, {"id": "RABearbeitung_R251", "heading": "Vorabaustausch Garantie", "body": "Vorabtausch im Rahmen der Garantie. Defektes Teil mit Ausdruck der Auftragsbestätigung zu eurer Entlastung an uns zurück.", "full": "Vorabaustausch Garantie\nVorabtausch im Rahmen der Garantie. Defektes Teil mit Ausdruck der Auftragsbestätigung zu eurer Entlastung an uns zurück.", "type": "Vorabaustausch"}, {"id": "RABearbeitung_R252", "heading": "Vorabaustausch Kulanz", "body": "Vorabtausch im Rahmen der Kulanz. Defektes Teil mit Ausdruck der Auftragsbestätigung zu eurer Entlastung an uns zurück.", "full": "Vorabaustausch Kulanz\nVorabtausch im Rahmen der Kulanz. Defektes Teil mit Ausdruck der Auftragsbestätigung zu eurer Entlastung an uns zurück.", "type": "Vorabaustausch"}, {"id": "RABearbeitung_R253", "heading": "Kulanztausch", "body": "Kulanztausch.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "full": "Kulanztausch\nKulanztausch.\nDie Montage und alle Einstellungen sollte gemäß Montageanleitung durchgeführt werden (B-Gap, Kettenlänge, Kompatibilität ect.).\nEbenso sollte immer die aktuellste Firmware aufgespielt sein.", "type": "Vorabaustausch"}, {"id": "RABearbeitung_R254", "heading": "Akku vorab", "body": "Akku im Rahmen der Kulanz vorab ersetzt.\nBitte entsorgt den defekten Akku fachgerecht.", "full": "Akku vorab\nAkku im Rahmen der Kulanz vorab ersetzt.\nBitte entsorgt den defekten Akku fachgerecht.", "type": "Vorabaustausch"}, {"id": "RABearbeitung_R255", "heading": "Vorablieferung", "body": "Vorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "full": "Vorablieferung\nVorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "type": "Vorabaustausch"}, {"id": "RABearbeitung_R256", "heading": "Vorablieferung mit Upgrade", "body": "Vorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade.\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "full": "Vorablieferung mit Upgrade\nVorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade.\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "type": "Vorabaustausch"}]};
const INFO_DE = {"Allgemein": [{"id": "Info_R229", "heading": "Versandkostenübernahme", "body": "Entstandene Versandkosten müssen mit dem jeweiligen Vertragspartner (Vertrieb/ Fahrradhersteller direkt) zu einzelnen Komponenten abgewickelt werden. SRAM nimmt keine Rückerstattung der Versandkosten vor.\nGarantiebearbeitungen werden unsererseits kostenfrei zurück geschickt und bei Serviceaufträgen entstehen Versandkosten in Höhe von 6,50€.", "full": "Versandkostenübernahme\nEntstandene Versandkosten müssen mit dem jeweiligen Vertragspartner (Vertrieb/ Fahrradhersteller direkt) zu einzelnen Komponenten abgewickelt werden. SRAM nimmt keine Rückerstattung der Versandkosten vor.\nGarantiebearbeitungen werden unsererseits kostenfrei zurück geschickt und bei Serviceaufträgen entstehen Versandkosten in Höhe von 6,50€.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R230", "heading": "Vergütung / Kostenerstattung Garantieleistungen", "body": "Leider ist es uns nicht möglich eine Aufwandspauschale zur Verfügung zu stellen.\nDiese muss jeweils mit dem Vertragspartner verhandelt werden.\nWir als Komponentenhersteller können ohne Vertragsgrundlage mit euch keinerlei Kostenerstattungen übernehmen.\nWir bitten um Verständnis.\nUnsere Garantieleistung sowie der Rückversand sind natürlich kostenfrei.", "full": "Vergütung / Kostenerstattung Garantieleistungen\nLeider ist es uns nicht möglich eine Aufwandspauschale zur Verfügung zu stellen.\nDiese muss jeweils mit dem Vertragspartner verhandelt werden.\nWir als Komponentenhersteller können ohne Vertragsgrundlage mit euch keinerlei Kostenerstattungen übernehmen.\nWir bitten um Verständnis.\nUnsere Garantieleistung sowie der Rückversand sind natürlich kostenfrei.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R231", "heading": "Rückerstattung der Servicekosten", "body": "Hallo XXX,\neine Rückerstattung der Servicekosten ist leider nicht möglich.\nWir haben euch einen KVA im PORTAL System zukommen lassen.\nDer Serviceauftrag wurde von euch bestätigt und wie gewünscht ausgeführt.\nUm Konflikte zu umgehen, weist den Kunden auf unsere Wartungsintervalle hin und haltet Rücksprache vor einer Freigabe.", "full": "Rückerstattung der Servicekosten\nHallo XXX,\neine Rückerstattung der Servicekosten ist leider nicht möglich.\nWir haben euch einen KVA im PORTAL System zukommen lassen.\nDer Serviceauftrag wurde von euch bestätigt und wie gewünscht ausgeführt.\nUm Konflikte zu umgehen, weist den Kunden auf unsere Wartungsintervalle hin und haltet Rücksprache vor einer Freigabe.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R232", "heading": "Kaufbeleg / Rechnungskopie", "body": "Bitte beachtet, dass für Garantieanträge generell ein Kaufbeleg notwendig ist.\nDieser kann gerne auch digital dem Auftrag beigefügt werden.\nGgf. wird das Produkt unbearbeitet zurückgeschickt.", "full": "Kaufbeleg / Rechnungskopie\nBitte beachtet, dass für Garantieanträge generell ein Kaufbeleg notwendig ist.\nDieser kann gerne auch digital dem Auftrag beigefügt werden.\nGgf. wird das Produkt unbearbeitet zurückgeschickt.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R233", "heading": "Fehlende Unterlagen/Anschreiben:", "body": "Bitte beachtet, dass für alle Einsendungen entsprechende Dokumente (Return Authorization/ Rücksendungsbeleg ggf. Rechnungskopie für Garantieanträge) notwendig sind.\nAndernfalls kann die Einsendung nicht bearbeitet werden, bzw. verzögert sich die Bearbeitungszeit.\nUnter Umständen wird das Produkt unbearbeitet zurückgeschickt.", "full": "Fehlende Unterlagen/Anschreiben:\nBitte beachtet, dass für alle Einsendungen entsprechende Dokumente (Return Authorization/ Rücksendungsbeleg ggf. Rechnungskopie für Garantieanträge) notwendig sind.\nAndernfalls kann die Einsendung nicht bearbeitet werden, bzw. verzögert sich die Bearbeitungszeit.\nUnter Umständen wird das Produkt unbearbeitet zurückgeschickt.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R234", "heading": "Servicecenter kein Verkauf möglich", "body": "Liebe Partner,\nda wir ein reines Servicecenter sind, ist es generell nicht möglich Produkte direkt über uns zu erwerben.\nBitte wenden Sie sich an unsere Distributoren:\nhttps://www.sram.com/sites/default/files/di_list_sram_18q4.pdf", "full": "Servicecenter kein Verkauf möglich\nLiebe Partner,\nda wir ein reines Servicecenter sind, ist es generell nicht möglich Produkte direkt über uns zu erwerben.\nBitte wenden Sie sich an unsere Distributoren:\nhttps://www.sram.com/sites/default/files/di_list_sram_18q4.pdf", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R235", "heading": "Vorablieferung", "body": "Einmalige Vorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "full": "Vorablieferung\nEinmalige Vorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R236", "heading": "Vorablieferung mit Upgrade", "body": "Vorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade auf NX.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück senden.", "full": "Vorablieferung mit Upgrade\nVorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade auf NX.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück senden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R237", "heading": "Nur komplette Produkte", "body": "Kulanztausch.  Bitte sendet, wenn nicht anders abgesprochen, ausschließlich komplette Produkte zur Bearbeitung ein.", "full": "Nur komplette Produkte\nKulanztausch.  Bitte sendet, wenn nicht anders abgesprochen, ausschließlich komplette Produkte zur Bearbeitung ein.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R238", "heading": "Keine RA", "body": "Bitte beachtet, dass wir ausschließlich Einsendungen mit entsprechender RA-Nummer bearbeiten können.\nLeider haben wir auch nach einer Erinnerung keine Rückmeldung erhalten und senden euch somit das Produkt unbearbeitet zurück.", "full": "Keine RA\nBitte beachtet, dass wir ausschließlich Einsendungen mit entsprechender RA-Nummer bearbeiten können.\nLeider haben wir auch nach einer Erinnerung keine Rückmeldung erhalten und senden euch somit das Produkt unbearbeitet zurück.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R239", "heading": "Prototype/Vorserienmodel", "body": "Lieber Partner,\nbei dem von Ihnen eingesendeten Produkt handelt es sich um einen Prototypen.\nDieser Prototyp war nicht für den Markt bestimmt und niemals zum Verkauf freigegeben.\nAußerdem war das Produkt nicht fahrbereit sondern nur ein Schauobjekt.\nNatürlich stellt sich die Frage woher die Kundin diesen Prototypen erhalten/erworben hat.\nDiese Bezugsperson ist gleichzeitig Ansprechpartner für die Kundin.\nDas Produkt ist Eigentum unseres Unternehmens\nDer Prototyp muss von unserer Seite einbehalten und vernichtet werden.", "full": "Prototype/Vorserienmodel\nLieber Partner,\nbei dem von Ihnen eingesendeten Produkt handelt es sich um einen Prototypen.\nDieser Prototyp war nicht für den Markt bestimmt und niemals zum Verkauf freigegeben.\nAußerdem war das Produkt nicht fahrbereit sondern nur ein Schauobjekt.\nNatürlich stellt sich die Frage woher die Kundin diesen Prototypen erhalten/erworben hat.\nDiese Bezugsperson ist gleichzeitig Ansprechpartner für die Kundin.\nDas Produkt ist Eigentum unseres Unternehmens\nDer Prototyp muss von unserer Seite einbehalten und vernichtet werden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R240", "heading": "Diverse SRAM Teile unbearbeitet zurück!", "body": "Sehr schlecht verpackte Teile! Keine Bearbeitung durch den STS!\nWir bitten die Teile genau auf Beschädigungen zu prüfen, aufzuführen und gegebenenfalls erneut zur Bearbeitung einzuschicken!\nBitte die Teile sicher verpackt zur Reklamation/Service einsenden", "full": "Diverse SRAM Teile unbearbeitet zurück!\nSehr schlecht verpackte Teile! Keine Bearbeitung durch den STS!\nWir bitten die Teile genau auf Beschädigungen zu prüfen, aufzuführen und gegebenenfalls erneut zur Bearbeitung einzuschicken!\nBitte die Teile sicher verpackt zur Reklamation/Service einsenden", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R241", "heading": "Seriennummerbenötigt", "body": "Hallo, für eine Bearbeitung benötigen wir die Seriennummer des Produkt (wo zu finden?) bitte tragt diese in das entsprechende Feld ein.\nIhr findet hier ebenfalls eine Hilfestellung zur Lokalisierung.\nhttps://www.sram.com/globalassets/document-hierarchy/service-manuals/component-serial-number-locator.pdf", "full": "Seriennummerbenötigt\nHallo, für eine Bearbeitung benötigen wir die Seriennummer des Produkt (wo zu finden?) bitte tragt diese in das entsprechende Feld ein.\nIhr findet hier ebenfalls eine Hilfestellung zur Lokalisierung.\nhttps://www.sram.com/globalassets/document-hierarchy/service-manuals/component-serial-number-locator.pdf", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R242", "heading": "Reinigungspauschale", "body": "Hallo, die von euch eingesandten Produkt waren extrem verschmutzt. Bitte achtet darauf, dass die Produkte vor der Einsendung grob gereinigt werden sollten, andernfalls sind wir gezwungen in Zukunft eine Reinigungspauschale von 15€ netto zu berechnen.", "full": "Reinigungspauschale\nHallo, die von euch eingesandten Produkt waren extrem verschmutzt. Bitte achtet darauf, dass die Produkte vor der Einsendung grob gereinigt werden sollten, andernfalls sind wir gezwungen in Zukunft eine Reinigungspauschale von 15€ netto zu berechnen.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R243", "heading": "Farbgebung", "body": "Hallo,\nleider ist es uns bei bestimmten Farbgebungen nicht möglich, diese in den Garantieabwicklungen zu berücksichtigen.\nUnser Bestreben ist es natürlich das Produkt möglichst Farblich passend auszuliefern.\nDie Farbgebung ist nicht das spezifische und entscheidende Merkmal für ein Produkt, diese jedoch wurden hier erfüllt.", "full": "Farbgebung\nHallo,\nleider ist es uns bei bestimmten Farbgebungen nicht möglich, diese in den Garantieabwicklungen zu berücksichtigen.\nUnser Bestreben ist es natürlich das Produkt möglichst Farblich passend auszuliefern.\nDie Farbgebung ist nicht das spezifische und entscheidende Merkmal für ein Produkt, diese jedoch wurden hier erfüllt.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R244", "heading": "Garantieabwickelungen für Endverbraucher In-/ und Ausland", "body": "Hallo,\nder Endverbraucher kann sich gerne an (einen Händler/ den Distributor) vor Ort wenden und eine Anfrage stellen ob eine Reklamation über diesen möglich ist.\nDer Käufer hat natürlich das Recht eine Rückholung durch Sie als Verkäufer zu verlangen.\nBei einer Rückholung von euerer Seite ist dies über den offiziellen Weg nach Erhalt der Freigabe über das B2B Portal einzusenden.\nAuszug aus unseren Garantiebestimmungen:\n„Ansprüche aus dieser Gewährleistung sind über den Händler, bei dem das Fahrrad oder die SRAM-Komponente erworben wurde, oder eine autorisierte SRAM-Servicewerkstatt geltend zu machen. Der Kaufbeleg muss im Original vorgelegt werden.“", "full": "Garantieabwickelungen für Endverbraucher In-/ und Ausland\nHallo,\nder Endverbraucher kann sich gerne an (einen Händler/ den Distributor) vor Ort wenden und eine Anfrage stellen ob eine Reklamation über diesen möglich ist.\nDer Käufer hat natürlich das Recht eine Rückholung durch Sie als Verkäufer zu verlangen.\nBei einer Rückholung von euerer Seite ist dies über den offiziellen Weg nach Erhalt der Freigabe über das B2B Portal einzusenden.\nAuszug aus unseren Garantiebestimmungen:\n„Ansprüche aus dieser Gewährleistung sind über den Händler, bei dem das Fahrrad oder die SRAM-Komponente erworben wurde, oder eine autorisierte SRAM-Servicewerkstatt geltend zu machen. Der Kaufbeleg muss im Original vorgelegt werden.“", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R245", "heading": "Endverbraucher", "body": "Produkt  unbearbeitet zurück.\nWir müssen dir mitteilen, dass wir keine Reklamationen von Endverbrauchern bearbeiten können.\nDer SRAM Technik Support ist ein reiner Händlerservice und kann nur direkt mit dem  Fachhändlern zusammen arbeiten.\nBitte wende dicg sich mit deiner Reklamation und einem Verkaufsbeleg an einen Fachhändler.", "full": "Endverbraucher\nProdukt  unbearbeitet zurück.\nWir müssen dir mitteilen, dass wir keine Reklamationen von Endverbrauchern bearbeiten können.\nDer SRAM Technik Support ist ein reiner Händlerservice und kann nur direkt mit dem  Fachhändlern zusammen arbeiten.\nBitte wende dicg sich mit deiner Reklamation und einem Verkaufsbeleg an einen Fachhändler.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R246", "heading": "Kunde unzufrieden", "body": "Hallo,\nwir bedauern, dass der Kunde mit seinem Produkt unzufrieden ist und möchten natürlich schnellstmöglich eine zufriedenstellende Lösung finden.", "full": "Kunde unzufrieden\nHallo,\nwir bedauern, dass der Kunde mit seinem Produkt unzufrieden ist und möchten natürlich schnellstmöglich eine zufriedenstellende Lösung finden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R247", "heading": "DEADLINES für KVAs und Warten auf Kundenantwort:", "body": "-KVA oder Rückfragen an Händler      -    Mit bitte um Rückmeldung innerhalb von 3 Werktagen (Portal)\n-Nach Ablauf der 3 Tage                       -    Erneut Kontakt zum Händler aufnehem (Telefonisch oder Portal) 24h Frist setzen\n-Nach Ablauf der 24h                            -    Portalnachricht oder Anruft, dass der Auftrag unbearbeitet zurückgeschickt wird\n-24h nach der Portalnachricht             -    Auftrag geht unbearbeitet zurück\nFalls Händler nach Aufschub fragen (z.B. weil Kunde nicht erreichbar) natürlich gewähren\nVor Rücksendung sollte der Händler mindestens einmal telefonisch kontaktiert werden", "full": "DEADLINES für KVAs und Warten auf Kundenantwort:\n-KVA oder Rückfragen an Händler      -    Mit bitte um Rückmeldung innerhalb von 3 Werktagen (Portal)\n-Nach Ablauf der 3 Tage                       -    Erneut Kontakt zum Händler aufnehem (Telefonisch oder Portal) 24h Frist setzen\n-Nach Ablauf der 24h                            -    Portalnachricht oder Anruft, dass der Auftrag unbearbeitet zurückgeschickt wird\n-24h nach der Portalnachricht             -    Auftrag geht unbearbeitet zurück\nFalls Händler nach Aufschub fragen (z.B. weil Kunde nicht erreichbar) natürlich gewähren\nVor Rücksendung sollte der Händler mindestens einmal telefonisch kontaktiert werden", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R248", "heading": "Voraussetzung zur Bearbeitung/Erstellung eines KVA´s", "body": "Bevor ein KVA geschrieben wird, muss eine Beurteilung des Produkts durch die Demontage von mindestens Lower Leg, AirCan oder Lower Post stattfinden.\nAlle Shafteinheiten müssen kontrolliert sein, wie auch der Zustand des Produkts durch Verschmutzung oder eventuelle Werkzeugspuren-/ beschädigungen.", "full": "Voraussetzung zur Bearbeitung/Erstellung eines KVA´s\nBevor ein KVA geschrieben wird, muss eine Beurteilung des Produkts durch die Demontage von mindestens Lower Leg, AirCan oder Lower Post stattfinden.\nAlle Shafteinheiten müssen kontrolliert sein, wie auch der Zustand des Produkts durch Verschmutzung oder eventuelle Werkzeugspuren-/ beschädigungen.", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R249", "heading": "Rücksendung durch unbeantworteten KVA", "body": "Wenn das Bauteil durch eine fehlende Rückmeldung auf den KVA nicht bearbeitet wird, muss dieses zusammengebaut und mit Schmierstoffen befüllt, zurückgeschickt werden.\nEine Ausnahme wird gebildet, wenn entweder der Defekt so gravierend ist, dass das Bauteil nach dem Zusammenbau und bei Nutzung unfahrbar wird (Beispiel: extrem starke Kratzer auf Gleitflächen und dadurch Luft-/ Ölverlust), oder wenn der Defekt ein Sicherheitsrisiko darstellt.\n(Beispiel: falsches Bremsmedium verwendet, defekte Gewinde am Lower)", "full": "Rücksendung durch unbeantworteten KVA\nWenn das Bauteil durch eine fehlende Rückmeldung auf den KVA nicht bearbeitet wird, muss dieses zusammengebaut und mit Schmierstoffen befüllt, zurückgeschickt werden.\nEine Ausnahme wird gebildet, wenn entweder der Defekt so gravierend ist, dass das Bauteil nach dem Zusammenbau und bei Nutzung unfahrbar wird (Beispiel: extrem starke Kratzer auf Gleitflächen und dadurch Luft-/ Ölverlust), oder wenn der Defekt ein Sicherheitsrisiko darstellt.\n(Beispiel: falsches Bremsmedium verwendet, defekte Gewinde am Lower)", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R250", "heading": "Handhabe herstellerfremde Bauteile und Händler-Service", "body": "Sollte ein Service seitens Händler nicht nach unseren Vorgaben durchgeführt worden sein und dadurch die Qualität oder das Verhalten des Produktes negativ beeinflusst werden, müssen wir einen kostenpflichtigen Service verlangen. Gleiches gilt für herstellerfremde Bauteile, wie Staubabstreifer, Airshaft, Ceramic Speed Cages, etc., welche verbaut wurden; diese werden von uns nicht wieder verbaut, da wir keine Gewährleistung für herstellerfremde Produkte übernehmen. Zudem erlischt für den Kunden die Garantie nach dem Einbau von herstellfremden Produkten.", "full": "Handhabe herstellerfremde Bauteile und Händler-Service\nSollte ein Service seitens Händler nicht nach unseren Vorgaben durchgeführt worden sein und dadurch die Qualität oder das Verhalten des Produktes negativ beeinflusst werden, müssen wir einen kostenpflichtigen Service verlangen. Gleiches gilt für herstellerfremde Bauteile, wie Staubabstreifer, Airshaft, Ceramic Speed Cages, etc., welche verbaut wurden; diese werden von uns nicht wieder verbaut, da wir keine Gewährleistung für herstellerfremde Produkte übernehmen. Zudem erlischt für den Kunden die Garantie nach dem Einbau von herstellfremden Produkten.", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}], "Portal & E-Mail": [{"id": "Info_R285", "heading": "Versandkostenübernahme", "body": "Entstandene Versandkosten müssen mit dem jeweiligen Vertragspartner (Vertrieb/ Fahrradhersteller direkt) zu einzelnen Komponenten abgewickelt werden. SRAM nimmt keine Rückerstattung der Versandkosten vor.\nGarantiebearbeitungen werden unsererseits kostenfrei zurück geschickt und bei Serviceaufträgen entstehen Versandkosten in Höhe von 6,50€.", "full": "Versandkostenübernahme\nEntstandene Versandkosten müssen mit dem jeweiligen Vertragspartner (Vertrieb/ Fahrradhersteller direkt) zu einzelnen Komponenten abgewickelt werden. SRAM nimmt keine Rückerstattung der Versandkosten vor.\nGarantiebearbeitungen werden unsererseits kostenfrei zurück geschickt und bei Serviceaufträgen entstehen Versandkosten in Höhe von 6,50€.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R286", "heading": "Vergütung / Kostenerstattung Garantieleistungen", "body": "Leider ist es uns nicht möglich eine Aufwandspauschale zur Verfügung zu stellen.\nDiese muss jeweils mit dem Vertragspartner verhandelt werden.\nWir als Komponentenhersteller können ohne Vertragsgrundlage mit euch keinerlei Kostenerstattungen übernehmen.\nWir bitten um Verständnis.\nUnsere Garantieleistung sowie der Rückversand sind natürlich kostenfrei.", "full": "Vergütung / Kostenerstattung Garantieleistungen\nLeider ist es uns nicht möglich eine Aufwandspauschale zur Verfügung zu stellen.\nDiese muss jeweils mit dem Vertragspartner verhandelt werden.\nWir als Komponentenhersteller können ohne Vertragsgrundlage mit euch keinerlei Kostenerstattungen übernehmen.\nWir bitten um Verständnis.\nUnsere Garantieleistung sowie der Rückversand sind natürlich kostenfrei.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R287", "heading": "Rückerstattung der Servicekosten", "body": "Hallo XXX,\neine Rückerstattung der Servicekosten ist leider nicht möglich.\nWir haben euch einen KVA im PORTAL System zukommen lassen.\nDer Serviceauftrag wurde von euch bestätigt und wie gewünscht ausgeführt.\nUm Konflikte zu umgehen, weist den Kunden auf unsere Wartungsintervalle hin und haltet Rücksprache vor einer Freigabe.", "full": "Rückerstattung der Servicekosten\nHallo XXX,\neine Rückerstattung der Servicekosten ist leider nicht möglich.\nWir haben euch einen KVA im PORTAL System zukommen lassen.\nDer Serviceauftrag wurde von euch bestätigt und wie gewünscht ausgeführt.\nUm Konflikte zu umgehen, weist den Kunden auf unsere Wartungsintervalle hin und haltet Rücksprache vor einer Freigabe.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R288", "heading": "Kaufbeleg / Rechnungskopie", "body": "Bitte beachtet, dass für Garantieanträge generell ein Kaufbeleg notwendig ist.\nDieser kann gerne auch digital dem Auftrag beigefügt werden.\nGgf. wird das Produkt unbearbeitet zurückgeschickt.", "full": "Kaufbeleg / Rechnungskopie\nBitte beachtet, dass für Garantieanträge generell ein Kaufbeleg notwendig ist.\nDieser kann gerne auch digital dem Auftrag beigefügt werden.\nGgf. wird das Produkt unbearbeitet zurückgeschickt.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R289", "heading": "Fehlende Unterlagen/Anschreiben:", "body": "Bitte beachtet, dass für alle Einsendungen entsprechende Dokumente (Return Authorization/ Rücksendungsbeleg ggf. Rechnungskopie für Garantieanträge) notwendig sind.\nAndernfalls kann die Einsendung nicht bearbeitet werden, bzw. verzögert sich die Bearbeitungszeit.\nUnter Umständen wird das Produkt unbearbeitet zurückgeschickt.", "full": "Fehlende Unterlagen/Anschreiben:\nBitte beachtet, dass für alle Einsendungen entsprechende Dokumente (Return Authorization/ Rücksendungsbeleg ggf. Rechnungskopie für Garantieanträge) notwendig sind.\nAndernfalls kann die Einsendung nicht bearbeitet werden, bzw. verzögert sich die Bearbeitungszeit.\nUnter Umständen wird das Produkt unbearbeitet zurückgeschickt.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R290", "heading": "Servicecenter kein Verkauf möglich", "body": "Liebe Partner,\nda wir ein reines Servicecenter sind, ist es generell nicht möglich Produkte direkt über uns zu erwerben.\nBitte wenden euch an unsere Distributoren:\nhttps://www.sram.com/sites/default/files/di_list_sram_18q4.pdf", "full": "Servicecenter kein Verkauf möglich\nLiebe Partner,\nda wir ein reines Servicecenter sind, ist es generell nicht möglich Produkte direkt über uns zu erwerben.\nBitte wenden euch an unsere Distributoren:\nhttps://www.sram.com/sites/default/files/di_list_sram_18q4.pdf", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R291", "heading": "Vorablieferung", "body": "Einmalige Vorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "full": "Vorablieferung\nEinmalige Vorab-Ersatzteillieferung im Rahmen der Garantie\nDas defekte Teil ist mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück zu senden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R292", "heading": "Vorablieferung mit Upgrade", "body": "Vorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade auf NX.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück senden.", "full": "Vorablieferung mit Upgrade\nVorab-Ersatzteillieferung im Rahmen der Garantie.\nEinmaliges Upgrade auf NX.\nDefektes Teil mit Ausdruck der Auftragsbestätigung (Order Confirmation) zur Entlastung an uns zurück senden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R293", "heading": "Nur komplette Produkte", "body": "Kulanztausch.\nBitte sendet, wenn nicht anders abgesprochen, ausschließlich komplette Produkte zur Bearbeitung ein.", "full": "Nur komplette Produkte\nKulanztausch.\nBitte sendet, wenn nicht anders abgesprochen, ausschließlich komplette Produkte zur Bearbeitung ein.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R294", "heading": "Keine RA", "body": "Bitte beachtet, dass wir ausschließlich Einsendungen mit entsprechender RA-Nummer bearbeiten können.\nLeider haben wir auch nach einer Erinnerung keine Rückmeldung erhalten und senden euch somit das Produkt unbearbeitet zurück.", "full": "Keine RA\nBitte beachtet, dass wir ausschließlich Einsendungen mit entsprechender RA-Nummer bearbeiten können.\nLeider haben wir auch nach einer Erinnerung keine Rückmeldung erhalten und senden euch somit das Produkt unbearbeitet zurück.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R295", "heading": "Prototype/Vorserienmodel", "body": "Lieber Partner,\nbei dem von Ihnen eingesendeten Produkt handelt es sich um einen Prototypen.\nDieser Prototyp war nicht für den Markt bestimmt und niemals zum Verkauf freigegeben.\nAußerdem war das Produkt nicht fahrbereit sondern nur ein Schauobjekt.\nNatürlich stellt sich die Frage woher die Kundin diesen Prototypen erhalten/erworben hat.\nDiese Bezugsperson ist gleichzeitig Ansprechpartner für die Kundin.\nDas Produkt ist Eigentum unseres Unternehmens\nDer Prototyp muss von unserer Seite einbehalten und vernichtet werden.", "full": "Prototype/Vorserienmodel\nLieber Partner,\nbei dem von Ihnen eingesendeten Produkt handelt es sich um einen Prototypen.\nDieser Prototyp war nicht für den Markt bestimmt und niemals zum Verkauf freigegeben.\nAußerdem war das Produkt nicht fahrbereit sondern nur ein Schauobjekt.\nNatürlich stellt sich die Frage woher die Kundin diesen Prototypen erhalten/erworben hat.\nDiese Bezugsperson ist gleichzeitig Ansprechpartner für die Kundin.\nDas Produkt ist Eigentum unseres Unternehmens\nDer Prototyp muss von unserer Seite einbehalten und vernichtet werden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R296", "heading": "Diverse SRAM Teile unbearbeitet zurück!", "body": "Sehr schlecht verpackte Teile! Keine Bearbeitung durch den STS!\nWir bitten die Teile genau auf Beschädigungen zu prüfen, aufzuführen und gegebenenfalls erneut zur Bearbeitung einzuschicken!\nBitte die Teile sicher verpackt zur Reklamation/Service einsenden", "full": "Diverse SRAM Teile unbearbeitet zurück!\nSehr schlecht verpackte Teile! Keine Bearbeitung durch den STS!\nWir bitten die Teile genau auf Beschädigungen zu prüfen, aufzuführen und gegebenenfalls erneut zur Bearbeitung einzuschicken!\nBitte die Teile sicher verpackt zur Reklamation/Service einsenden", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R297", "heading": "Seriennummerbenötigt", "body": "Hallo, für eine Bearbeitung benötigen wir die Seriennummer des Produkt (wo zu finden?) bitte tragt diese in das entsprechende Feld ein.\nIhr findet hier ebenfalls eine Hilfestellung zur Lokalisierung.\nhttps://www.sram.com/globalassets/document-hierarchy/service-manuals/component-serial-number-locator.pdf", "full": "Seriennummerbenötigt\nHallo, für eine Bearbeitung benötigen wir die Seriennummer des Produkt (wo zu finden?) bitte tragt diese in das entsprechende Feld ein.\nIhr findet hier ebenfalls eine Hilfestellung zur Lokalisierung.\nhttps://www.sram.com/globalassets/document-hierarchy/service-manuals/component-serial-number-locator.pdf", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R298", "heading": "Reinigungspauschale", "body": "Hallo, die von euch eingesandten Produkt waren extrem verschmutzt. Bitte achtet darauf, dass die Produkte vor der Einsendung grob gereinigt werden sollten, andernfalls sind wir gezwungen in Zukunft eine Reinigungspauschale von 15€ netto zu berechnen.", "full": "Reinigungspauschale\nHallo, die von euch eingesandten Produkt waren extrem verschmutzt. Bitte achtet darauf, dass die Produkte vor der Einsendung grob gereinigt werden sollten, andernfalls sind wir gezwungen in Zukunft eine Reinigungspauschale von 15€ netto zu berechnen.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R299", "heading": "Farbgebung", "body": "Hallo,\nleider ist es uns bei bestimmten Farbgebungen nicht möglich, diese in den Garantieabwicklungen zu berücksichtigen.\nUnser Bestreben ist es natürlich das Produkt möglichst Farblich passend auszuliefern.\nDie Farbgebung ist nicht das spezifische und entscheidende Merkmal für ein Produkt, diese jedoch wurden hier erfüllt.", "full": "Farbgebung\nHallo,\nleider ist es uns bei bestimmten Farbgebungen nicht möglich, diese in den Garantieabwicklungen zu berücksichtigen.\nUnser Bestreben ist es natürlich das Produkt möglichst Farblich passend auszuliefern.\nDie Farbgebung ist nicht das spezifische und entscheidende Merkmal für ein Produkt, diese jedoch wurden hier erfüllt.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R300", "heading": "Kunde und Endkunde", "body": "", "full": "Kunde und Endkunde", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R301", "heading": "Garantieabwickelungen für Endverbraucher In-/ und Ausland", "body": "Hallo,\nder Endverbraucher kann sich gerne an (einen Händler/ den Distributor) vor Ort wenden und eine Anfrage stellen ob eine Reklamation über diesen möglich ist.\nDer Käufer hat natürlich das Recht eine Rückholung durch Sie als Verkäufer zu verlangen.\nBei einer Rückholung von euerer Seite ist dies über den offiziellen Weg nach Erhalt der Freigabe über das B2B Portal einzusenden.\nAuszug aus unseren Garantiebestimmungen:\n„Ansprüche aus dieser Gewährleistung sind über den Händler, bei dem das Fahrrad oder die SRAM-Komponente erworben wurde, oder eine autorisierte SRAM-Servicewerkstatt geltend zu machen. Der Kaufbeleg muss im Original vorgelegt werden.“", "full": "Garantieabwickelungen für Endverbraucher In-/ und Ausland\nHallo,\nder Endverbraucher kann sich gerne an (einen Händler/ den Distributor) vor Ort wenden und eine Anfrage stellen ob eine Reklamation über diesen möglich ist.\nDer Käufer hat natürlich das Recht eine Rückholung durch Sie als Verkäufer zu verlangen.\nBei einer Rückholung von euerer Seite ist dies über den offiziellen Weg nach Erhalt der Freigabe über das B2B Portal einzusenden.\nAuszug aus unseren Garantiebestimmungen:\n„Ansprüche aus dieser Gewährleistung sind über den Händler, bei dem das Fahrrad oder die SRAM-Komponente erworben wurde, oder eine autorisierte SRAM-Servicewerkstatt geltend zu machen. Der Kaufbeleg muss im Original vorgelegt werden.“", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R302", "heading": "Endverbraucher", "body": "Produkt unbearbeitet zurück.\nWir müssen dir mitteilen, dass wir keine Reklamationen von Endverbrauchern bearbeiten können.\nDer SRAM Technik Support ist ein reiner Händlerservice und kann nur direkt mit dem  Fachhändlern zusammen arbeiten.\nBitte wende dich sich mit deiner Reklamation und einem Verkaufsbeleg an einen Fachhändler.", "full": "Endverbraucher\nProdukt unbearbeitet zurück.\nWir müssen dir mitteilen, dass wir keine Reklamationen von Endverbrauchern bearbeiten können.\nDer SRAM Technik Support ist ein reiner Händlerservice und kann nur direkt mit dem  Fachhändlern zusammen arbeiten.\nBitte wende dich sich mit deiner Reklamation und einem Verkaufsbeleg an einen Fachhändler.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R303", "heading": "Kunde unzufrieden", "body": "Hallo,\nwir bedauern, dass der Kunde mit seinem Produkt unzufrieden ist und möchten natürlich schnellstmöglich eine zufriedenstellende Lösung finden.", "full": "Kunde unzufrieden\nHallo,\nwir bedauern, dass der Kunde mit seinem Produkt unzufrieden ist und möchten natürlich schnellstmöglich eine zufriedenstellende Lösung finden.", "type": "Allgemeine Texte,Infoschreiben etc."}, {"id": "Info_R280", "heading": "DEADLINES für KVAs und Warten auf Kundenantwort:", "body": "-KVA oder Rückfragen an Händler      -    Mit bitte um Rückmeldung innerhalb von 3 Werktagen (Portal)\n-Nach Ablauf der 3 Tage                       -    Erneut Kontakt zum Händler aufnehem (Telefonisch oder Portal) 24h Frist setzen\n-Nach Ablauf der 24h                            -    Portalnachricht oder Anruft, dass der Auftrag unbearbeitet zurückgeschickt wird\n-24h nach der Portalnachricht             -    Auftrag geht unbearbeitet zurück\nFalls Händler nach Aufschub fragen (z.B. weil Kunde nicht erreichbar) natürlich gewähren\nVor Rücksendung sollte der Händler mindestens einmal telefonisch kontaktiert werden", "full": "DEADLINES für KVAs und Warten auf Kundenantwort:\n-KVA oder Rückfragen an Händler      -    Mit bitte um Rückmeldung innerhalb von 3 Werktagen (Portal)\n-Nach Ablauf der 3 Tage                       -    Erneut Kontakt zum Händler aufnehem (Telefonisch oder Portal) 24h Frist setzen\n-Nach Ablauf der 24h                            -    Portalnachricht oder Anruft, dass der Auftrag unbearbeitet zurückgeschickt wird\n-24h nach der Portalnachricht             -    Auftrag geht unbearbeitet zurück\nFalls Händler nach Aufschub fragen (z.B. weil Kunde nicht erreichbar) natürlich gewähren\nVor Rücksendung sollte der Händler mindestens einmal telefonisch kontaktiert werden", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R281", "heading": "Voraussetzung zur Bearbeitung/Erstellung eines KVA´s", "body": "", "full": "Voraussetzung zur Bearbeitung/Erstellung eines KVA´s", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R282", "heading": "Bevor ein KVA geschrieben wird, muss eine Beurteilung des Produkts durch die Demontage von mindestens Lower Leg, AirCan oder Lower Post stattfinden.", "body": "Alle Shafteinheiten müssen kontrolliert sein, wie auch der Zustand des Produkts durch Verschmutzung oder eventuelle Werkzeugspuren-/ beschädigungen.", "full": "Bevor ein KVA geschrieben wird, muss eine Beurteilung des Produkts durch die Demontage von mindestens Lower Leg, AirCan oder Lower Post stattfinden.\nAlle Shafteinheiten müssen kontrolliert sein, wie auch der Zustand des Produkts durch Verschmutzung oder eventuelle Werkzeugspuren-/ beschädigungen.", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R283", "heading": "Rücksendung durch unbeantworteten KVA", "body": "Wenn das Bauteil durch eine fehlende Rückmeldung auf den KVA nicht bearbeitet wird, muss dieses zusammengebaut und mit Schmierstoffen befüllt, zurückgeschickt werden.\nEine Ausnahme wird gebildet, wenn entweder der Defekt so gravierend ist, dass das Bauteil nach dem Zusammenbau und bei Nutzung unfahrbar wird (Beispiel: extrem starke Kratzer auf Gleitflächen und dadurch Luft-/ Ölverlust), oder wenn der Defekt ein Sicherheitsrisiko darstellt.\n(Beispiel: falsches Bremsmedium verwendet, defekte Gewinde am Lower)", "full": "Rücksendung durch unbeantworteten KVA\nWenn das Bauteil durch eine fehlende Rückmeldung auf den KVA nicht bearbeitet wird, muss dieses zusammengebaut und mit Schmierstoffen befüllt, zurückgeschickt werden.\nEine Ausnahme wird gebildet, wenn entweder der Defekt so gravierend ist, dass das Bauteil nach dem Zusammenbau und bei Nutzung unfahrbar wird (Beispiel: extrem starke Kratzer auf Gleitflächen und dadurch Luft-/ Ölverlust), oder wenn der Defekt ein Sicherheitsrisiko darstellt.\n(Beispiel: falsches Bremsmedium verwendet, defekte Gewinde am Lower)", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R284", "heading": "Handhabe herstellerfremde Bauteile und Händler-Service", "body": "Sollte ein Service seitens Händler nicht nach unseren Vorgaben durchgeführt worden sein und dadurch die Qualität oder das Verhalten des Produktes negativ beeinflusst werden, müssen wir einen kostenpflichtigen Service verlangen. Gleiches gilt für herstellerfremde Bauteile, wie Staubabstreifer, Airshaft, Ceramic Speed Cages, etc., welche verbaut wurden; diese werden von uns nicht wieder verbaut, da wir keine Gewährleistung für herstellerfremde Produkte übernehmen. Zudem erlischt für den Kunden die Garantie nach dem Einbau von herstellfremden Produkten.", "full": "Handhabe herstellerfremde Bauteile und Händler-Service\nSollte ein Service seitens Händler nicht nach unseren Vorgaben durchgeführt worden sein und dadurch die Qualität oder das Verhalten des Produktes negativ beeinflusst werden, müssen wir einen kostenpflichtigen Service verlangen. Gleiches gilt für herstellerfremde Bauteile, wie Staubabstreifer, Airshaft, Ceramic Speed Cages, etc., welche verbaut wurden; diese werden von uns nicht wieder verbaut, da wir keine Gewährleistung für herstellerfremde Produkte übernehmen. Zudem erlischt für den Kunden die Garantie nach dem Einbau von herstellfremden Produkten.", "type": "KVA Voraussetzung, Vorgehen und deren Rücksendung"}, {"id": "Info_R273", "heading": "Garantieantrag Portal benutzen", "body": "Lieber Partner,\nbitte erstellt einen Garantie- oder Serviceantrag über unser SRAM B2B Dealer Service PORTAL.\nNach Erhalt der Return Authorization (Einsende-Bestätigung als PDF Datei) sendet das Produkt zur Bearbeitung ein.\nEure Aufträge können online eingesehen und verwaltet werden.\nAnbei finden Ihr ein Einführungsvideo.\nEs folgen zwei separate Mails von SAP und SRAM. Die Erste (SAP) dient zur Erstellung des Passworts, die Zweite (SRAM) dient als Link zur PORTAL Startseite.\nBitte beachtet, dass das Programm ausschließlich auf den Google Chrome Browser ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des System, unter der Verwendung anderer Internet Browser, gewährleisten.\nBitte beachtet auch, dass wir ausschließlich das SEPA Lastschriftverfahren als Zahlungsmethode verwenden können.\nFür Fragen stehen wir euch natürlich gerne unter D - AT-CH +49 9721 / 2923238 oder sts.germany@sram.com zur Verfügung.", "full": "Garantieantrag Portal benutzen\nLieber Partner,\nbitte erstellt einen Garantie- oder Serviceantrag über unser SRAM B2B Dealer Service PORTAL.\nNach Erhalt der Return Authorization (Einsende-Bestätigung als PDF Datei) sendet das Produkt zur Bearbeitung ein.\nEure Aufträge können online eingesehen und verwaltet werden.\nAnbei finden Ihr ein Einführungsvideo.\nEs folgen zwei separate Mails von SAP und SRAM. Die Erste (SAP) dient zur Erstellung des Passworts, die Zweite (SRAM) dient als Link zur PORTAL Startseite.\nBitte beachtet, dass das Programm ausschließlich auf den Google Chrome Browser ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des System, unter der Verwendung anderer Internet Browser, gewährleisten.\nBitte beachtet auch, dass wir ausschließlich das SEPA Lastschriftverfahren als Zahlungsmethode verwenden können.\nFür Fragen stehen wir euch natürlich gerne unter D - AT-CH +49 9721 / 2923238 oder sts.germany@sram.com zur Verfügung.", "type": "E-Mail Vorlagen"}, {"id": "Info_R274", "heading": "Produkt ohne RA (Portal) eingesandt", "body": "Lieber Partner,\nwir haben eine Sendung zur Bearbeitung von euch erhalten, welche NICHT im SRAM B2B Dealer Service ONLINE PORTAL angelegt ist.\nBitte beachtet, dass Garantie- oder Serviceanträge generell über unser SRAM B2B Dealer Service ONLINE PORTAL angemeldet werden müssen.  \nLink Service- und Reklamationsaufträge auf b2b.sram.com\nEs ist möglich Dokumente, wie Rechnungen und Bilder digital anzuhängen, sowie Aufträge online zu verwalten und einzusehen.\nNach Erhalt der Return Authorization per E-Mail (Einsende-Bestätigung als PDF Datei) könnt ihr das Produkt zur Bearbeitung zu uns einsenden.Bitte beachtet, dass das Programm ausschließlich auf den Google Chrome Browser ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des Systems, unter der Verwendung anderer Internet Browser, gewährleisten.\nGarantie- und Serviceanträge müssen separat erstellt werden, jedoch können in einem Auftrag mehrere Produkte hinzugefügt werden.\nBitte vermerkt dringend, dass das Produkt bereits bei uns eingegangen ist.\nProdukt / Seriennummer\nFür Fragen stehen wir euch natürlich gerne unter D - AT-CH +49 9721 / 2923238 oder sts.germany@sram.com zur Verfügung.\nFür eine Bearbeitung bitten wir darum, den Antrag nachträglich, innerhalb der nächsten 48 Stunden, zu erstellen. Andernfalls wird das Produkt unbearbeitet zurückgesendet.", "full": "Produkt ohne RA (Portal) eingesandt\nLieber Partner,\nwir haben eine Sendung zur Bearbeitung von euch erhalten, welche NICHT im SRAM B2B Dealer Service ONLINE PORTAL angelegt ist.\nBitte beachtet, dass Garantie- oder Serviceanträge generell über unser SRAM B2B Dealer Service ONLINE PORTAL angemeldet werden müssen.  \nLink Service- und Reklamationsaufträge auf b2b.sram.com\nEs ist möglich Dokumente, wie Rechnungen und Bilder digital anzuhängen, sowie Aufträge online zu verwalten und einzusehen.\nNach Erhalt der Return Authorization per E-Mail (Einsende-Bestätigung als PDF Datei) könnt ihr das Produkt zur Bearbeitung zu uns einsenden.Bitte beachtet, dass das Programm ausschließlich auf den Google Chrome Browser ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des Systems, unter der Verwendung anderer Internet Browser, gewährleisten.\nGarantie- und Serviceanträge müssen separat erstellt werden, jedoch können in einem Auftrag mehrere Produkte hinzugefügt werden.\nBitte vermerkt dringend, dass das Produkt bereits bei uns eingegangen ist.\nProdukt / Seriennummer\nFür Fragen stehen wir euch natürlich gerne unter D - AT-CH +49 9721 / 2923238 oder sts.germany@sram.com zur Verfügung.\nFür eine Bearbeitung bitten wir darum, den Antrag nachträglich, innerhalb der nächsten 48 Stunden, zu erstellen. Andernfalls wird das Produkt unbearbeitet zurückgesendet.", "type": "E-Mail Vorlagen"}, {"id": "Info_R275", "heading": "Produkteinsendung ohne Anschreiben", "body": "Lieber Partner,\nwir haben ein Produkt zur Reklamation/Service von euch erhalten.\nLeider wurde bei der Einsendung keine RA-Nummer vermerkt.\nDas eingesandte Produkt konnte diesmal trotzdem zugeordnet werden und wird von uns nun bearbeitet.\nBitte gebt bei den nächsten Einsendung die Auftragsnummer an oder nutzt die Auftragsbestätigung (pdf per Mail) als Lieferschein.", "full": "Produkteinsendung ohne Anschreiben\nLieber Partner,\nwir haben ein Produkt zur Reklamation/Service von euch erhalten.\nLeider wurde bei der Einsendung keine RA-Nummer vermerkt.\nDas eingesandte Produkt konnte diesmal trotzdem zugeordnet werden und wird von uns nun bearbeitet.\nBitte gebt bei den nächsten Einsendung die Auftragsnummer an oder nutzt die Auftragsbestätigung (pdf per Mail) als Lieferschein.", "type": "E-Mail Vorlagen"}, {"id": "Info_R276", "heading": "CQF Ware", "body": "Additional Info:\nCQF defective bicycle part sent only for evaluation, not for sale! Defekte Teile nur für Untersuchungen verschickt.\nInvoice for custom purposes only / Rechnung nur für Zollzwecke. Please do not treat it as a liability.", "full": "CQF Ware\nAdditional Info:\nCQF defective bicycle part sent only for evaluation, not for sale! Defekte Teile nur für Untersuchungen verschickt.\nInvoice for custom purposes only / Rechnung nur für Zollzwecke. Please do not treat it as a liability.", "type": "E-Mail Vorlagen"}, {"id": "Info_R277", "heading": "RA angeben", "body": "Bitte gebt bei der Einsendung generell die Auftragsnummer an oder nutzt die Auftragsbestätigung (pdf per Mail) als Lieferschein.", "full": "RA angeben\nBitte gebt bei der Einsendung generell die Auftragsnummer an oder nutzt die Auftragsbestätigung (pdf per Mail) als Lieferschein.", "type": "Informationen zur Nutzung"}, {"id": "Info_R278", "heading": "Mehrere Produkte in einem Auftrag anlegen", "body": "Lieber Partner,\nbitte beachtet, dass auch mehrere Produkte in einem Auftrag angelegt werden können.\nDies spart ggf. Versandkosten und Verpackungsmaterial für den Rückversand.\nBenutzt hierfür die Funktion \"Produkttyp hinzufügen\" oder den \"Pfeil Zurück\" oben links.\nLediglich Garantie- und Serviceaufträge müssen separiert werden.", "full": "Mehrere Produkte in einem Auftrag anlegen\nLieber Partner,\nbitte beachtet, dass auch mehrere Produkte in einem Auftrag angelegt werden können.\nDies spart ggf. Versandkosten und Verpackungsmaterial für den Rückversand.\nBenutzt hierfür die Funktion \"Produkttyp hinzufügen\" oder den \"Pfeil Zurück\" oben links.\nLediglich Garantie- und Serviceaufträge müssen separiert werden.", "type": "Informationen zur Nutzung"}, {"id": "Info_R279", "heading": "Admin Account SEPA einrichten", "body": "Lieber Partner,\num Aufträge rundum bearbeiten zu können, muss in eurem Account SEPA als Zahlungsmethode hinterlegt werden. Zahlungspflichtige Aufträge können generell nur mit einem hinterlegten SEPA Mandat bearbeitet werden. Anfallende Kosten werden seitens STS stets mit euch kommuniziert. \nBitte geht dazu in eure Kontoeinstellungen unter \"Mein Konto\" und \"Zahlungsinformationen\" direkt in eurem B2B Konto und füllt  dort unter \"Zahlungsmethoden\" die Felder \"SEPA-Verkaufs\" und \"SEPA-Dienstleistungsmandate\" für die Erteilung des Lastschriftmandats aus.\nBitte beachtet zusätzlich, dass das Programm ausschließlich auf den Google Chrome Browser und Edge ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des Systems, unter der Verwendung anderer Internet Browser, gewährleisten.\nFür Fragen stehen wir euch natürlich gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "full": "Admin Account SEPA einrichten\nLieber Partner,\num Aufträge rundum bearbeiten zu können, muss in eurem Account SEPA als Zahlungsmethode hinterlegt werden. Zahlungspflichtige Aufträge können generell nur mit einem hinterlegten SEPA Mandat bearbeitet werden. Anfallende Kosten werden seitens STS stets mit euch kommuniziert. \nBitte geht dazu in eure Kontoeinstellungen unter \"Mein Konto\" und \"Zahlungsinformationen\" direkt in eurem B2B Konto und füllt  dort unter \"Zahlungsmethoden\" die Felder \"SEPA-Verkaufs\" und \"SEPA-Dienstleistungsmandate\" für die Erteilung des Lastschriftmandats aus.\nBitte beachtet zusätzlich, dass das Programm ausschließlich auf den Google Chrome Browser und Edge ausgelegt- und entwickelt ist. Wir können zu keinem Zeitpunkt die volle Funktion des Systems, unter der Verwendung anderer Internet Browser, gewährleisten.\nFür Fragen stehen wir euch natürlich gerne unter D - AT-CH +49 9721 / 2923238 zur Verfügung.", "type": "Informationen zur Nutzung"}]};


// ── Update-Check ────────────────────────────────────────────────
// Läuft über die normale (eingeloggte) Browser-Session statt über
// Tampermonkeys unzuverlässigen anonymen Hintergrund-Check.
const SCRIPT_VERSION = '5.6.1';
const UPDATE_CHECK_URL = 'https://raw.githubusercontent.com/cteuschler/sram-lieferschein-texte/main/SRAM_Lieferschein_Texte.user.js';

// Sofortiger Startup-Log – sollte SOFORT beim Laden der Seite erscheinen,
// ganz ohne Panel-Klick. Wenn das nicht auftaucht, läuft das Script
// in diesem Tab/Browser gar nicht bzw. eine andere Version.
console.log('%c[SRAM SCRIPT GELADEN] Version ' + SCRIPT_VERSION, 'background:#E31836;color:#fff;padding:3px 8px;font-weight:bold;');
let state = { cat: 'all', type: 'all', q: '', open: null };
// 'texte' = Bausteine zum Einfuegen, 'info' = Leitfaden fuer Bearbeiter (nur lesen/kopieren)
let MODE = 'texte';

// ===== ANSICHT: Schriftgroesse und Layout =====
// Gilt nur fuer dieses Panel, nicht fuer das Portal. Wird einmal gewaehlt und
// bleibt danach Standard (localStorage, gilt fuer alle Tabs).
const ZOOM_STEPS = [0.8, 0.9, 1, 1.1, 1.25, 1.4, 1.6, 1.8];
const BREITE_SCHMAL = 440, BREITE_BREIT = 920;
const KEY_ZOOM = 'sramTexteZoom', KEY_LAYOUT = 'sramTexteLayout';
// "Auswahl merken": Kategorie- und Typ-Auswahl (NICHT das Suchfeld) bleibt nach dem
// Schliessen des Panels erhalten. Einmal eingeschaltet, bleibt es Standard (localStorage).
const KEY_MERKEN = 'sramTexteMerken', KEY_SELCAT = 'sramTexteSelCat', KEY_SELTYP = 'sramTexteSelTyp';
function merkenAn() { try { return localStorage.getItem(KEY_MERKEN) === '1'; } catch (e) { return false; } }
function speichereAuswahl() {
  if (!merkenAn() || MODE !== 'texte' || LANG !== 'de') return;
  try { localStorage.setItem(KEY_SELCAT, state.cat); localStorage.setItem(KEY_SELTYP, state.type); } catch (e) {}
}
function ladeAuswahl() {
  if (!merkenAn() || MODE !== 'texte' || LANG !== 'de') return;
  try {
    const c = localStorage.getItem(KEY_SELCAT) || 'all', ty = localStorage.getItem(KEY_SELTYP) || 'all';
    const D = getDATA();
    if (c !== 'all' && !D[c]) return;
    if (ty !== 'all') {
      const liste = c === 'all' ? Object.keys(D).flatMap(k => D[k]) : D[c];
      if (!liste.some(x => x.type === ty)) { state.cat = c; state.type = 'all'; return; }
    }
    state.cat = c; state.type = ty;
  } catch (e) {}
}
function leseAnsicht() {
  let z = 1, w = false;
  try {
    const zz = parseFloat(localStorage.getItem(KEY_ZOOM));
    if (zz >= 0.7 && zz <= 2) z = zz;
    w = localStorage.getItem(KEY_LAYOUT) === 'breit';
  } catch (e) {}
  return { zoom: z, wide: w };
}
let VIEW = leseAnsicht();
function speichereAnsicht() {
  try { localStorage.setItem(KEY_ZOOM, String(VIEW.zoom)); localStorage.setItem(KEY_LAYOUT, VIEW.wide ? 'breit' : 'schmal'); } catch (e) {}
}
function zoomSchritt(richtung) {
  let i = ZOOM_STEPS.findIndex(v => Math.abs(v - VIEW.zoom) < 0.001);
  if (i < 0) i = ZOOM_STEPS.reduce((b, v, k) => Math.abs(v - VIEW.zoom) < Math.abs(ZOOM_STEPS[b] - VIEW.zoom) ? k : b, 0);
  i = Math.max(0, Math.min(ZOOM_STEPS.length - 1, i + richtung));
  VIEW.zoom = ZOOM_STEPS[i];
  speichereAnsicht(); wendeAnsichtAn();
}
function wendeAnsichtAn() {
  if (!panel) return;
  const base = VIEW.wide ? BREITE_BREIT : BREITE_SCHMAL;
  panel.style.width = Math.max(300, Math.min(Math.round(base * VIEW.zoom), window.innerWidth - 6)) + 'px';
  panel.classList.toggle('sram-wide', VIEW.wide);
  const wrap = document.getElementById('sram-zoomwrap');
  if (wrap) wrap.style.zoom = String(VIEW.zoom);
  const zv = document.getElementById('sram-z-val'); if (zv) zv.textContent = Math.round(VIEW.zoom * 100) + '%';
  [['sram-lay-schmal', !VIEW.wide], ['sram-lay-breit', VIEW.wide]].forEach(([id, on]) => {
    const b = document.getElementById(id); if (!b) return;
    b.style.background = on ? '#E31836' : '#FFFFFF'; b.style.color = on ? '#FFFFFF' : '#454545';
    b.style.borderColor = on ? '#E31836' : '#D0D0D0'; b.style.fontWeight = on ? '700' : '400';
  });
}
let _resizeAngehaengt = false;
function baueAnsichtsleiste() {
  if (!panel || panel.querySelector('#sram-zoomwrap')) return;
  const header = panel.firstElementChild;
  const btn = 'padding:2px 8px;border-radius:3px;border:1px solid #D0D0D0;background:#FFFFFF;color:#454545;font-size:11px;cursor:pointer;font-family:Arial,Helvetica,sans-serif;line-height:1.3;';
  const tools = document.createElement('div');
  tools.id = 'sram-tools';
  tools.style.cssText = 'display:flex;align-items:center;gap:5px;padding:5px 14px;background:#F2F2F2;border-bottom:1px solid #E5E5E5;flex-shrink:0;font-size:10.5px;color:#666;font-family:Arial,Helvetica,sans-serif;';
  tools.innerHTML =
    '<span>Schrift</span>' +
    '<button id="sram-z-minus" title="Schrift kleiner" style="' + btn + 'font-size:10px;">A−</button>' +
    '<button id="sram-z-val" title="Zurück auf 100 %" style="' + btn + 'min-width:46px;">100%</button>' +
    '<button id="sram-z-plus" title="Schrift größer" style="' + btn + 'font-size:13px;font-weight:700;">A+</button>' +
    '<button id="sram-merk" style="' + btn + 'margin-left:6px;padding:2px 6px;">📌</button>' +
    '<span style="flex:1;"></span><span>Ansicht</span>' +
    '<button id="sram-lay-schmal" title="Schmales Panel" style="' + btn + '">Schmal</button>' +
    '<button id="sram-lay-breit" title="Breites Panel: Filter links, Texte rechts" style="' + btn + '">Breit</button>';
  header.after(tools);
  const wrap = document.createElement('div');
  wrap.id = 'sram-zoomwrap';
  wrap.style.cssText = 'width:100%;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;';
  while (panel.firstChild) wrap.appendChild(panel.firstChild);
  panel.appendChild(wrap);
  const cats = wrap.querySelector('#sram-cats'), types = wrap.querySelector('#sram-types'), res = wrap.querySelector('#sram-results');
  const main = document.createElement('div');
  main.id = 'sram-main'; main.style.cssText = 'flex:1;min-height:0;display:flex;flex-direction:column;';
  const side = document.createElement('div');
  side.id = 'sram-side'; side.style.cssText = 'display:contents;';
  res.parentNode.insertBefore(main, res);
  side.appendChild(cats); side.appendChild(types);
  main.appendChild(side); main.appendChild(res);
  const st = document.createElement('style');
  st.textContent =
    '#sram-panel.sram-wide #sram-main{flex-direction:row !important;}' +
    '#sram-panel.sram-wide #sram-side{display:flex !important;flex-direction:column;width:260px;flex-shrink:0;overflow-y:auto;border-right:1px solid #E5E5E5;background:#FFFFFF;}' +
    '#sram-panel.sram-wide #sram-cats,#sram-panel.sram-wide #sram-types{flex-direction:column !important;flex-wrap:nowrap !important;}' +
    '#sram-panel.sram-wide #sram-cats button,#sram-panel.sram-wide #sram-types button{text-align:left;white-space:normal !important;}' +
    '#sram-panel.sram-wide #sram-results{padding:14px 18px !important;}' +
    '#sram-panel.sram-wide .sram-pre{max-height:62vh !important;}';
  wrap.appendChild(st);
  const klick = (id, fn) => { const b = document.getElementById(id); if (b) b.addEventListener('click', fn); };
  klick('sram-z-minus', () => zoomSchritt(-1));
  klick('sram-z-plus', () => zoomSchritt(1));
  klick('sram-z-val', () => { VIEW.zoom = 1; speichereAnsicht(); wendeAnsichtAn(); });
  klick('sram-lay-schmal', () => { VIEW.wide = false; speichereAnsicht(); wendeAnsichtAn(); });
  klick('sram-lay-breit', () => { VIEW.wide = true; speichereAnsicht(); wendeAnsichtAn(); });
  const merkBtn = document.getElementById('sram-merk');
  const merkStil = () => {
    if (!merkBtn) return;
    const an = merkenAn();
    merkBtn.style.background = an ? '#E31836' : '#FFFFFF';
    merkBtn.style.borderColor = an ? '#E31836' : '#D0D0D0';
    merkBtn.style.filter = an ? 'grayscale(1) brightness(3)' : 'none';
    merkBtn.title = an ? 'Auswahl wird gemerkt (Kategorie und Typ bleiben nach dem Schließen). Klicken zum Ausschalten.'
                       : 'Auswahl merken: Kategorie und Typ bleiben nach dem Schließen erhalten (Suchfeld nicht).';
  };
  merkStil();
  klick('sram-merk', () => {
    try { localStorage.setItem(KEY_MERKEN, merkenAn() ? '0' : '1'); } catch (e) {}
    speichereAuswahl(); merkStil();
  });
  if (!_resizeAngehaengt) { _resizeAngehaengt = true; window.addEventListener('resize', wendeAnsichtAn); }
  wendeAnsichtAn();
}

// Textteile, die NUR fuer den Bearbeiter gedacht sind (in der Excel rot), stehen
// zwischen diesen Zeichen. Sie werden im Panel rot gezeigt, aber nie eingefuegt
// oder kopiert.
const INT_OPEN = '⟦', INT_CLOSE = '⟧';
function stripInternal(txt) {
  return String(txt || '')
    .replace(/⟦[\s\S]*?⟧/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\s+$/, '');
}
function hasInternal(txt) { return String(txt || '').indexOf(INT_OPEN) !== -1; }

// Farben nach Typ (hell) und nach Baugruppe (kraeftig)
const TYPE_STYLE = {
  "KVA und Rücksendung": { bg: '#E6F1FB', fg: '#1F5F99', bar: '#7AB0E0' },
  "Garantie-/ Kulanzbearbeitung": { bg: '#E7F5EA', fg: '#25703A', bar: '#77C488' },
  "Service": { bg: '#EFE7F8', fg: '#5E3A8C', bar: '#B197D6' },
  "Kein Mängel feststellbar": { bg: '#E1F5F5', fg: '#147676', bar: '#8CCECE' },
  "Unbearbeitet zurück": { bg: '#FBE7E7', fg: '#A02323', bar: '#EE9494' },
  "Allgemeine Hinweise": { bg: '#F9E3E8', fg: '#840E2C', bar: '#D8889C' },
  "Wheels": { bg: '#FCE8F2', fg: '#A83E75', bar: '#F0A8CE' },
  "Hinweise": { bg: '#E6F9E6', fg: '#2D982D', bar: '#9EE59E' }
};
const TYPE_ORDER = ["KVA und Rücksendung", "Garantie-/ Kulanzbearbeitung", "Service", "Kein Mängel feststellbar", "Unbearbeitet zurück", "Auftragsbearbeitung", "Allgemeine Hinweise", "Drivetrain", "Wheels", "RA- Symptomtexte", "RA Hinweistexte", "Vorabaustausch", "Allgemeine Texte,Infoschreiben etc.", "KVA Voraussetzung, Vorgehen und deren Rücksendung", "E-Mail Vorlagen", "Informationen zur Nutzung", "Hinweise"];
const CAT_COLORS = {
  "Federgabel": '#D32F2F',
  "Dämpfer": '#2E9E4F',
  "Reverb Sattelstütze": '#8E5BC4',
  "Antrieb": '#1E73D2',
  "Bremsen": '#F28C28',
  "Eagle Powertrain": '#7B5233',
  "Laufräder": '#E0529C',
  "SRAM IGH": '#607080',
  "RA Bearbeitung": '#F7B267',
  "Allgemein": '#F7B267',
  "Portal & E-Mail": '#F7B267'
};
function deKey(name, map) {
  if (name in map) return name;
  const rev = EN_OVERRIDES.cats && Object.keys(EN_OVERRIDES.cats).find(k => EN_OVERRIDES.cats[k] === name && (k in map));
  if (rev) return rev;
  const rt = EN_OVERRIDES.types && Object.keys(EN_OVERRIDES.types).find(k => EN_OVERRIDES.types[k] === name && (k in map));
  return rt || null;
}
function typeStyle(name) { const k = deKey(name, TYPE_STYLE); return k ? TYPE_STYLE[k] : null; }
function catColor(name) { const k = deKey(name, CAT_COLORS); return k ? CAT_COLORS[k] : null; }
function typeRank(name) {
  const k = deKey(name, Object.fromEntries(TYPE_ORDER.map(x => [x, 1])));
  return k ? TYPE_ORDER.indexOf(k) : 100;
}

// ════════════════════════════════════════════════════════════════════
//  SPRACHUMSCHALTUNG  DE / EN
// ────────────────────────────────────────────────────────────────────
//  Die deutschen Texte oben (DATA_DE) bleiben unveraendert die Quelle.
//  Die englische Fassung wird daraus zusammengesetzt: fuer jeden
//  Baustein wird per id in EN_OVERRIDES nach einer Uebersetzung
//  gesucht. Fehlt sie, erscheint der deutsche Text mit der Markierung
//  [DE]. Dadurch fehlt nie ein Baustein und man erkennt im Panel
//  sofort, was noch uebersetzt werden muss.
// ════════════════════════════════════════════════════════════════════
const EN_OVERRIDES = {"cats": {"Federgabel": "Fork", "Dämpfer": "Rear Shock", "Reverb Sattelstütze": "Reverb Seatpost", "Antrieb": "Drivetrain", "Bremsen": "Brakes", "Eagle Powertrain": "Eagle Powertrain", "Laufräder": "Wheels", "SRAM IGH": "SRAM IGH", "RA Bearbeitung": "RA Processing", "Allgemein": "General", "Portal & E-Mail": "Portal & Email"}, "types": {"KVA und Rücksendung": "Quote and Return", "Garantie-/ Kulanzbearbeitung": "Warranty / Goodwill Processing", "Service": "Service", "Kein Mängel feststellbar": "No Fault Found", "Unbearbeitet zurück": "Returned Unprocessed", "Auftragsbearbeitung": "Order Processing", "Allgemeine Hinweise": "General Notes", "Drivetrain": "Drivetrain", "Wheels": "Wheels", "RA- Symptomtexte": "RA Symptom Texts", "RA Hinweistexte": "RA Notes", "Vorabaustausch": "Advance Replacement", "Allgemeine Texte,Infoschreiben etc.": "General Texts, Info Letters etc.", "KVA Voraussetzung, Vorgehen und deren Rücksendung": "Quote Requirements, Process and Return", "E-Mail Vorlagen": "Email Templates", "Informationen zur Nutzung": "Usage Information", "Hinweise": "Hinweise"}, "ui": {"all": "All", "allTypes": "All Types", "search": "Search…"}, "entries": {"Federgabel_R2": {"heading": "Full Service", "body": "Chargeable fork service carried out.\nFork disassembled, cleaned and checked for damage.\nAll seals, foam rings, oils and lubricants renewed.\n(fitted spare part replaced under goodwill/warranty. / fitted spare part replaced at a charge)\nAll fork functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R3": {"heading": "RS RS1/SID XX chargeable service", "body": "Chargeable fork service carried out.\nFork disassembled, cleaned and checked for damage.\nAll seals, foam rings, oils and lubricants renewed.\nXLOC lever and hose checked and bled.\nAll fork functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R4": {"heading": "Full Service Brain", "body": "Chargeable service of the air spring assembly and the lower leg carried out.\nPlease note that the Brain unit can only be serviced by Specialized.\nWe cannot guarantee perfect damper function, and therefore recommend having the component serviced by Specialized.\nFork disassembled, cleaned and checked for damage.\nAir can seals, dust seals, foam rings and lubricants renewed.\nSlight signs of use present. No effect on function."}, "Federgabel_R5": {"heading": "No faults found", "body": "Fork inspected.\nNo faults can be found.\nAll functions comply with our specifications."}, "Federgabel_R6": {"heading": "Remote lever", "body": "The fork you returned has been inspected.\nNo faults can be found.\nIt must be ensured that a compatible remote lever is fitted.\nThe cable must also not be pre-tensioned during installation."}, "Federgabel_R7": {"heading": "Oil noise", "body": "The fork you returned has been inspected.\nNo faults can be found.\nAll functions comply with our specifications.\nNoise from the damping elements is normal due to the oil flow and varies depending on version and setting."}, "Federgabel_R8": {"heading": "Lockout function", "body": "The fork you returned has been inspected.\nAll functions comply with our specifications.\nNo defect can be found.\nOur lockout systems deliberately do not lock the fork 100%.\nInstead, the fork is restricted from compressing under slow impacts or weight shifts such as those that occur when pedalling out of the saddle.\nFast, hard impacts such as those caused by potholes or roots/rocks are damped.\nOur MTB forks are designed for off-road riding."}, "Federgabel_R9": {"heading": "Select Charger RC damper", "body": "The fork you returned has been inspected.\nAll functions comply with our specifications.\nNo defect can be found.\nThe Select/Select+ models with Charger RC use a damper that has a low-speed compression adjustment; this is used to tune the character of the fork and does not constitute a lockout."}, "Federgabel_R10": {"heading": "DEBON AIR - insufficient travel", "body": "Due to the enlarged air chamber of the Debon Air system, the breakaway force of the fork is reduced to such an extent that the weight of the bicycle alone is sufficient to compress it.\nThis varies depending on air pressure.\nOnly in this way can the sensitive response be ensured."}, "Federgabel_R11": {"heading": "Bushing play", "body": "Bushings checked for excessive play.\nNo defect can be found; bushing play is within the intended tolerance.\nProper bushing play is essential to ensure the fork functions correctly while riding.\nLower tubes freshly lubricated and all fork functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R12": {"heading": "Ridden with a loose quick release", "body": "The damage to the fork complained about results from riding with a loose quick release.\nClear marks were found on both dropouts.\nA material defect can be ruled out.\nUnfortunately, no warranty or goodwill replacement is possible in this case."}, "Federgabel_R13": {"heading": "Corrosion on the upper tube", "body": "Fork inspected.\nThe damage complained about is due to a lack of care; it is not a product defect.\nPlease note that the maintenance instructions recommend cleaning the upper tubes after every ride.\nReplacement or repair under warranty or goodwill is not possible.\nFork returned unprocessed."}, "Federgabel_R14": {"heading": "Damaged surface RS RS1", "body": "While processing the RS-1 fork you sent in, we found damage to the left fork leg.\nThe carbon structure has already been damaged so badly by the rubbing brake hose that we advise against any further use of the fork.\nSuch severe weakening of the structure can result in the fork breaking, and therefore in a crash with possibly serious injuries.\nIn our user manual we point out that the protective sticker must always be fitted."}, "Federgabel_R15": {"heading": "Specialized fender mount defective", "body": "The above fork is being returned unprocessed.\nIt is a specific Specialized fork which has an assembly fault at the mount for the fender bolts.\nEnclosed is the Specialized tech bulletin with further information.\nTo have the fork processed/replaced, please contact your Specialized contact."}, "Federgabel_R16": {"heading": "Crash damage/write-off", "body": "The fork must be replaced completely, as the damage constitutes a total loss.\nAn inspection by the manufacturer (RockShox) is not possible in this case.\nAs a result of the crash there may be hairline cracks in the material or other non-obvious damage, which can lead to falls, injuries or worse.\nShould the product nevertheless continue to be used against our recommendation, the\nmanufacturer is to be excluded from any liability and/or warranty."}, "Federgabel_R17": {"heading": "Brain product returned unprocessed", "body": "All Brain products can only be handled directly by Specialized service.\nProduct returned unprocessed."}, "Federgabel_R18": {"heading": "RECALL", "body": "FS ZEB\nFork processed as part of the recall.\nThe fork has been approved for use.\n\nWe wish you safe riding and happy trails!"}, "Federgabel_R19": {"heading": "No longer supported", "body": "As spare parts for this fork are no longer manufactured, STS can unfortunately no longer offer any service or repair.\nAn enquiry with our distributors may still be successful."}, "Federgabel_R20": {"heading": "General warranty/goodwill repair", "body": "Fork repaired under warranty / goodwill.\nComponent X replaced.\nDust seals and foam rings renewed.\nFork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R21": {"heading": "Dust seals", "body": "Dust seals and foam rings replaced under goodwill. Fork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function. \n(Crown race/axle returned enclosed. Please send in without accessories)"}, "Federgabel_R22": {"heading": "Air spring assembly", "body": "Air spring assembly replaced under warranty/goodwill.\nDust seals and foam rings renewed.\nFork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R23": {"heading": "Air can seals", "body": "All seals of the air spring assembly replaced under warranty/goodwill.\nDust seals and foam rings renewed.\nFork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R24": {"heading": "Damper assembly", "body": "Damper assembly replaced under warranty/goodwill.\nFork freshly lubricated and all functions checked. Slight signs of use present. No effect on function."}, "Federgabel_R25": {"heading": "Damper assembly RaceDay2 upgrade", "body": "Damper assembly replaced under warranty/goodwill.\nUpgraded to RaceDay2 Charger.\nFork freshly lubricated and all functions checked. Slight signs of use present. No effect on function."}, "Federgabel_R26": {"heading": "Damper assembly Charger 3.1 upgrade", "body": "Damper assembly replaced under warranty/goodwill.\nUpgraded to Charger 3.1.\nFork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R27": {"heading": "CSU replacement", "body": "CSU (crown/steerer/upper tube unit) replaced under warranty.\nFork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function.\n(Fork crown race enclosed. Please send in without accessories.)"}, "Federgabel_R28": {"heading": "Knock Block CSU replacment  and return", "body": "CSU (crown/steerer/upper tube unit) replaced under warranty.\nFork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function.\nThe old CSU is enclosed with the package because of the fitted Knock Block, which we cannot remove without destroying it. We have modified the CSU so that it can no longer be fitted."}, "Federgabel_R29": {"heading": "Lower leg", "body": "Lower leg replaced under warranty.\nDust seals and foam rings renewed.\nFork freshly lubricated and all functions checked.\nSlight signs of use present. No effect on function."}, "Federgabel_R30": {"heading": "Do not use carbon paste", "body": "NOTE: The customer should be strongly advised not to use carbon assembly paste on the product sent in. The particles contained in the paste cause material abrasion and noise. Assembly paste should only be used on components that are mounted by friction (clamping). Moving parts (bearings, axles, headsets, all kinds of threads...) must not be greased with it!"}, "Federgabel_R31": {"heading": "Brake mount", "body": "The thread of the brake mount on the lower leg is damaged. This is not a product defect but the result of external force.\nAccording to the instructions, the bolt threads must engage at least 9 to 13 mm in the thread of the fork or frame at a torque of 9.5 Nm when a brake caliper is fitted with or without adapters or spacers. If bolts are ridden whose threads do not engage sufficiently, the brakes can come loose from the bicycle. In addition, the loose fit of the bolt damages the thread. Excessive torque also damages the fork. Excessive torque plus shear force from the direction of rotation can cause the brake caliper mount to break away."}, "Federgabel_R32": {"heading": "Air equalisation", "body": "Important: after refilling / setup, the fork should be cycled through its travel several times past the dimple to equalise the air."}, "Federgabel_R33": {"heading": "Delivery delay", "body": "Dear partner,\nexpected availability is currently in calendar week xx.\nWe are of course doing our best to speed this up."}, "Federgabel_R34": {"heading": "Delivery delay CQF order", "body": "Dear partner,\nwe have to order the product from Taiwan, which means processing this order takes longer than usual. We are of course doing our best to speed this up, but expect a delivery time of 4-6 weeks.\nThank you for your understanding and patience."}, "Federgabel_R35": {"heading": "Scratches on the CSU", "body": "Scratches on the upper tube unit may shorten the fork's service intervals."}, "Federgabel_R36": {"heading": "Accessories", "body": "The accessories (axle, crown race) are included with the return shipment - PLEASE SEND PRODUCTS IN WITHOUT ACCESSORIES AS A RULE"}, "Federgabel_R37": {"heading": "Service intervals and Qualified personnel", "body": "To avoid damage, please urgently refer your customer to our recommended service intervals. In addition please note that in case of doubt all repair and maintenance work should only be carried out by trained, qualified personnel."}, "Federgabel_R38": {"heading": "Quote - general", "body": "Dear partner,\nthe service costs for the above fork amount to €140 net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Federgabel_R39": {"heading": "No warranty possible: quote", "body": "Dear partner,\nwe cannot offer a free repair for the above fork.\nDue to its age, wear and contamination, a service is required here.\nThe repair/service costs amount to €140/110 net plus €6.50 shipping costs.\nTo avoid damage, please refer your customer to our recommended service intervals.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Federgabel_R40": {"heading": "BRAIN forks", "body": "Dear partner,\nfor this fork we can offer a service of the air spring assembly and the lower leg for €90 net + €6.50 shipping costs.\nFor an inspection or a service including the Brain component, please contact Specialized service."}, "Federgabel_R41": {"heading": "Quote enquiries for service orders", "body": "Hello,\nyou will find a list of service prices at the top right under \"User Guide\".\nIf parts not included need to be replaced, we will send you a separate quote via our Service Portal."}, "Federgabel_R42": {"heading": "Quote service - third-party lubricants", "body": "This product has been serviced with third-party oils and greases.These affect the ride characteristics and damping properties of the product.\nAs we do not provide any warranty for our product if third-party lubricants have been used, we have to charge for a service in this case.\nThe repair/service costs amount to €140/110 net plus €6.50 shipping costs."}, "Federgabel_R43": {"heading": "Reminder 24h deadline", "body": "Dear partner,\nplease note that without a response to our enquiry within 24 hours we are unfortunately obliged to return the product unprocessed.\nIf you have any questions, we are happy to help on D-AT-CH +49 9721 / 2923238."}, "Federgabel_R44": {"heading": "Return at customer's request", "body": "Product returned unprocessed after quote, at the customer's request."}, "Federgabel_R45": {"heading": "Return - no response to quote or enquiry", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, we are returning the product unprocessed."}, "Federgabel_R46": {"heading": "Return of disassembled components - safety risk", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, you will receive the fork back unprocessed.\nThe components are disassembled because the fault has created a safety risk. (specify risk)\nThe product is not rideable. We advise against using it."}, "Federgabel_R47": {"heading": "Return of disassembled components - same fault", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, you will receive the fork back unprocessed.\nThe components are disassembled because the fault does not allow proper use. (describe fault)"}, "Dmpfer_R48": {"heading": "Shock service", "body": "Chargeable complete shock service carried out.\nShock disassembled, cleaned and checked for damage.\nSeals, glide rings and damping oil were replaced.\nShock freshly filled, air can re-greased and function tested.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R49": {"heading": "Shock service incl. new body", "body": "Chargeable complete shock service carried out.\nShock disassembled, cleaned and checked for damage.\nSeals, glide rings and damping oil were replaced.\nShock body replaced at extra cost.\nShock freshly filled, air can re-greased and function tested.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R50": {"heading": "Air can service", "body": "Chargeable air can service carried out.\nShock disassembled, cleaned and checked for damage.\nAir can seals, glide rings and lubricants renewed.\nShock function tested.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R51": {"heading": "Coil shock service", "body": "Chargeable complete shock service carried out.\nShock disassembled, cleaned and checked for damage.\nSeals, glide rings and damping oil renewed.\nNitrogen chamber refilled.\nShock function tested.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R52": {"heading": "Chargeable replacement under goodwill", "body": "Due to irreparable damage, the shock has been completely replaced on a one-off basis at the service price.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!\nHeavy abrasion on the inner shaft. This suggests that the shock was fitted under strain in the frame or that there is a defect in the rear suspension. Please check this carefully before fitting the new shock."}, "Dmpfer_R53": {"heading": "Shock returned irreparable", "body": "Due to the scoring and scratches on the shock body/shock shaft/component X, the shock can no longer be repaired by STS.\nPlease check parts for external damage before sending them in.\nShock returned unprocessed.\nAlternatively, please contact your distributor regarding repair or availability of the required parts, or replacement of the complete product."}, "Dmpfer_R54": {"heading": "Monarch inner shaft returned irreparable", "body": "Heavy abrasion on the inner shaft suggests that the shock was fitted under strain in the frame or that there is a defect in the rear suspension. Please check this carefully. Processing by the DSD is unfortunately no longer possible."}, "Dmpfer_R55": {"heading": "CRASH DAMAGE", "body": "We strongly advise against any further use of the product.\nAs a result of the crash there may be hairline cracks in the material and/or other non-obvious damage, which can lead to falls, injuries or worse.\nShould the product nevertheless continue to be used against our recommendation, the manufacturer is to be excluded from any liability and/or warranty."}, "Dmpfer_R56": {"heading": "Economic/irreparable total loss", "body": "Due to irreparable damage (to component X) and the corresponding lack of spare part availability, we can unfortunately no longer offer a repair.\nProduct returned unprocessed.\nTo avoid damage, please urgently refer your customer to our recommended service intervals."}, "Dmpfer_R57": {"heading": "No longer supported", "body": "As spare parts for this shock are no longer manufactured, STS can unfortunately no longer offer any service or repair.\nAn enquiry with our distributors may still be successful."}, "Dmpfer_R58": {"heading": "General warranty/goodwill repair", "body": "Shock repaired under warranty / goodwill.\nIFP and main piston seal replaced.\nShock freshly filled, air can re-greased and function tested.\nSlight signs of use present. No effect on function."}, "Dmpfer_R59": {"heading": "Air can service", "body": "All air can seals and the seals on the seal head replaced under goodwill.\nAir can freshly greased and all functions checked.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R60": {"heading": "Lockout repaired", "body": "Shock completely disassembled under warranty.\nLockout repaired.\nShock freshly filled, air can re-greased and function tested.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R61": {"heading": "Replacement under goodwill", "body": "Shock completely replaced under goodwill."}, "Dmpfer_R62": {"heading": "Heavy abrasion on the inner shaft", "body": "Heavy abrasion on the inner shaft suggests that the shock was fitted under strain in the frame or that there is a defect in the rear suspension.\nPlease check this carefully when fitting the new shock.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R63": {"heading": "Upper eyelet", "body": "Shock repaired under warranty / at the goodwill price.\nShock disassembled, cleaned and checked for damage.\nComplete upper eyelet replaced.\n(Air can seals and glide rings renewed)\nShock freshly lubricated and function tested.\nSlight signs of use present. No effect on function.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R64": {"heading": "Accessories", "body": "Hardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "Dmpfer_R65": {"heading": "Relieve load on shock threads", "body": "Important: to avoid damage, the load on the shock must be relieved during installation and removal."}, "Dmpfer_R66": {"heading": "Lockout function", "body": "The shock you returned has been inspected.\nAll functions comply with our specifications.\nNo defect can be found.\nOur lockout systems deliberately do not lock the shock 100%.\nInstead, the shock is restricted from compressing under slow impacts or weight shifts such as those that occur when pedalling out of the saddle.\nFast, hard impacts such as those caused by potholes or roots/rocks are damped."}, "Dmpfer_R67": {"heading": "Our shocks are designed for off-road riding.\n\nAir equalisation", "body": "Important: after refilling / setup, the shock should be cycled through its travel several times past the dimple to equalise the air."}, "Dmpfer_R68": {"heading": "Scratches on the shaft", "body": "ATTENTION: marks on the shock indicate it was fitted under strain in the frame; please check this carefully during installation."}, "Dmpfer_R69": {"heading": "Pump", "body": "Important: to avoid damage, the pump must be unscrewed from the shock before compressing it."}, "Dmpfer_R70": {"heading": "Delivery delay", "body": "Dear partner,\nexpected availability is currently in calendar week xx.\nWe are of course doing our best to speed this up."}, "Dmpfer_R71": {"heading": "Delivery delay CQF order", "body": "Dear partner,\nwe have to order the product from Taiwan, which means processing this order takes longer than usual. We are of course doing our best to speed this up, but expect a delivery time of 4-6 weeks.\nThank you for your understanding and patience."}, "Dmpfer_R72": {"heading": "Service intervals and Qualified personnel", "body": "To avoid damage, please urgently refer your customer to our recommended service intervals.In addition please note that in case of doubt all repair and maintenance work should only be carried out by trained, qualified personnel."}, "Dmpfer_R73": {"heading": "Cleaning", "body": "The shock should be cleaned with water and mild soap. It should not be cleaned with a pressure washer.\nTo maintain the high performance, safety and long service life of the rear shock, the tightening torques of the mounting parts should be checked regularly.\nYou will find the service intervals and procedures for the shock in the rear shock service manual at www.sram.com/service."}, "Dmpfer_R74": {"heading": "Quote - general", "body": "Dear partner,\nthe service costs for the above shock amount to €110/140 net plus €6.50 shipping costs.To ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Dmpfer_R75": {"heading": "No warranty possible: quote", "body": "Dear partner,\nwe cannot offer a free repair for the above shock.\nDue to its age, wear and contamination, a service is required here.\nThe repair/service costs amount to €110/140 net plus €6.50 shipping costs.\nTo avoid damage, please refer your customer to our recommended service intervals.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Dmpfer_R76": {"heading": "Service RockShox incl. body", "body": "Dear partner,\nin addition to the service, the above shock requires a new body (sliding surface), as this is damaged.\nThe repair/service costs for the shock including a new body amount to €138/168 net, plus €6.50 shipping costs.\nTo avoid damage, please refer your customer to our recommended service intervals.\nTo ensure fast processing, we kindly ask for a response within 3 working days."}, "Dmpfer_R77": {"heading": "Third-party hardware", "body": "Third-party hardware has been fitted. We cannot remove this without possibly damaging it.\nPlease give us your consent to remove it anyway, and refrain from sending in hardware in future.If you do not agree to this, we will have to return the shock unprocessed."}, "Dmpfer_R78": {"heading": "No warranty possible: quote, valve port broken off", "body": "Dear partner,\nwe cannot offer a free repair for the above shock.\nThis is not a product defect but a defect caused by external force.\nThe repair/service costs for the shock including a new eyelet amount to € net plus €6.50 shipping.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nNote: to avoid damage, the pump must be unscrewed from the shock before compressing it."}, "Dmpfer_R79": {"heading": "No warranty possible, goodwill offer for near-new products", "body": "Dear partner,\nwe cannot offer a free repair for this shock. The shock body has been damaged by external force and must be replaced at a charge.\n(see photos attached)\nThe regular repair costs for the above product amount to € net plus €6.50 shipping.\nGiven the low age of the shock, we can offer a repair under exceptional goodwill at a price of € net plus €6.50 shipping. This includes a service and a new body.\nWe kindly ask for a response within the next 3 working days so that our mutual customer is mobile again as quickly as possible.\nThank you & kind regards"}, "Dmpfer_R80": {"heading": "Quote enquiries for service orders", "body": "Hello,\nyou will find a list of service prices at the top right under \"User Guide\".\nIf parts not included need to be replaced, we will send you a separate quote via our Service Portal."}, "Dmpfer_R81": {"heading": "Quote service - third-party lubricants", "body": "This product has been serviced with third-party oils and greases.\nThese affect the ride characteristics and damping properties of the product.\nAs we do not provide any warranty for our product if third-party lubricants have been used, we have to charge for a service in this case.\nThe repair/service costs amount to €100/130 net plus €6.50 shipping costs."}, "Dmpfer_R82": {"heading": "Reminder 24h deadline", "body": "Dear partner,\nplease note that without a response to our enquiry within 24 hours we are unfortunately obliged to return the product unprocessed.\nIf you have any questions, we are happy to help on D-AT-CH +49 9721 / 2923238."}, "Dmpfer_R83": {"heading": "Return at customer's request", "body": "Product returned unprocessed after quote, at the customer's request."}, "Dmpfer_R84": {"heading": "Return - no response to quote or enquiry", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, we are returning the product unprocessed."}, "Dmpfer_R85": {"heading": "Return of disassembled components - safety risk", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, you will receive the shock back unprocessed.\nThe components are disassembled because the fault has created a safety risk. (specify risk)\nThe product is not rideable. We advise against using it."}, "Dmpfer_R86": {"heading": "Return of disassembled components - same fault", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, you will receive the shock back unprocessed.\nThe components are disassembled because the fault does not allow proper use. (describe fault)"}, "Dmpfer_R87": {"heading": "No faults", "body": "Shock inspected under goodwill;\nno faults can be found.\nAll functions comply with our specifications.\nShock freshly lubricated and function tested again."}, "Dmpfer_R88": {"heading": "Oil noise", "body": "The shock you returned has been inspected.\nNo faults can be found.\nAll functions comply with our specifications.\nNoise from the damping elements is normal due to the oil flow and varies depending on version and setting."}, "Dmpfer_R89": {"heading": "Oil film", "body": "Please note that a certain oil film on the body (sliding surface) is normal and is part of the air can lubrication. According to the maintenance schedule, the shock should be cleaned after every ride.\nHardware is enclosed with the return shipment - PLEASE ALWAYS SEND SHOCKS IN WITHOUT MOUNTING HARDWARE!"}, "ReverbSattelsttze_R90": {"heading": "Full Service", "body": "Chargeable service carried out.\nSeatpost disassembled, cleaned and checked for damage.\nSeals, bushings, oil and lubricants renewed.\nPost functions checked.\n(Remote/hose/saddle clamp returned enclosed. The hose must be bled)Slight signs of use present. No effect on function."}, "ReverbSattelsttze_R91": {"heading": "Full Service Reverb AXS B", "body": "Chargeable service carried out.\nSeatpost disassembled, cleaned and checked for damage.\nSeals, bushings and lubricants renewed.\nPost functions checked.\n(Remote/saddle clamp returned enclosed.)\nSlight signs of use present. No effect on function.\nPlease note that the air pressure still has to be adjusted to the rider:\nSeatpost diameter: air pressure: minimum - maximum\n30.9 mm: 27.58 bar - 41.37 bar\n31.6 mm: 27.58 bar - 41.37 bar\n34.9 mm: 15.51 bar - 29.3 bar"}, "ReverbSattelsttze_R92": {"heading": "Full Service XPLR", "body": "Chargeable service carried out.\nSeatpost disassembled, cleaned and checked for damage.\nSeals, bushings, oil and lubricants renewed. Guide pins replaced.\nPost functions and tolerances checked. Play is within tolerance.\n(Remote/saddle clamp returned enclosed.)\nSlight signs of use present. No effect on function."}, "ReverbSattelsttze_R93": {"heading": "50h service + IFP REVERB", "body": "Chargeable 50-hour service carried out.\nSeatpost disassembled, cleaned and checked for damage.\nIFP renewed under goodwill.\nBushings and guide pins freshly lubricated.\nPost functions checked.\n(Remote/hose/saddle clamp returned enclosed.)\nSlight signs of use present. No effect on function."}, "ReverbSattelsttze_R94": {"heading": "Chargeable replacement under goodwill", "body": "Due to irreparable damage, the seatpost has been completely replaced on a one-off basis at the service price.\nAccessories enclosed with the return shipment - PLEASE ALWAYS SEND THE POST IN WITHOUT ACCESSORIES!"}, "ReverbSattelsttze_R95": {"heading": "Returned irreparable", "body": "Due to its overall condition, the seatpost can unfortunately no longer be processed.\nBecause of the heavy abrasion/scratches, this is an irreparable total loss.\nReplacement under warranty or a goodwill offer is unfortunately not possible here.\nTo avoid damage, please urgently refer your customer to our recommended service intervals."}, "ReverbSattelsttze_R96": {"heading": "Returned irreparable - bent", "body": "Seatpost returned unprocessed.\nThe Reverb shows overload damage caused by external force, which led to deformation of the post.\nProcessing under warranty or a goodwill offer is excluded for the reasons stated above."}, "ReverbSattelsttze_R97": {"heading": "Return of standard seatpost", "body": "Due to a lack of spare parts/service kits, the seatpost can no longer be processed. We can no longer offer a service for standard seatposts.\nWe are therefore returning the product unprocessed."}, "ReverbSattelsttze_R98": {"heading": "Quote - general", "body": "Dear partner,\nthe service costs for the above seatpost amount to €130 net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "ReverbSattelsttze_R99": {"heading": "No warranty possible: quote", "body": "Dear partner,\nwe cannot offer a free repair for the above seatpost.\nDue to its age, wear and contamination, a service is required here.\nThe repair/service costs amount to €130 net plus €6.50 shipping costs.\nTo avoid damage, please refer your customer to our recommended service intervals.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "ReverbSattelsttze_R100": {"heading": "Reminder 24h deadline", "body": "Dear partner,\nplease note that without a response to our enquiry within 24 hours we are unfortunately obliged to return the product unprocessed.\nIf you have any questions, we are happy to help on D-AT-CH +49 9721 / 2923238."}, "ReverbSattelsttze_R101": {"heading": "Return at customer's request", "body": "Product returned unprocessed after quote, at the customer's request."}, "ReverbSattelsttze_R102": {"heading": "Return - no response to quote or enquiry", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, we are returning the product unprocessed."}, "ReverbSattelsttze_R103": {"heading": "Return of disassembled components - safety risk", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, you will receive the post back unprocessed.\nThe components are disassembled because the fault has created a safety risk. (specify risk)\nThe product is not rideable. We advise against using it."}, "ReverbSattelsttze_R104": {"heading": "Return of disassembled components - same fault", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, you will receive the post back unprocessed.\nThe components are disassembled because the fault does not allow proper use. (describe fault)"}, "ReverbSattelsttze_R105": {"heading": "No faults", "body": "Post inspected;\nno faults can be found.\nAll functions comply with our specifications.\nPlease note that the specified torque for the seatpost clamp can vary depending on the clamp manufacturer. RockShox specifies a maximum torque of 6.7 Nm to ensure the post functions correctly."}, "ReverbSattelsttze_R106": {"heading": "No faults, correct bleeding", "body": "Post inspected;\nno faults can be found.\nAll functions comply with our specifications.\nBoth the hose and the remote lever should be bled correctly according to the instructions.\nThe hose must not be kinked inside the frame.\nPlease note that the specified torque for the seatpost clamp can vary depending on the clamp manufacturer. RockShox specifies a maximum torque of 6.7 Nm to ensure the post functions correctly."}, "ReverbSattelsttze_R107": {"heading": "IFP Reverb AXS/A/B", "body": "IFP and oil renewed under warranty.\nBushings and guide pins freshly lubricated.\nPost functions checked.\n(Remote/hose/saddle clamp returned enclosed.)\nSlight signs of use present. No effect on function."}, "ReverbSattelsttze_R108": {"heading": "IFP Reverb C1", "body": "IFP, oil and the main seal of the poppet valve renewed under warranty.\nBushings and guide pins freshly lubricated.\nPost functions checked.\n(Remote/hose/saddle clamp returned enclosed. The hose must be bled)\nSlight signs of use present. No effect on function."}, "ReverbSattelsttze_R109": {"heading": "Reverb C1 replaced with B1", "body": "Post replaced with a Reverb AXS B1 under warranty.\nA remote lever / trigger is also enclosed under goodwill."}, "ReverbSattelsttze_R110": {"heading": "Reverb XPLR play", "body": "Seatpost repaired under warranty.\nGuide pins replaced.\nBushings and guide pins freshly lubricated.\nPost functions checked.\nSlight signs of use present. No effect on function."}, "ReverbSattelsttze_R111": {"heading": "Hose incl. lever bled", "body": "To ensure optimum function, it is essential to follow the correct bleeding procedure for the hose and remote as described in the instructions.\nHose incl. lever was bled under goodwill, post functions checked.\n(Remote/hose/saddle clamp returned.)\nSlight signs of use present. No effect on function."}, "ReverbSattelsttze_R112": {"heading": "Reverb AXS B bushing", "body": "Seatpost repaired under warranty.\nBushing replaced.\nSeatpost freshly lubricated.\nSeatpost functions checked.\nSlight signs of wear present. No impact on function."}, "ReverbSattelsttze_R113": {"heading": "Reverb B1 electronics module replaced", "body": "Post repaired free of charge under warranty.\nElectronics module replaced. Post function tested.\nSlight signs of use present. No effect on function.\nTo avoid damage, please note that in case of doubt all repair and maintenance work should only be carried out by trained, qualified personnel."}, "ReverbSattelsttze_R114": {"heading": "\"Play\" in Reverb B1 saddle clamp", "body": "Please note that the saddle rail clamps must be tightened to 6 Nm according to the instructions. Anything below this torque means the clamps do not centre correctly and axial play is present. If the play persists despite the specified torque, you can send the post in under the order number stated."}, "ReverbSattelsttze_R115": {"heading": "Reverb AXS B1 \"spongy\" behaviour", "body": "The Reverb AXS B1 seatpost compresses by a few millimetres, which is not a defect; please see our RockShox FAQ: search for https://support.rockshox.com/hc/en-us/articles/34733824431515-How-does-Reverb-AXS-ActiveRide-improve-my-riding-experience\nIn addition, when extended, the post can also \"sink\" within a certain tolerance range, which varies according to the air pressure used in the post. Because the post is not rigid but pressure-based, this is unavoidable."}, "ReverbSattelsttze_R116": {"heading": "Using the vent valve", "body": "Please note that operating the vent valve is only a temporary solution and should be used a maximum of 1-3 times before a service is carried out.This function does not replace the full service.\nThe vent valve lets air that has unintentionally migrated past the separating piston escape from the system again. If this happens frequently, the seal is worn or defective and no longer reliably separates air and oil.\nPlease observe our recommended service intervals of 50h and 600h for the C1 and AXS posts."}, "ReverbSattelsttze_R117": {"heading": "Sinking despite bleeding", "body": "Please note that bleeding the Reverb hose has no connection whatsoever with the post sinking. The oil circuits of the hose and the seatpost are separate from each other and do not come into contact. Air in the Reverb hose can cause the post to extend very slowly or not at all. Sinking of the Reverb post is caused by worn or defective seals inside the post itself."}, "ReverbSattelsttze_R118": {"heading": "Shortened Reverb hose C1", "body": "Note: it is not necessary to shorten the Reverb hose, as the pin at the end of the hose can be unscrewed with a Torx 10 key."}, "ReverbSattelsttze_R119": {"heading": "Correct bleeding", "body": "To ensure optimum function, it is essential to follow the correct bleeding procedure for the hose and remote as described in the instructions."}, "ReverbSattelsttze_R120": {"heading": "Slight damage", "body": "Slight damage to the sliding surface.\nThe damage may lead to shortened service intervals."}, "ReverbSattelsttze_R121": {"heading": "Seatpost clamp", "body": "Please note that the specified torque for the seatpost clamp can vary depending on the clamp manufacturer. RockShox specifies a maximum torque of 6.7 Nm to ensure the post functions correctly."}, "ReverbSattelsttze_R122": {"heading": "Delivery delay", "body": "Dear partner,\nexpected availability is currently in calendar week xx.\nWe are of course doing our best to speed this up.\nThank you for your understanding and patience."}, "ReverbSattelsttze_R123": {"heading": "Service intervals and Qualified personnel", "body": "To avoid damage, please urgently refer your customer to our recommended service intervals. In addition please note that in case of doubt all repair and maintenance work should only be carried out by trained, qualified personnel."}, "ReverbSattelsttze_R124": {"heading": "Cleaning instructions", "body": "The components should not be cleaned with a pressure washer. No acidic or grease-dissolving agents should be used. The seatpost and the control unit must not be immersed in or stored in cleaning agents or liquids. Chemical cleaning agents and solvents can damage plastic components."}, "Antrieb_R125": {"heading": "Warranty replacement", "body": "Derailleur replaced under warranty. One-off upgrade to NX under warranty."}, "Antrieb_R126": {"heading": "Lever blade incl. electronics unit", "body": "Lever repaired under goodwill/warranty. Lever blade including the complete electronics unit replaced. The contacts in the battery compartment were bent. When fitting the battery compartment cover, it must line up with the corresponding markings and only then be tightened clockwise.If this is not done, the contacts bend - as shown in the attached image."}, "Antrieb_R127": {"heading": "Warranty replacement RD T-Type with chain link", "body": "Derailleur was replaced under warranty.\nSpare parts are returned as customer property.\nThe derailleur must be set up according to the installation instructions, including the correct setup key and micro adjustment position.\nNote: please note that our PowerLocks can only be used once.\nA new PowerLock is enclosed under goodwill."}, "Antrieb_R128": {"heading": "Goodwill replacement", "body": "Goodwill replacement.\nInstallation and all adjustments should be carried out according to the installation instructions (B-gap, chain length, compatibility etc.).\nThe latest firmware should also always be installed."}, "Antrieb_R129": {"heading": "Firmware installed", "body": "Firmware update carried out and derailleur function tested.\nThe settings were very far out.\nInstallation and all adjustments should be carried out according to the installation instructions (B-gap, chain length, compatibility etc.); please also note that the \"small-small\" gear combination cannot be shifted."}, "Antrieb_R130": {"heading": "Battery in advance", "body": "Battery replaced in advance under goodwill.\nPlease dispose of the defective battery properly."}, "Antrieb_R131": {"heading": "Advance delivery", "body": "One-off advance spare part delivery under warranty.\nThe defective part is to be returned to us together with a printout of the order confirmation for credit."}, "Antrieb_R132": {"heading": "Advance delivery with upgrade", "body": "Advance spare part delivery under warranty.\nOne-off upgrade.\nThe defective part is to be returned to us together with a printout of the order confirmation for credit."}, "Antrieb_R133": {"heading": "Removing/fitting the rear wheel on a T-Type bike", "body": "Once all adjustments have been made and the rear wheel is removed at some point for a tube change/transport etc., the wheel must NOT be tightened again while the derailleur is in Cage Lock or Setup Lock. It must be tightened in Ride Mode, as otherwise the previously set positions are altered.\nSee instructions."}, "Antrieb_R134": {"heading": "Do not use carbon paste on the B-bolt", "body": "The customer should be STRONGLY advised not to use carbon assembly paste on the B-bolt.\nThe particles contained in the paste cause material abrasion and noise. Assembly paste should only be used on components that are mounted by friction (clamping). Moving parts (bearings, axles, headsets, all kinds of threads...) must not be greased with it! In this particular case the torque of the derailleur is falsified, which means it is not correctly mounted and may come loose."}, "Antrieb_R135": {"heading": "Resetting an electronic component", "body": "With this fault pattern it can help to reset the electronic components. To carry out this reset, the battery must be removed from the product.\nThe 2 pins underneath are pressed down simultaneously with a metallic object. This releases the remaining voltage. The battery is then inserted while the AXS button on the respective component is held down. It starts to flash.\nWhile it is flashing, the latest firmware must then be installed via the AXS app.\nIf problems with the component persist, please feel free to contact us again.\nKind regards"}, "Antrieb_R136": {"heading": "Waking the battery", "body": "Dear partner,\nplease try to “wake” the battery; it is probably deeply discharged. Proceed as follows:\n1. Connect the charging cable to the charger and insert the battery\n2. Connect the charger to a mains adapter or laptop\n3. When the LED lights up red, remove the battery and reinsert it after 5 seconds\n5. Repeat the procedure 8-10 times until the LED turns orange\n6. Charge the battery fully\nIf this is not successful, please contact us again."}, "Antrieb_R137": {"heading": "Fitting the correct battery", "body": "To avoid permanent damage to the power meter through corrosion, ONLY non-rechargeable AAA lithium batteries should be used. Do NOT use alkaline batteries or rechargeable lithium-ion (Li-ion) or nickel-metal hydride (Ni-MH) batteries in the power meter."}, "Antrieb_R138": {"heading": "SLED power measurement", "body": "Please note that power meters of this design measure the wattage via the spindle. Readings can therefore vary when riding over uneven ground."}, "Antrieb_R139": {"heading": "Premature wear of chainring/cassette with hard chrome chains", "body": "The cassette shows massive wear in the lower range of the cassette, while the upper range is virtually unused. / The 33T sprocket shows clear wear.\nReplacement under warranty is unfortunately not possible here.\nFor a longer service life, we recommend using the full range of the drivetrain as much as possible and adjusting the gearing accordingly.\nFor AXS drivetrains, the SRAM AXS app is recommended for analysis.\nWe recommend replacing the chain before 0.8% elongation.\nIf individual gears have been used very frequently, the corresponding chainring/sprocket wears in to the chain more quickly and may no longer run smoothly with a new chain.\nIn such cases a very long service life can often still be achieved by continuing to use the old chain.\nOur hard chrome chains (X01/XX1 Eagle, Flattop, T-Type) have a very long service life and can often be used for the entire wear cycle of the drivetrain."}, "Antrieb_R140": {"heading": "T-TYPE detailed enquiry", "body": "Before we can process the order, we require the following information for quality assurance and root cause analysis:\n1. Bicycle manufacturer + model + frame size\n2. MicroAdjust position of the derailleur?\n3. Setup key position selected (A / B) during installation?\n4. Where was the problem noticed (work stand / while riding)?\n5. What exactly is the problem and on which sprocket (tooth count) does it occur?\n6. Did a different derailleur solve the problem?\n7. Did a different cassette solve the problem?\nThank you\nKind regards"}, "Antrieb_R141": {"heading": "Eagle 70/90 detailed enquiry, chain drop", "body": "Dear partner,\nTo process the enquiry we require some further information:\n- Does the chain drop only during shifting (dynamically) or also when already on the 52T sprocket?\n- Is shifting performance generally poor, or is it “only” the chain dropping to the rear?\nAs a note on this: chain drop is encouraged by holding the trigger down after the shift has completed. We advise giving only the shift impulse and then releasing the trigger rather than continuing to hold it.\nTo ensure fast processing, we kindly ask for a response within 3 working days."}, "Antrieb_R142": {"heading": "Service replacement of lever blade incl. electronics unit", "body": "The lever blade including the electronics was replaced at a charge.\nThe contacts in the battery compartment were bent. When fitting the battery compartment cover, it must line up with the corresponding markings and only then be tightened clockwise.\nIf this is not done, the contacts bend."}, "Antrieb_R143": {"heading": "Chargeable replacement", "body": "xx was replaced at the goodwill price."}, "Antrieb_R144": {"heading": "Quote - replacement", "body": "Dear partner,\nthe replacement of the above product amounts to € net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Antrieb_R145": {"heading": "Quote - no warranty possible (external force)", "body": "Dear partner,\nwe cannot offer a free repair or replacement for the above product.\nDue to its age, wear and contamination, a replacement is required here. The defect is due to external forces.\nWe can offer you a goodwill price of €xx net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days."}, "Antrieb_R146": {"heading": "Quote - no warranty possible (age)", "body": "Dear partner,\nwe unfortunately cannot offer a free repair or replacement for the above product.\nDue to its age, a chargeable replacement is required.\nWe can offer you a goodwill price of €xx net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days."}, "Antrieb_R147": {"heading": "Quote new AXS PM Spider D1 / XX SL", "body": "Dear partner,\nthe replacement of the above product amounts to € net plus €6.50 shipping costs.\nThe spider shows damage caused by external force. The material is dented and this damages the strain gauges underneath.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Antrieb_R148": {"heading": "Quote - lever replacement; goodwill offer for the second lever", "body": "Dear partner,\nwe will replace the above product free of charge. As it differs visually from the lever previously fitted, we are offering you a goodwill price for the second lever. Please send us the second lever for this.\nWe can offer you a goodwill price of €xx net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days. This requires you to send the lever to us with your next shipment. In that case, please enclose a printout of this order.\nKind regards"}, "Antrieb_R149": {"heading": "Quote - bent battery contacts", "body": "Dear partner,\nthe contacts in the battery compartment are bent. As this is a defect caused by external force, we cannot offer you a free repair.\nWhen fitting the battery compartment cover, it must line up with the corresponding markings and only then be tightened clockwise.\nIf this is not done, the contacts bend - as shown in the attached image.\nThe repair costs in this case amount to € net plus €6.50 shipping costs.\nThe entire electronics unit will be replaced.\nPlease give us a response to this offer within the next 3 days.\nKind regards"}, "Antrieb_R150": {"heading": "Quote - lever blade defective", "body": "Dear partner,\ndue to age and wear we cannot offer a free repair for the above lever.\nThe repair/service costs for the lever blade including a new electronics unit amount to € net plus €6.50 shipping.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Antrieb_R151": {"heading": "Quote - new T-Type cage", "body": "Replacement under warranty/a goodwill offer is not possible here.\nThis defect is damage caused by incorrect disassembly.\nAccording to the instructions, the limit bolt must be released while the cage is still mounted on the derailleur.\nIf the cage is removed first and the limit bolt released afterwards, the spring jumps out of its winding.\nWe are therefore offering you a new cage. This incurs costs of € net plus €6.50 shipping costs.\nSee the manual or the video guide \"SRAM Eagle Transmission Pulley Cage Replacement\":\nhttps://www.youtube.com/watch?v=euBsn9g-sRA\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Antrieb_R152": {"heading": "Reminder 24h deadline", "body": "Dear partner,\nplease note that without a response to our enquiry within 24 hours we are unfortunately obliged to return the product unprocessed.\nIf you have any questions, we are happy to help on D-AT-CH +49 9721 / 2923238."}, "Antrieb_R153": {"heading": "Return at customer's request", "body": "Product returned unprocessed after quote, at the customer's request."}, "Antrieb_R154": {"heading": "Return - no response to quote or enquiry", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, we are returning the product unprocessed."}, "Antrieb_R155": {"heading": "No faults", "body": "Product inspected;\nno faults can be found.\nAll functions comply with our specifications.\nInstallation and all adjustments should be carried out according to the installation instructions (B-gap, chain length, compatibility etc.).\nThe latest firmware should also always be installed."}, "Antrieb_R156": {"heading": "Creaking cassette", "body": "Cassette inspected and returned. No fault could be found.\nDue to the coating of the cassette and the chain, slight noises can occur during the first few kilometres. These are resolved after a certain bedding-in period.\nIMPORTANT: bedding in should take place under real conditions (no riding on rollers or other training devices)."}, "Antrieb_R157": {"heading": "T-Type assembled", "body": "The drivetrain was assembled and inspected.\nNo faults were found on the cassette or derailleur. All functions comply with our specifications.\nPlease follow our installation instructions and the specifications for adjustment using the setup key, and above all set the micro adjustment to match the drivetrain."}, "Antrieb_R158": {"heading": "T-Type chain inspected", "body": "Chain inspected, no faults can be found.\nPlease note that our PowerLocks can only be used once.\nA new PowerLock is enclosed under goodwill."}, "Antrieb_R159": {"heading": "Drivetrain component assembled", "body": "The drivetrain was assembled and inspected.\nNo faults were found on the product. All functions comply with our specifications.\nInstallation and all adjustments should be carried out according to the installation instructions (B-gap, chain length, compatibility etc.).\nThe latest firmware should also always be installed."}, "Antrieb_R160": {"heading": "No longer supported", "body": "As spare parts for this product are no longer manufactured, STS can unfortunately no longer offer any service or repair.\nAn enquiry with our distributors may still be successful."}, "Antrieb_R161": {"heading": "Rainbow coating coming off", "body": "The wear complained about is normal cosmetic wear of the surface coating.\nThis is not a product defect; the technical properties of the coating are still intact."}, "Antrieb_R162": {"heading": "Crank pedal thread stripped", "body": "Crank and pedals inspected.\nThe damage was clearly caused by loose pedals.\nPlease urgently observe the required torque of 54 Nm.\nFurthermore, the pedal thread here is outside the standard tolerances.\nReplacement under warranty / goodwill is unfortunately not possible here.\nCrank and pedals returned."}, "Antrieb_R163": {"heading": "“Chain falling off when pedalling backwards”", "body": "Due to the design, this phenomenon can occur because of the chain's cross-chaining angle and the lack of guidance from, for example, a jockey wheel (derailleur).\nOn our XG Eagle cassettes we have counteracted this with a special tooth profile; this feature is however not included on the PG cassettes NX and SX.\nIt should be noted that this involves no compromise in shifting performance, durability or safety.\nBriefly correcting the crank position is still possible, and the chain falling towards the spokes is ruled out when correctly adjusted.\nIf you have any further questions, we are of course happy to help."}, "Antrieb_R164": {"heading": "Wear - \"e-bike range\"", "body": "The cassette shows massive wear in the lower range of the cassette, while the upper range is virtually unused.\nReplacement under warranty / goodwill is unfortunately not possible here.\nFor a longer service life, we recommend using the full range of the cassette as much as possible and adjusting the chainring size accordingly.\nCassette returned."}, "Bremsen_R165": {"heading": "Chargeable replacement", "body": "xx was replaced at the goodwill price."}, "Bremsen_R166": {"heading": "Hydro Road repair", "body": "Brake repaired under warranty.\nLever disassembled and cleaned.\nLever internals and bladder renewed and lubricated.\nBrake completely bled, cleaned and function tested."}, "Bremsen_R167": {"heading": "Hydro Road repair - chargeable", "body": "Shift/brake lever repaired at a charge.\nLever disassembled and cleaned.\nLever internals and bladder renewed and lubricated.\nShift mechanism cleaned, re-lubricated and function tested.\nBrake completely bled, cleaned and function tested."}, "Bremsen_R168": {"heading": "Caliper overhaul", "body": "Caliper overhauled and function tested under warranty/goodwill"}, "Bremsen_R169": {"heading": "Maven caliper cleaned", "body": "Caliper overhauled and function tested under warranty. Seals checked and caliper cleaned.\nSlight signs of use present. No effect on function."}, "Bremsen_R170": {"heading": "Maven bled, loose compression nut\nBrake system inspected, assembled, filled and bled;", "body": "No faults can be found.\nAll functions comply with our specifications.\nNOTE: the torques at the lever and caliper were not observed at the compression nut. These must be tightened to 8 Nm. This was not the case and has a negative effect on braking behaviour."}, "Bremsen_R171": {"heading": "Lever replacement under goodwill", "body": "Lever replaced under goodwill.\nBrake bled and function tested.\nSlight signs of use present. No effect on function."}, "Bremsen_R172": {"heading": "Lever replacement under warranty", "body": "Lever replaced under warranty.\nBrake bled, cleaned and function tested.\nSlight signs of use present. No effect on function."}, "Bremsen_R173": {"heading": "Lever replacement, upgrade to RSC", "body": "The lever was replaced under goodwill/warranty and upgraded to RSC in the process. Two levers are being sent so that the customer has the same adjustment options on the right and left."}, "Bremsen_R174": {"heading": "Advance lever replacement, warranty", "body": "Advance spare part delivery under warranty.\nThe defective part is to be returned to us with a printout of the order confirmation with your next delivery, for credit."}, "Bremsen_R175": {"heading": "Advance lever replacement, goodwill", "body": "Advance spare part delivery under goodwill.\nThe defective part is to be returned to us with a printout of the order confirmation with your next delivery, for credit."}, "Bremsen_R176": {"heading": "Road lever", "body": ""}, "Bremsen_R177": {"heading": "Hydro repair - bladder", "body": "Bladder renewed under goodwill.\nBrake bled, cleaned and function tested.\nTo avoid damage, we recommend changing the brake fluid regularly - once a year for maximum performance."}, "Bremsen_R178": {"heading": "Checking a wandering Maven pressure point", "body": "With the fault pattern described above, one possible cause is that the compression nut at the lever/caliper was not tightened properly. According to the instructions it should be tightened to 8 Nm. Please make sure this has been done.\nIn addition, a wandering bite point can also result from incorrect bleeding. Pad advancement/piston massage must be carried out according to the instructions. At the end of this we also recommend testing the bite point with the bleed block fitted. The lever must not be bled separately with the pads fitted, as this would overfill the system.\nThe pads can then be fitted, including a transport spacer, and the lever pulled several times. This causes the pistons to extend evenly.\nIf the problem persists, you can send the brake in (at least lever and caliper, with the hose if possible)."}, "Bremsen_R179": {"heading": "Checking a leaking Maven LEVER", "body": "To determine whether this is a recurring oil leak or not, advise the customer as follows:\n1) Tighten the compression nut to 8 Nm if the oily area is near the compression nut.\n2) Clean the brake with isopropyl alcohol.\n3) Set the lever reach fully outwards. Remember to count the number of clicks or note the previously measured reach.\n4) With the bike in the work stand, pull the lever firmly with 2 fingers for 2-3 seconds, up to 5 times. Do not pull the lever all the way to the handlebar.\n5) Clean the brake once more with isopropyl alcohol.\n6) With the bike still in the work stand, pull the lever firmly with 2 fingers for 2-3 seconds, up to 5 times. Again, do not pull the lever all the way to the handlebar.\n7) If oil is still leaking, replace the affected product. If not, set the reach back to the starting position measured in step 3."}, "Bremsen_R180": {"heading": "Checking a leaking Maven CALIPER", "body": "As a rule this is not leaking oil but residue from production. Our oil is green; unless the fluid at the caliper seam is also green, it is not leaking oil.\nThe caliper is cleaned as follows:\n1) Remove the pads and insert our bleed block\n2) Clean the brake with isopropyl alcohol\n3) Wrap the caliper in a cloth and remove residue with an air gun\n4) Repeat the cleaning procedure once more\n5) With the bleed block still in the caliper, pull the lever and check whether the seam still bubbles"}, "Bremsen_R181": {"heading": "Adjusting disc brake pad clearance - PAD ADVANCEMENT", "body": "Note:\nDo not apply DOT brake fluid or grease to the caliper pistons when carrying out maintenance.\nUsing DOT brake fluid or grease can impair braking performance and cause the rotor to rub.\nTo adjust the pad clearance, carry out the following procedure:\n- Remove the wheel from the affected caliper. Place the 2.8 mm side of a SRAM pad spreader between the brake pads.\n- Pull the brake lever firmly 5 times (approx. 10 kg).\n- Remove the pad spreader from the caliper and place the 2.4 mm side of a SRAM pad spreader between the brake pads.\n- Pull the brake lever lightly 5 times (approx. 2 kg or less).\n- Remove the SRAM pad spreader.\n- Refit the wheel and centre the caliper"}, "Bremsen_R182": {"heading": "Adjusting disc brake pad retraction", "body": "If the clearance between the brake pads and the rotor is still too small after carrying out the pad clearance adjustment procedure, carry out the following procedure to adjust the retraction distance between the caliper pistons:\n- Remove the wheel from the affected caliper.\n- Place the 2.8 mm side of a SRAM pad spreader between the brake pads and remove it without pulling the brake lever.\n- Place the 2.4 mm side of a SRAM pad spreader between the brake pads.\n- Pull the brake lever lightly 5 times (approx. 1.8 kg or less).\n- Leave the system untouched for 12 to 24 hours to settle. Remove the SRAM pad spreader.\n- Refit the wheel and centre the caliper"}, "Bremsen_R183": {"heading": "Use of mineral oil, MTB brakes", "body": "Due to the use of mineral oil, the brake is irreparably damaged.\nThe seals show clear symptoms of this in their surface and deformation.\nTo restore safe function, all seals and the hose would have to be replaced. All components would also have to be cleaned thoroughly. STS cannot offer this. Alternatively you can contact our service partners.\nBrake returned unprocessed.\nTo avoid damage, please note that in case of doubt all repair and maintenance work should only be carried out by trained, qualified personnel according to the instructions."}, "Bremsen_R184": {"heading": "Use of mineral oil, road brakes", "body": "Due to the use of mineral oil, the brake is irreparably damaged.\nThe seals show clear symptoms of this in their structure and deformation.\nAs this is a plastic housing which, like the seals and hose, is designed for DOT 5.1 brake fluid, we advise against further use for safety reasons and recommend replacing the brake completely.\nBrake returned unprocessed.\nTo avoid damage, please note that in case of doubt all repair and maintenance work should only be carried out by trained, qualified personnel according to the instructions."}, "Bremsen_R185": {"heading": "Brakes overheated", "body": "The brake system was inspected;\nno product defects can be found.\nAll functions comply with our specifications.\nRefilling and bleeding the brake showed that there was excessive air in the system; alongside the age of the brake fluid, this of course significantly affects performance and firmness at the lever.\nThe condition of the rotors indicates massive overheating; this can occur through prolonged continuous braking under high load.\nAs with all brake systems, and as is usual in MTB use, the brake should be released intermittently to allow the pads to retract and thus cool.\nFor maximum performance and heat resistance we recommend renewing the fluid annually.\nFor more resistance to fade we recommend using larger rotors.\nThe brake system was refilled and bled under goodwill; in addition, the brake pads were renewed free of charge on a one-off basis.\nReplacing the rotors and bedding them in properly is essential here."}, "Bremsen_R186": {"heading": "Fitting a 2-piece caliper in place of a monoblock", "body": "To fit the 2-piece caliper, remove the crimped hose fitting and use the supplied shortening kit with compression nut."}, "Bremsen_R187": {"heading": "Noise/squealing/juddering", "body": "Squealing / juddering often results from several factors, e.g. incorrect bedding-in, quick releases that are too loose/poorly tensioned, etc.\nRotors such as the Centerline rotors are designed to minimise these noises. (design of the cut-outs, round outer profile)\nReplacing the rotors under warranty is unfortunately not possible here."}, "Bremsen_R188": {"heading": "Cleaning the brake lever", "body": "The brake lever should be cleaned properly every time it is bled / comes into contact with brake fluid, to prevent damage to the seals and lever.\nIn addition, no aggressive cleaners should be used, as these can also attack the seals.\nPlease observe the correct removal procedure for DOT residue and for mineral oil residue, which differ fundamentally."}, "Bremsen_R189": {"heading": "Quote - replacement", "body": "Dear partner,\nthe replacement of the above product amounts to € net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Bremsen_R190": {"heading": "Quote - swollen seals", "body": "Dear partner,\ndue to swollen seals, which experience shows are caused by third-party fluids such as cleaners or even the wrong brake medium, the product must be replaced at a charge. Other manufacturers use different additives in their fluids, which can lead to incompatibility with our products. As a result, the seals swell.\nThe replacement of the above product amounts to € net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Bremsen_R191": {"heading": "Quote - no warranty possible\nDear partner,", "body": "we cannot offer a free repair or replacement for the above product.\nDue to its age, wear and contamination, a service/replacement is required here. We can offer you this at a goodwill price of €xx net plus €6.50 shipping costs.\nTo avoid damage, please refer your customer to our recommended care and maintenance instructions.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Bremsen_R192": {"heading": "Reminder 24h deadline", "body": "Dear partner,\nplease note that without a response to our enquiry within 24 hours we are unfortunately obliged to return the product unprocessed.\nIf you have any questions, we are happy to help on D-AT-CH +49 9721 / 2923238."}, "Bremsen_R193": {"heading": "Return at customer's request", "body": "Product returned unprocessed after quote, at the customer's request."}, "Bremsen_R194": {"heading": "Return - no response to quote or enquiry", "body": "As we have unfortunately received no response to our enquiry despite contacting you several times, we are returning the product unprocessed."}, "Bremsen_R195": {"heading": "No faults, correct bleeding", "body": "Brake system inspected; bled and pistons mobilised.\nNo faults can be found.\nAll functions comply with our specifications.\nThe caliper and hose as well as the lever should be bled correctly according to the instructions.\nThe hose must not be kinked inside the frame.\nThe pistons must always be mobilised."}, "Bremsen_R196": {"heading": "No faults, Maven production residue", "body": "Caliper incl. lever bled and hung. No mineral oil leak or loss of bite point.\nThis is not leaking oil but residue from production. Caliper cleaned.\nBrake system inspected;\nno faults can be found.\nAll functions comply with our specifications. Brake returned incl. accessories."}, "EaglePowertrain_R197": {"heading": "Pairing the System", "body": "Display AXS button -> derailleur -> Pod R -> Pod L -> Reverb AXS -> derailleur"}, "EaglePowertrain_R198": {"heading": "Obtaining the Diagnostic Tool", "body": "The diagnostic tool (00.3018.383.002) must be ordered from your distributor (SportImport, Winora or Hartje).\nThe software can be downloaded from the B2B portal in the \"Powertrain\" section."}, "EaglePowertrain_R199": {"heading": "Connectors and Approved Lubricants", "body": "Always check connectors and cables for damage and corrosion. If found, they must be replaced.\nApproved dielectric greases are Fuchs Nyogel 760G, Hanseline Terminal Grease and LCR Corrosion Block Grease.\nPlease refer to our Powertrain User Manual, p. 83.\nDielectric grease must be present on all connector contacts (pins of the battery connector, the drive unit connector, the speed sensor connector and the display connector)."}, "EaglePowertrain_R200": {"heading": "Motor noisy", "body": "We require the following information/documents:\nInvoice\nEagle Powertrain Claim Form (found in the B2B portal b2b.sram.com in the \"Eagle Powertrain\" tile, first line)\nSerial number\nVideo of the motor while riding\nDiagnostic report\n\n⟦Note: Once the Powertrain team has reviewed all requested data, the motor may be requested.⟧"}, "EaglePowertrain_R201": {"heading": "Display pixel fault", "body": "Eagle Powertrain Claim Form (found in the B2B portal b2b.sram.com in the \"Eagle Powertrain\" tile, first line)\nSerial number\nPhoto\nDiagnostic report\nInvoice\n\n⟦Note: Display will be requested⟧"}, "EaglePowertrain_R202": {"heading": "Display not working", "body": "We require the following information/documents:\nInvoice\nDiagnostic report\n⟦Note: Display will be requested⟧"}, "EaglePowertrain_R203": {"heading": "Battery fault", "body": "We require the following information/documents:\nInvoice\nEagle Powertrain Claim Form (found in the B2B portal b2b.sram.com in the \"Eagle Powertrain\" tile, first line)\nSerial number\nDiagnostic report\nPlease also observe the \"Battery Warranty Guide\" (found in the B2B portal b2b.sram.com in the \"Eagle Powertrain\" tile, first line)\n⟦Note: All requested data will be reviewed by the Powertrain team.⟧"}, "EaglePowertrain_R204": {"heading": "System does not start / wake-up issue", "body": "We require the following information/documents:\nInvoice\nEagle Powertrain Claim Form (found in the B2B portal b2b.sram.com in the \"Eagle Powertrain\" tile, first line)\nSerial number\nIs a Range Extender fitted? Yes/No\nIs the firmware up to date? (check via diagnostic tool) Yes/No\nDiagnostic report\nNote: If no Range Extender is fitted, proceed as follows:\nRemove the main battery and refit it.\nIf the bike then starts immediately: remove the charge port and leave the system for 2 hours.\nThen try to start the bike.\nIf it starts: request charge port and display.\n⟦If the bike cannot be started: involve the Powertrain team.⟧"}, "Laufrder_R205": {"heading": "Hub service", "body": "Chargeable hub service carried out.\nHub body cleaned and bearings replaced.\nBearing play and bearing running checked."}, "Laufrder_R206": {"heading": "DD3 hub service", "body": "Hub disassembled, cleaned and re-greased.\nFunction test carried out.\nShift pin and attachment parts returned.\nShift pin bent due to inadequate packaging."}, "Laufrder_R207": {"heading": "Bearing replacement under warranty/goodwill", "body": "All bearings and the axle replaced as a goodwill measure.\nPlease observe our warranty terms regarding wear parts/bearings."}, "Laufrder_R208": {"heading": "Warranty replacement", "body": "Wheel replaced under warranty."}, "Laufrder_R209": {"heading": "Wheel trued", "body": "Wheel reconditioned under warranty/goodwill. Hub and rim checked. Wheel trued and hub greased."}, "Laufrder_R210": {"heading": "Wheel re-spoked", "body": "Wheel reconditioned under warranty/goodwill. Wheel re-spoked. All spokes and nipples replaced.\nRim tape renewed."}, "Laufrder_R211": {"heading": "SRAM IM3", "body": "Gear hub inspected.\nShift plate replaced as a goodwill measure.\nGear hub cleaned, re-greased and function tested.\nMounting parts returned enclosed.\nCassette returned enclosed.\nShift pin bent due to inadequate packaging."}, "Laufrder_R212": {"heading": "ZIPP surface finish", "body": "There are no structural concerns, as the surface shows only a minor cosmetic variation that occurs occasionally in composite materials.\nThis falls within our cosmetic specifications and does not require replacement under warranty."}, "Laufrder_R213": {"heading": "Replacing rim brake pads", "body": "The use of dyed brake pads can cause discolouration of the rim braking surface, which is not covered by the warranty. Only compatible brake pads should be used for carbon or aluminium rims."}, "Laufrder_R214": {"heading": "Cleaning instructions", "body": "High-pressure cleaners should not be used for cleaning.\nThe wheels should be cleaned with water and soap ONLY. The use of chemical cleaning agents can damage the Zipp ImPress graphics."}, "Laufrder_R215": {"heading": "Use of ZIPP wheels and approvals", "body": "Zipp road wheels meet the requirements of ASTM F2043-13 5.1.4, Category 1. This covers conditions of use for bicycles on a paved surface where the tyres maintain permanent ground contact.\nWheels in the Zipp 101 XPLR, 202 and 303 series meet the requirements of ASTM F2043-13 5.1.4, Categories 1 and 2. This covers conditions of use for bicycles including Category 1 surfaces as well as unpaved and gravel roads and trails of moderate difficulty.\nUnder these conditions, brief loss of tyre ground contact may occur on rougher terrain. Drops should be limited to a maximum height of 15 cm. 303 XPLR wheels (S and SW) have a maximum weight limit of 129 kg.\nAll Zipp road wheels are designed for a maximum system weight (bicycle, rider and equipment) of 115 kg. Zipp wheels must not be used on trainers in which the bicycle is secured only at the front rim or front tyre and not at the rear of the bicycle."}, "Laufrder_R216": {"heading": "Wear parts, bearings etc", "body": "Unfortunately, no replacement under warranty/goodwill is possible in this case.\nNormal wear and tear is excluded from the warranty.\nPlease refer your customer to our warranty terms.\nComponent returned unprocessed."}, "Laufrder_R217": {"heading": "Crash damage", "body": "We strongly advise against any further use of the product.\nAs a result of the crash there may be hairline cracks in the material and/or other non-obvious damage, which can lead to falls, injuries or worse.\nShould the product nevertheless continue to be used against our recommendation, any liability on our part as the manufacturer and/or any warranty is excluded."}, "Laufrder_R218": {"heading": "Economic/irreparable total loss", "body": "Due to irreparable damage (to component X) and the corresponding lack of spare part availability, we can unfortunately no longer offer a repair.\nProduct returned unprocessed.\nTo avoid damage, please urgently refer your customer to our recommended service intervals."}, "Laufrder_R219": {"heading": "Wear Parts, Bearings etc.", "body": "Unfortunately, no replacement under warranty/goodwill is possible in this case.\nNormal wear and tear is excluded from the warranty.\nPlease refer your customer to our warranty terms."}, "Laufrder_R220": {"heading": "G8/G9/DD/S7/P5", "body": "Unfortunately, repairs to internally geared hubs can no longer be carried out via the DSD.\nPlease contact your distributor to have repairs carried out.\nComponent returned unprocessed."}, "Laufrder_R221": {"heading": "Quote - replacement", "body": "Dear partner,\nthe replacement of the above product amounts to € net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Laufrder_R222": {"heading": "Quote - no warranty possible (wear) - hub service", "body": "Dear partner,\nwe unfortunately cannot offer a free repair for the above product.\nThe bearings are wear parts and therefore not covered by the warranty.\nWe can offer you a hub service at a price of €xx net plus €6.50 shipping costs.\nTo ensure fast processing, we kindly ask for a response within 3 working days.\nKind regards"}, "Laufrder_R223": {"heading": "Reminder 24h deadline", "body": "Dear partner,\nplease note that without a response to our enquiry within 24 hours we are unfortunately obliged to return the product unprocessed.\nIf you have any questions, we are happy to help on D-AT-CH +49 9721 / 2923238."}, "SRAMIGH_R224": {"heading": "SRAM IM3", "body": "Gear hub inspected.\nShift plate replaced as a goodwill measure.\nGear hub cleaned, re-greased and function tested.\nMounting parts returned enclosed.\nCassette returned enclosed.\nShift pin bent due to inadequate packaging."}, "SRAMIGH_R225": {"heading": "DD3", "body": "Hub disassembled, cleaned and re-greased.\nFunction test carried out.\nShift pin and attachment parts returned.\nShift pin bent due to inadequate packaging."}, "SRAMIGH_R226": {"heading": "Automatix", "body": "Hub function tested.\nNo defect found.\nThe (rattling) in the hub is inherent to the design.\nThe centrifugal pawls can generate noise that does not impair function."}, "SRAMIGH_R227": {"heading": "Wear Parts, Bearings etc.", "body": "Unfortunately, no replacement under warranty/goodwill is possible in this case.\nNormal wear and tear is excluded from the warranty.\nPlease refer your customer to our warranty terms."}, "SRAMIGH_R228": {"heading": "G8/G9/DD/S7/P5", "body": "Component returned unprocessed.\nUnfortunately, repairs to internally geared hubs can no longer be carried out via the DSD.\nPlease contact your distributor to have repairs carried out."}, "Info_R229": {"heading": "Coverage of shipping costs", "body": "Any shipping costs incurred must be settled for individual components with the respective contractual partner (distributor/bicycle manufacturer directly). SRAM does not reimburse shipping costs.\nWarranty processing is returned free of charge by us, and shipping costs of €6.50 apply to service orders."}, "Info_R230": {"heading": "Remuneration / reimbursement for warranty work", "body": "Unfortunately, we are not able to provide a labour allowance.\nThis must be negotiated with the contractual partner in each case.\nAs a component manufacturer, we cannot cover any reimbursement without a contractual basis with you.\nWe ask for your understanding.\nOur warranty service and the return shipment are of course free of charge."}, "Info_R231": {"heading": "Refund of service costs", "body": "Hello XXX,\na refund of the service costs is unfortunately not possible.\nWe sent you a quote in the PORTAL system.\nThe service order was confirmed by you and carried out as requested.\nTo avoid conflicts, please refer your customer to our service intervals and consult with them before approving."}, "Info_R232": {"heading": "Proof of purchase / copy of invoice", "body": "Please note that proof of purchase is generally required for warranty claims.\nThis can also be attached to the order digitally.\nOtherwise the product may be returned unprocessed."}, "Info_R233": {"heading": "Missing documents/cover note:", "body": "Please note that the corresponding documents (Return Authorization/return note, and a copy of the invoice for warranty claims where applicable) are required for all shipments.\nOtherwise the shipment cannot be processed, or processing time will be delayed.\nUnder certain circumstances the product will be returned unprocessed."}, "Info_R234": {"heading": "Service centre - no sales possible", "body": "Dear partners,\nas we are purely a service centre, it is generally not possible to purchase products directly from us.\nPlease contact our distributors:\nhttps://www.sram.com/sites/default/files/di_list_sram_18q4.pdf"}, "Info_R235": {"heading": "Advance delivery", "body": "One-off advance spare part delivery under warranty.\nThe defective part is to be returned to us together with a printout of the order confirmation for credit."}, "Info_R236": {"heading": "Advance delivery with upgrade", "body": "Advance spare part delivery under warranty.\nOne-off upgrade to NX.\nReturn the defective part to us together with a printout of the order confirmation for credit."}, "Info_R237": {"heading": "Complete products only", "body": "Goodwill replacement. Unless otherwise agreed, please send in complete products only for processing."}, "Info_R238": {"heading": "No RA", "body": "Please note that we can only process shipments with a corresponding RA number.\nUnfortunately we have received no response even after a reminder, and are therefore returning the product to you unprocessed."}, "Info_R239": {"heading": "Prototype/pre-production model", "body": "Dear partner,\nthe product you sent in is a prototype.\nThis prototype was not intended for the market and was never released for sale.\nIn addition, the product was not roadworthy but merely a display item.\nThe question naturally arises as to where the customer obtained/purchased this prototype.\nThat source is also the point of contact for the customer.\nThe product is the property of our company.\nThe prototype must be retained and destroyed by us."}, "Info_R240": {"heading": "Various SRAM parts returned unprocessed!", "body": "Very poorly packaged parts! No processing by STS!\nWe ask that the parts be checked carefully for damage, listed, and sent in again for processing if necessary.\nPlease send parts in securely packaged for warranty claims/service."}, "Info_R241": {"heading": "Serial number required", "body": "Hello, to process this we require the product's serial number (where to find it?). Please enter it in the corresponding field.\nYou will also find guidance on locating it here.\nhttps://www.sram.com/globalassets/document-hierarchy/service-manuals/component-serial-number-locator.pdf"}, "Info_R242": {"heading": "Cleaning fee", "body": "Hello, the products you sent in were extremely dirty. Please make sure products are roughly cleaned before being sent in; otherwise we will be forced to charge a cleaning fee of €15 net in future."}, "Info_R243": {"heading": "Colour", "body": "Hello,\nunfortunately we are not able to take certain colours into account in warranty processing.\nIt is of course our aim to supply the product in a matching colour where possible.\nColour is not the specific and decisive characteristic of a product; those characteristics have however been met here."}, "Info_R244": {"heading": "Warranty processing for end consumers, domestic and abroad", "body": "Hello,\nthe end consumer is welcome to contact (a dealer/the distributor) locally and enquire whether a warranty claim can be processed through them.\nThe buyer of course has the right to request a return through you as the seller.\nIf you take the product back, it must be sent in via the official route after receiving approval through the B2B portal.\nExtract from our warranty terms:\n\"Claims under this warranty must be made through the dealer from whom the bicycle or SRAM component was purchased, or through an authorised SRAM service centre. The original proof of purchase must be presented.\""}, "Info_R245": {"heading": "End consumer", "body": "Product returned unprocessed.\nWe have to inform you that we cannot process warranty claims from end consumers.\nSRAM Technical Support is purely a dealer service and can only work directly with specialist dealers.\nPlease take your claim and a proof of purchase to a specialist dealer."}, "Info_R246": {"heading": "Customer dissatisfied", "body": "Hello,\nwe regret that the customer is dissatisfied with their product and of course want to find a satisfactory solution as quickly as possible."}, "Info_R247": {"heading": "DEADLINES for quotes and waiting for customer response:", "body": "-Quote or queries to dealer            -    Requesting a response within 3 working days (portal)\n-After the 3 days have passed          -    Contact the dealer again (by phone or portal) and set a 24h deadline\n-After the 24 hours have passed        -    Portal message or call advising that the order will be returned unprocessed\n-24h after the portal message          -    Order is returned unprocessed\nIf dealers ask for an extension (e.g. because the customer cannot be reached), grant it of course\nThe dealer should be contacted by phone at least once before the return"}, "Info_R248": {"heading": "Requirements for processing/creating a quote", "body": "Before a quote is written, the product must be assessed by disassembling at least the lower leg, air can or lower post.\nAll shaft assemblies must be checked, as well as the condition of the product with regard to contamination or any tool marks/damage."}, "Info_R249": {"heading": "Return due to unanswered quote", "body": "If the component is not processed because of a missing response to the quote, it must be reassembled, filled with lubricant and returned.\nAn exception is made if either the defect is so severe that the component would be unrideable once reassembled and in use (example: extremely heavy scratches on sliding surfaces and resulting air/oil loss), or if the defect constitutes a safety risk.\n(example: wrong brake fluid used, defective threads on the lower)"}, "Info_R250": {"heading": "Handling of third-party components and dealer service", "body": "If a service has not been carried out by the dealer according to our specifications and this adversely affects the quality or behaviour of the product, we must charge for a service. The same applies to third-party components such as dust seals, air shafts, Ceramic Speed cages, etc. that have been fitted; these will not be refitted by us, as we accept no liability for third-party products. In addition, the customer's warranty is void once third-party products have been fitted."}, "RABearbeitung_R251": {"heading": "Advance replacement, warranty", "body": "Advance replacement under warranty. Return the defective part to us with a printout of the order confirmation for your credit."}, "RABearbeitung_R252": {"heading": "Advance replacement, goodwill", "body": "Advance replacement under goodwill. Return the defective part to us with a printout of the order confirmation for your credit."}, "RABearbeitung_R253": {"heading": "Goodwill replacement", "body": "Goodwill replacement.\nInstallation and all adjustments should be carried out according to the installation instructions (B-gap, chain length, compatibility etc.).\nThe latest firmware should also always be installed."}, "RABearbeitung_R254": {"heading": "Battery in advance", "body": "Battery replaced in advance under goodwill.\nPlease dispose of the defective battery properly."}, "RABearbeitung_R255": {"heading": "Advance delivery", "body": "Advance spare part delivery under warranty.\nThe defective part is to be returned to us together with a printout of the order confirmation for credit."}, "RABearbeitung_R256": {"heading": "Advance delivery with upgrade", "body": "Advance spare part delivery under warranty.\nOne-off upgrade.\nThe defective part is to be returned to us together with a printout of the order confirmation for credit."}, "RABearbeitung_R257": {"heading": "Creating an order", "body": "Please create an order for the product mentioned in our portal at b2b.sram.com.\nThe website should ideally be used with Chrome or Edge, and the product can then be sent in after our approval.\nThank you!"}, "RABearbeitung_R258": {"heading": "SEPA", "body": "Dear partner,\nin order to process orders fully, SEPA must be set up as the payment method in your account. Chargeable orders can generally only be processed with a SEPA mandate on file. Any costs incurred are always communicated to you by STS.\nTo do this, please go to your account settings under \"My Account\" and \"Payment Information\" directly in your B2B account and complete the fields \"SEPA sales mandate\" and \"SEPA service mandate\" under \"Payment methods\" to grant the direct debit mandate.\nPlease also note that the program is designed and developed exclusively for the Google Chrome and Edge browsers. We cannot guarantee full functionality of the system at any time when other internet browsers are used.\nIf you have any questions, we are of course happy to help on 0800/6646360."}, "RABearbeitung_R259": {"heading": "Enclose/attach invoice", "body": "Dear partner,\nplease note that for general warranty processing, and to assess the case better, we absolutely require proof of invoice. Please attach it digitally or enclose it with the order."}, "RABearbeitung_R260": {"heading": "Provide serial number", "body": "Dear partner,\nwe require the product's serial number to process the order. Please add it."}, "RABearbeitung_R261": {"heading": "Processing time", "body": "Dear partner,\nwe currently have a processing time of __ days. We ask for your patience.\nThank you and kind regards"}, "RABearbeitung_R262": {"heading": "Brake\nSending in brake/shift levers, battery drain", "body": "Dear partner,\nif the defect has been caused by the contacts, we have to charge costs of €109.50 net plus €6.50 shipping costs.\nPlease clarify cost approval with the customer and send the lever to us for inspection / repair."}, "RABearbeitung_R263": {"heading": "PACELINE X noise/crackling", "body": "With rotors of this type that have become very hot, these noises are normal. The steel braking surface and the aluminium rotor carrier have different thermal conductivity coefficients. The temperature therefore changes at different rates, which can cause clinking noises. Function is not impaired by this.\nPure steel rotors (Paceline or HS2) do not have this effect, but are heavier.\nWe cannot offer a replacement under warranty here."}, "RABearbeitung_R264": {"heading": "Brake rubbing noises", "body": "Dear partner,\nthank you for your feedback and for describing the rubbing noises you noticed in the area of the rotors when cornering.\nWe would like to inform you that temporary rubbing of the rotors against the brake pads, particularly when cornering or with frames or forks that flex considerably, is inherent to the design.\nThis occurs when the rotor flexes slightly under lateral load and briefly contacts the pads.\nThis behaviour is: physically explainable through the combination of rotor flex, frame stiffness and brake layout, not safety-relevant, and does not constitute a product defect. Even with a precisely adjusted brake and a straight rotor, this effect can occur under certain circumstances - e.g. with an aggressive riding style, lightweight wheels, carbon or aluminium frames, and heat-related material expansion. As long as the function of the brake is not impaired, there is no technical entitlement to rectification or replacement. Mechanical or design remedies are generally not necessary and would fall within the tolerances that are usual for modern high-performance brake systems. We thank you for your understanding and are happy to help with any further questions."}, "RABearbeitung_R265": {"heading": "Brake noise/squealing", "body": "Dear partner,\nthank you for your feedback on the brake system fitted.\nWe would like to point out that with hydraulic disc brakes in mountain biking, noise such as squealing, vibration or juddering can occur under certain conditions.\nThese phenomena do not constitute a product defect and can have various causes.\nThe most common influencing factors are: the way the rotor and brake pads are bedded in, the frame type used (e.g. aluminium, carbon), the specific brake model, environmental influences such as moisture, dirt or temperature, as well as installation and mounting conditions (e.g. frame resonance or pad choice). Provided the function of the brake - i.e. braking power and modulation - is not impaired, no technical action is required. In such cases the noise described is purely acoustic in nature and has no influence on the safety or performance of the product. For optimum performance we always recommend the correct bedding-in procedure according to our instructions and the use of our approved components.\nThank you for your understanding."}, "RABearbeitung_R266": {"heading": "Drivetrain: Waking the battery", "body": "Dear partner,\nplease try to “wake” the battery; it is probably deeply discharged. Proceed as follows:\n1. Connect the charging cable to the charger and insert the battery\n2. Connect the charger to a mains adapter or laptop\n3. When the LED lights up red, remove the battery and reinsert it after 5 seconds\n5. Repeat the procedure 8-10 times until the LED turns orange\n6. Charge the battery fully\nIf this is not successful, please contact us again."}, "RABearbeitung_R267": {"heading": "Resetting AXS products", "body": "Dear partner,\nwith this fault pattern it can help to reset the electronic components. To do this, the battery must be removed from the product.\nThe 2 pins underneath are pressed down simultaneously with a metallic object. This releases the remaining voltage. The battery is then inserted while the AXS button on the respective component is pressed and held. The LED starts to flash. The AXS button can now be released. While the component is flashing, the latest firmware must then be installed via the AXS app. If problems with the component persist, please feel free to contact us again."}, "RABearbeitung_R268": {"heading": "Fitting the correct battery", "body": "To avoid permanent damage to the power meter through corrosion, ONLY non-rechargeable AAA lithium batteries should be used. Do NOT use alkaline batteries or rechargeable lithium-ion (Li-ion) or nickel-metal hydride (Ni-MH) batteries in the power meter."}, "RABearbeitung_R269": {"heading": "SLED power measurement", "body": "Please note that power meters of this design measure the wattage via the spindle. Readings can therefore vary when riding over uneven ground."}, "RABearbeitung_R270": {"heading": "T-TYPE detailed enquiry", "body": "Before we can process the order, we require the following information for quality assurance and root cause analysis:\n1. Bicycle manufacturer + model + frame size\n2. MicroAdjust position of the derailleur?\n3. Setup key position selected (A / B) during installation?\n4. Where was the problem noticed (work stand / while riding)?\n5. What exactly is the problem and on which sprocket (tooth count) does it occur?\n6. Did a different derailleur solve the problem?\n7. Did a different cassette solve the problem?\nThank you\nKind regards"}, "RABearbeitung_R271": {"heading": "Eagle 70/90 detailed enquiry, chain drop", "body": "Dear partner,\nTo process the enquiry we require some further information:\n- Does the chain drop only during shifting (dynamically) or also when already on the 52T sprocket?\n- Is shifting performance generally poor, or is it “only” the chain dropping to the rear?\nAs a note on this: chain drop is encouraged by holding the trigger down after the shift has completed. We advise giving only the shift impulse and then releasing the trigger rather than continuing to hold it.\nTo ensure fast processing, we kindly ask for a response within 3 working days."}, "RABearbeitung_R272": {"heading": "Premature wear of chainring/cassette with hard chrome chains", "body": "The cassette shows massive wear in the lower range of the cassette, while the upper range is virtually unused. / The 33T sprocket shows clear wear.\nReplacement under warranty is unfortunately not possible here.\nFor a longer service life, we recommend using the full range of the drivetrain as much as possible and adjusting the gearing accordingly.\nFor AXS drivetrains, the SRAM AXS app is recommended for analysis.\nWe recommend replacing the chain before 0.8% elongation.\nIf individual gears have been used very frequently, the corresponding chainring/sprocket wears in to the chain more quickly and may no longer run smoothly with a new chain.\nIn such cases a very long service life can often still be achieved by continuing to use the old chain.\nOur hard chrome chains (X01/XX1 Eagle, Flattop, T-Type) have a very long service life and can often be used for the entire wear cycle of the drivetrain."}, "Info_R273": {"heading": "Use the portal for warranty claims", "body": "Dear partner,\nplease create a warranty or service request via our SRAM B2B Dealer Service PORTAL.\nAfter receiving the Return Authorization (shipping confirmation as a PDF file), send the product in for processing.\nYour orders can be viewed and managed online.\nAn introductory video is enclosed.\nTwo separate emails will follow, from SAP and from SRAM. The first (SAP) is for creating your password, the second (SRAM) provides the link to the PORTAL home page.\nPlease note that the program is designed and developed exclusively for the Google Chrome browser. We cannot guarantee full functionality of the system at any time when other internet browsers are used.\nPlease also note that we can only use the SEPA direct debit procedure as a payment method.\nIf you have any questions, we are of course happy to help on D-AT-CH +49 9721 / 2923238 or sts.germany@sram.com."}, "Info_R274": {"heading": "Product sent in without an RA (portal)", "body": "Dear partner,\nwe have received a product from you for a warranty claim/service.\nUnfortunately, no RA number was noted with the shipment.\nThe product sent in could nevertheless be allocated this time and is now being processed by us.\nFor your next shipment, please state the order number or use the order confirmation (PDF by email) as a delivery note.Please also note that the program is designed and developed exclusively for the Google Chrome and Edge browsers. We cannot guarantee full functionality of the system at any time when other internet browsers are used.\nWarranty and service requests must be created separately, but several products can be added to one order.\nPlease be sure to note that the product has already arrived with us.\nProduct / serial number\nIf you have any questions, we are of course happy to help on D-AT-CH +49 9721 / 2923238 or sts.germany@sram.com.\nTo allow processing, we ask you to create the request retrospectively within the next 48 hours. Otherwise the product will be returned unprocessed."}, "Info_R275": {"heading": "Product sent in without a cover note", "body": "Dear partner,\nwe have received a product from you for a warranty claim/service.\nUnfortunately, no RA number was noted with the shipment.\nThe product sent in could nevertheless be allocated this time and is now being processed by us.\nFor your next shipment, please state the order number or use the order confirmation (PDF by email) as a delivery note."}, "Info_R276": {"heading": "CQF goods", "body": "Additional Info:\nCQF defective bicycle part sent only for evaluation, not for sale!\nInvoice for customs purposes only. Please do not treat it as a liability."}, "Info_R277": {"heading": "State the RA", "body": "When sending products in, please always state the order number or use the order confirmation (PDF by email) as a delivery note."}, "Info_R278": {"heading": "Creating several products in one order", "body": "Dear partner,\nplease note that several products can also be created in one order.\nThis may save shipping costs and packaging material for the return shipment.\nUse the \"Add product type\" function or the \"Back arrow\" at the top left.\nOnly warranty and service orders have to be separated."}, "Info_R279": {"heading": "Setting up SEPA in the admin account", "body": "Dear partner,\nin order to process orders fully, SEPA must be set up as the payment method in your account. Chargeable orders can generally only be processed with a SEPA mandate on file. Any costs incurred are always communicated to you by STS.\nTo do this, please go to your account settings under \"My Account\" and \"Payment Information\" directly in your B2B account and complete the fields \"SEPA sales mandate\" and \"SEPA service mandate\" under \"Payment methods\" to grant the direct debit mandate.\nPlease also note that the program is designed and developed exclusively for the Google Chrome and Edge browsers. We cannot guarantee full functionality of the system at any time when other internet browsers are used.\nIf you have any questions, we are of course happy to help on D-AT-CH +49 9721 / 2923238."}, "Info_R280": {"heading": "DEADLINES for quotes and waiting for customer response:", "body": "-Quote or queries to dealer            -    Requesting a response within 3 working days (portal)\n-After the 3 days have passed          -    Contact the dealer again (by phone or portal) and set a 24h deadline\n-After the 24 hours have passed        -    Portal message or call advising that the order will be returned unprocessed\n-24h after the portal message          -    Order is returned unprocessed\nIf dealers ask for an extension (e.g. because the customer cannot be reached), grant it of course\nThe dealer should be contacted by phone at least once before the return"}, "Info_R281": {"heading": "Requirements for processing/creating a quote", "body": ""}, "Info_R282": {"heading": "Before a quote is written, the product must be assessed by disassembling at least the lower leg, air can or lower post.", "body": "All shaft assemblies must be checked, as well as the condition of the product with regard to contamination or any tool marks/damage."}, "Info_R283": {"heading": "Return due to unanswered quote", "body": "If the component is not processed because of a missing response to the quote, it must be reassembled, filled with lubricant and returned.\nAn exception is made if either the defect is so severe that the component would be unrideable once reassembled and in use (example: extremely heavy scratches on sliding surfaces and resulting air/oil loss), or if the defect constitutes a safety risk.\n(example: wrong brake fluid used, defective threads on the lower)"}, "Info_R284": {"heading": "Handling of third-party components and dealer service", "body": "If a service has not been carried out by the dealer according to our specifications and this adversely affects the quality or behaviour of the product, we must charge for a service. The same applies to third-party components such as dust seals, air shafts, Ceramic Speed cages, etc. that have been fitted; these will not be refitted by us, as we accept no liability for third-party products. In addition, the customer's warranty is void once third-party products have been fitted."}, "Info_R285": {"heading": "Coverage of shipping costs", "body": "Any shipping costs incurred must be settled for individual components with the respective contractual partner (distributor/bicycle manufacturer directly). SRAM does not reimburse shipping costs.\nWarranty processing is returned free of charge by us, and shipping costs of €6.50 apply to service orders."}, "Info_R286": {"heading": "Remuneration / reimbursement for warranty work", "body": "Unfortunately, we are not able to provide a labour allowance.\nThis must be negotiated with the contractual partner in each case.\nAs a component manufacturer, we cannot cover any reimbursement without a contractual basis with you.\nWe ask for your understanding.\nOur warranty service and the return shipment are of course free of charge."}, "Info_R287": {"heading": "Refund of service costs", "body": "Hello XXX,\na refund of the service costs is unfortunately not possible.\nWe sent you a quote in the PORTAL system.\nThe service order was confirmed by you and carried out as requested.\nTo avoid conflicts, please refer your customer to our service intervals and consult with them before approving."}, "Info_R288": {"heading": "Proof of purchase / copy of invoice", "body": "Please note that proof of purchase is generally required for warranty claims.\nThis can also be attached to the order digitally.\nOtherwise the product may be returned unprocessed."}, "Info_R289": {"heading": "Missing documents/cover note:", "body": "Please note that the corresponding documents (Return Authorization/return note, and a copy of the invoice for warranty claims where applicable) are required for all shipments.\nOtherwise the shipment cannot be processed, or processing time will be delayed.\nUnder certain circumstances the product will be returned unprocessed."}, "Info_R290": {"heading": "Service centre - no sales possible", "body": "Dear partners,\nas we are purely a service centre, it is generally not possible to purchase products directly from us.\nPlease contact our distributors:\nhttps://www.sram.com/sites/default/files/di_list_sram_18q4.pdf"}, "Info_R291": {"heading": "Advance delivery", "body": "One-off advance spare part delivery under warranty.\nThe defective part is to be returned to us together with a printout of the order confirmation for credit."}, "Info_R292": {"heading": "Advance delivery with upgrade", "body": "Advance spare part delivery under warranty.\nOne-off upgrade to NX.\nReturn the defective part to us together with a printout of the order confirmation for credit."}, "Info_R293": {"heading": "Complete products only", "body": "Goodwill replacement.\nUnless otherwise agreed, please send in complete products only for processing."}, "Info_R294": {"heading": "No RA", "body": "Please note that we can only process shipments with a corresponding RA number.\nUnfortunately we have received no response even after a reminder, and are therefore returning the product to you unprocessed."}, "Info_R295": {"heading": "Prototype/pre-production model", "body": "Dear partner,\nthe product you sent in is a prototype.\nThis prototype was not intended for the market and was never released for sale.\nIn addition, the product was not roadworthy but merely a display item.\nThe question naturally arises as to where the customer obtained/purchased this prototype.\nThat source is also the point of contact for the customer.\nThe product is the property of our company.\nThe prototype must be retained and destroyed by us."}, "Info_R296": {"heading": "Various SRAM parts returned unprocessed!", "body": "Very poorly packaged parts! No processing by STS!\nWe ask that the parts be checked carefully for damage, listed, and sent in again for processing if necessary.\nPlease send parts in securely packaged for warranty claims/service."}, "Info_R297": {"heading": "Serial number required", "body": "Hello, to process this we require the product's serial number (where to find it?). Please enter it in the corresponding field.\nYou will also find guidance on locating it here.\nhttps://www.sram.com/globalassets/document-hierarchy/service-manuals/component-serial-number-locator.pdf"}, "Info_R298": {"heading": "Cleaning fee", "body": "Hello, the products you sent in were extremely dirty. Please make sure products are roughly cleaned before being sent in; otherwise we will be forced to charge a cleaning fee of €15 net in future."}, "Info_R299": {"heading": "Colour", "body": "Hello,\nunfortunately we are not able to take certain colours into account in warranty processing.\nIt is of course our aim to supply the product in a matching colour where possible.\nColour is not the specific and decisive characteristic of a product; those characteristics have however been met here."}, "Info_R300": {"heading": "Customer and end customer", "body": ""}, "Info_R301": {"heading": "Warranty processing for end consumers, domestic and abroad", "body": "Hello,\nthe end consumer is welcome to contact (a dealer/the distributor) locally and enquire whether a warranty claim can be processed through them.\nThe buyer of course has the right to request a return through you as the seller.\nIf you take the product back, it must be sent in via the official route after receiving approval through the B2B portal.\nExtract from our warranty terms:\n\"Claims under this warranty must be made through the dealer from whom the bicycle or SRAM component was purchased, or through an authorised SRAM service centre. The original proof of purchase must be presented.\""}, "Info_R302": {"heading": "End consumer", "body": "Product returned unprocessed.\nWe have to inform you that we cannot process warranty claims from end consumers.\nSRAM Technical Support is purely a dealer service and can only work directly with specialist dealers.\nPlease take your claim and a proof of purchase to a specialist dealer."}, "Info_R303": {"heading": "Customer dissatisfied", "body": "Hello,\nwe regret that the customer is dissatisfied with their product and of course want to find a satisfactory solution as quickly as possible."}}};

let LANG = (function () {
  try { return localStorage.getItem('sramTexteLang') === 'en' ? 'en' : 'de'; }
  catch (e) { return 'de'; }
})();

function setLang(l) {
  LANG = (l === 'en') ? 'en' : 'de';
  try { localStorage.setItem('sramTexteLang', LANG); } catch (e) {}
  // Kategorie-/Typnamen unterscheiden sich je Sprache -> Filter zuruecksetzen
  state.cat = 'all';
  state.type = 'all';
  state.open = null;
  _DATA_EN_CACHE = null; _INFO_EN_CACHE = null;
  updateLangButtons();
  render();
}

function t(key) {
  const ui = EN_OVERRIDES.ui || {};
  if (LANG !== 'en') {
    return { all: 'Alle', allTypes: 'Alle Typen', search: 'Suchen…' }[key] || key;
  }
  return ui[key] || key;
}

let _DATA_EN_CACHE = null;

// Im EN-Modus standardmaessig NUR echte englische Texte zeigen. Eine
// Mischung aus Deutsch und Englisch stoert beim Arbeiten mehr als sie
// hilft. Ueber den Link in der Hinweiszeile lassen sich die noch
// deutschen Bausteine dazuschalten.
let SHOW_UNTRANSLATED = false;

function enFilter(list) {
  if (LANG !== 'en' || SHOW_UNTRANSLATED) return list;
  return list.filter(i => i._en !== false);
}

function buildDataEN() {
  if (_DATA_EN_CACHE) return _DATA_EN_CACHE;
  const catMap = EN_OVERRIDES.cats || {};
  const typeMap = EN_OVERRIDES.types || {};
  const entries = EN_OVERRIDES.entries || {};
  const out = {};
  let translated = 0, total = 0;

  for (const deCat of Object.keys(DATA_DE)) {
    const enCat = catMap[deCat] || deCat;
    out[enCat] = DATA_DE[deCat].map(item => {
      total++;
      const ov = entries[item.id];
      const enType = typeMap[item.type] || item.type;
      if (ov) {
        translated++;
        const heading = ov.heading !== undefined ? ov.heading : item.heading;
        const body = ov.body !== undefined ? ov.body : item.body;
        return {
          id: item.id, heading: heading, body: body,
          full: body ? (heading + '\n' + body) : heading,
          type: enType, _en: true
        };
      }
      // Noch nicht uebersetzt -> deutscher Text. Kein Prefix im Text,
      // sondern ein graues Abzeichen in der Karte (siehe renderResults).
      return {
        id: item.id,
        heading: item.heading,
        body: item.body,
        full: item.full,
        type: enType,
        _en: false
      };
    });
  }
  out.__stats = { translated: translated, total: total };
  _DATA_EN_CACHE = out;
  return out;
}

let _INFO_EN_CACHE = null;
function getINFO() {
  if (LANG !== 'en') return INFO_DE;
  if (_INFO_EN_CACHE) return _INFO_EN_CACHE;
  const catMap = EN_OVERRIDES.cats || {}, typeMap = EN_OVERRIDES.types || {}, entries = EN_OVERRIDES.entries || {};
  const out = {};
  for (const deCat of Object.keys(INFO_DE)) {
    out[catMap[deCat] || deCat] = INFO_DE[deCat].map(item => {
      const ov = entries[item.id], enType = typeMap[item.type] || item.type;
      if (!ov) return { id: item.id, heading: item.heading, body: item.body, full: item.full, type: enType, _en: false };
      const heading = ov.heading !== undefined ? ov.heading : item.heading;
      const body = ov.body !== undefined ? ov.body : item.body;
      return { id: item.id, heading: heading, body: body, full: body ? (heading + '\n' + body) : heading, type: enType, _en: true };
    });
  }
  _INFO_EN_CACHE = out;
  return out;
}

function setMode(m) {
  MODE = (m === 'info') ? 'info' : 'texte';
  state.cat = 'all'; state.type = 'all'; state.open = null; state.q = '';
  const q = document.getElementById('sram-q'); if (q) q.value = '';
  updateModeButton();
  render();
}
function updateModeButton() {
  const b = document.getElementById('sram-info-btn');
  if (b) {
    const on = (MODE === 'info');
    b.textContent = 'i';
    b.title = on ? 'Zurück zu den Textbausteinen' : 'Information: Leitfaden für Bearbeiter (Portal, Allgemeines, E-Mail-Vorlagen)';
    b.style.background = on ? '#FFFFFF' : 'transparent';
    b.style.color = on ? '#E31836' : '#FFFFFF';
    b.style.fontWeight = on ? '800' : '500';
  }
  const bar = document.getElementById('sram-info-bar');
  if (bar) bar.style.display = (MODE === 'info') ? 'block' : 'none';
}

function getDATA() {
  if (MODE === 'info') return getINFO();
  if (LANG !== 'en') return DATA_DE;
  const d = buildDataEN();
  // __stats soll nicht als Kategorie auftauchen
  const clean = {};
  for (const k of Object.keys(d)) if (k !== '__stats') clean[k] = d[k];
  return clean;
}

function getCATS() { return Object.keys(getDATA()); }

function translationStats() {
  const d = buildDataEN();
  return d.__stats || { translated: 0, total: 0 };
}

function updateLangButtons() {
  ['de', 'en'].forEach(l => {
    const b = document.getElementById('sram-lang-' + l);
    if (!b) return;
    const active = (LANG === l);
    // Aktiv: weisse Taste mit rotem Text. Inaktiv: nur Umriss, gedaempft.
    b.style.background  = active ? '#FFFFFF' : 'transparent';
    b.style.color       = active ? '#E31836' : 'rgba(255,255,255,0.72)';
    b.style.fontWeight  = active ? '800' : '500';
    b.style.border      = active ? '1px solid #FFFFFF' : '1px solid rgba(255,255,255,0.4)';
    b.style.boxShadow   = active ? '0 1px 3px rgba(0,0,0,0.3)' : 'none';
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  const note = document.getElementById('sram-lang-note');
  if (note) {
    if (LANG === 'en') {
      const s = translationStats();
      const missing = s.total - s.translated;
      if (missing > 0) {
        note.style.display = 'block';
        note.innerHTML = 'English mode: <b>' + s.translated + ' of ' + s.total +
          '</b> texts available in English. ' + missing + ' are still being translated ' +
          '&ndash; switch to DE for those. ' +
          '<a href="#" id="sram-show-de" style="color:#7A5B00;text-decoration:underline;">' +
          (SHOW_UNTRANSLATED ? 'Hide German entries' : 'Show German entries too') + '</a>';
        const link = document.getElementById('sram-show-de');
        if (link) {
          link.addEventListener('mousedown', e => e.preventDefault());
          link.addEventListener('click', e => {
            e.preventDefault();
            SHOW_UNTRANSLATED = !SHOW_UNTRANSLATED;
            state.open = null;
            render();
            updateLangButtons();
          });
        }
      } else {
        note.style.display = 'none';
      }
    } else {
      note.style.display = 'none';
    }
  }
}


// ── Cross-frame shared state ───────────────────────
// With @all-frames true, Tampermonkey injects this script into the top page
// AND into every same-origin iframe. We use window.top._sramShared so all
// frame instances share the same lastFocused/pinnedField reference.
// The panel/launcher is created only in the TOP frame.

const IS_TOP_FRAME = (window === window.top);

try {
  if (!window.top._sramShared) window.top._sramShared = { lastFocused: null, pinnedField: null, pinnedMode: null, pinnedLabel: null };
} catch(e) {
  // Cross-origin top frame — shouldn't happen on SAP portal, but handle gracefully
  window._sramShared = { lastFocused: null, pinnedField: null, pinnedMode: null, pinnedLabel: null };
}

function getShared() {
  try { return window.top._sramShared; } catch(e) { return window._sramShared || {}; }
}

// Convenience accessors (so existing code stays readable)
function getLastFocused() { return getShared().lastFocused; }
function getPinnedField()  { return getShared().pinnedField; }
function getPinnedMode()   { return getShared().pinnedMode; }
function setLastFocused(el) { try { window.top._sramShared.lastFocused = el; } catch(e) {} }
function setPinnedField(el) { try { window.top._sramShared.pinnedField = el; } catch(e) {} }
function setPinnedMode(mode) { try { window.top._sramShared.pinnedMode = mode; } catch(e) {} }

// Beschriftung des angepinnten Zielfelds. Ohne sie liess sich beim
// Neuaufbau des Panels nicht rekonstruieren, WELCHER Knopf hervorgehoben
// werden muss - das Feld selbst kennt seine Knopf-Beschriftung nicht.
// Dadurch war nach Schliessen und Oeffnen das Feld noch angepinnt, der
// Knopf aber nicht mehr markiert.
function getPinnedLabel() {
  const l = getShared().pinnedLabel;
  if (l) return l;
  // Nicht im Arbeitsspeicher? Dann aus dem Sitzungsspeicher holen - das ist
  // der Fall nach einem Auftragswechsel oder Neuladen der Seite.
  try { return sessionStorage.getItem('sramPinnedField') || null; } catch (e) { return null; }
}

// Die Anpinnung soll ueber Auftraege hinweg halten, bis "Reset" gedrueckt
// oder der Browser geschlossen wird. Gespeichert wird dabei nur die
// BESCHRIFTUNG, nicht das Feld selbst: ein Auftragswechsel baut die Maske
// neu auf, das alte Feld existiert danach nicht mehr. Beim Oeffnen wird es
// anhand der Beschriftung erneut gesucht.
//
// sessionStorage statt localStorage, weil es genau die gewuenschte
// Lebensdauer hat: ueberlebt Auftragswechsel und Neuladen, verschwindet
// beim Schliessen des Browsers.
function setPinnedLabel(lbl) {
  try { window.top._sramShared.pinnedLabel = lbl; } catch (e) {}
  try {
    // 'Correspondence' wird NICHT dauerhaft gemerkt: dieses Feld existiert nur
    // bei geoeffnetem Write-Message-Dialog, und ein automatisches Oeffnen bei
    // jedem Panel-Aufruf waere aufdringlich.
    if (lbl && lbl !== 'Correspondence') sessionStorage.setItem('sramPinnedField', lbl);
    else sessionStorage.removeItem('sramPinnedField');
  } catch (e) {}
}

// ── Determine if an element is an editable SAP/HTML field ──
function isEditableField(el) {
  if (!el || !el.tagName) return false;
  const tag = el.tagName;
  const type = (el.getAttribute('type') || '').toLowerCase();
  return (
    tag === 'TEXTAREA' ||
    (tag === 'INPUT' && !['button','submit','reset','checkbox','radio','hidden','image','file','range','color'].includes(type)) ||
    el.isContentEditable ||
    el.getAttribute('contenteditable') === 'true' ||
    el.getAttribute('role') === 'textbox' ||
    el.getAttribute('role') === 'textarea' ||
    el.classList.contains('sapMInputBaseInner') ||
    el.classList.contains('sapMTextAreaInner') ||
    el.classList.contains('sapUiRichTextEditor')
  );
}

// ── Core tracker — runs in ALL frames (top + iframes) ──────
function trackIfEditable(el) {
  if (!el) return;
  // Skip our own UI (only present in top frame, but check anyway)
  try {
    const panel = window.top.document.getElementById('sram-panel');
    if (panel && panel.contains(el)) return;
    const launcher = window.top.document.getElementById('sram-launcher');
    if (launcher && launcher.contains(el)) return;
  } catch(e) {}

  let node = el;
  for (let i = 0; i < 5; i++) {
    if (!node || node.nodeType !== 1) break;
    if (isEditableField(node)) {
      setLastFocused(node);
      // If top frame: update hint immediately (don't wait for setInterval)
      if (IS_TOP_FRAME) {
        const hint = document.getElementById('sram-field-name');
        if (hint && !getPinnedField()) {
          const lbl = node.placeholder || node.getAttribute('aria-label') || node.id || node.tagName;
          hint.textContent = '✓ Zielfeld: ' + String(lbl || '?').substring(0, 50) + ' (auto)';
          hint.style.color = '#1D9E75';
        }
      }
      return;
    }
    node = node.parentElement;
  }
}

// Install tracking in THIS frame (both top and iframes run this)
document.addEventListener('mousedown', e => trackIfEditable(e.target), true);
document.addEventListener('focusin',   e => trackIfEditable(e.target), true);

// ── Walk DOM tree to find the SAPUI5 control for an element ──
// Tries sap.ui.getCore() from the element's own window (iframe-aware)
function findSAPControl(el) {
  if (!el) return null;
  const win = (el.ownerDocument && el.ownerDocument.defaultView) || window;
  if (!win.sap || !win.sap.ui || !win.sap.ui.getCore) return null;
  let node = el;
  for (let i = 0; i < 15; i++) {
    if (!node) break;
    if (node.id) {
      try {
        const ctrl = win.sap.ui.getCore().byId(node.id);
        if (ctrl && typeof ctrl.setValue === 'function') return ctrl;
      } catch(e) {}
    }
    node = node.parentElement;
  }
  return null;
}

// ── Collect all documents we can access (main + same-origin iframes) ──
function allDocs() {
  const docs = [document];
  try {
    document.querySelectorAll('iframe').forEach(f => {
      try { if (f.contentDocument) docs.push(f.contentDocument); } catch(e) {}
    });
  } catch(e) {}
  return docs;
}

// ── Field label mappings: German button label → search terms (DE + EN) ──
// Sprachunabhaengige Kennungen der Textfelder.
//
// Der Suchweg ueber die sichtbare Beschriftung funktioniert nur, solange man
// die Uebersetzung kennt. Im italienischen Portal heissen die Felder
// "Promemoria interno", "Nota spedizione" und "Nota testata" - und ein
// Messversuch ueber die umgebende Formularzeile lieferte dort sogar das
// FALSCHE Label ("Destinatario merci", also Warenempfaenger).
//
// Die ID-Endungen sind dagegen in allen Standorten identisch; der
// Sicherungs-Teil arbeitet seit jeher damit und tut das in Deutschland,
// Australien und den USA zuverlaessig. Deshalb wird ab jetzt ZUERST ueber die
// Kennung gesucht und die Beschriftung nur noch als Rueckfall genutzt.
// Damit braucht ein neuer Standort keine uebersetzten Suchbegriffe mehr.
const FIELD_IDS = {
  'Interne Info':      'internalMemoTextArea',
  'Versandinformation':'shipNoteTextArea',
  'Bemerkungen':       'headerNoteTextArea',
};

const FIELD_SEARCH_TERMS = {
  'Interne Info':      ['Interne Info', 'Internal Memo', 'Internal Note'],
  'Versandinformation':['Versandinformation', 'Shipping Note', 'Shipping Info'],
  'Bemerkungen':       ['Bemerkungen', 'Header Note', 'Remarks', 'Notes'],
  // Bewusst OHNE "Message"/"Nachricht" — zu generisch, würde z.B. mit der
  // "New Message:"-Checkbox in den Header Information kollidieren.
  'Correspondence':    ['Correspondence', 'Korrespondenz'],
};

// ── Find a SAP textarea by its visible label text (searches all accessible frames) ──
function findFieldByLabel(labelText) {
  // Weg 1: ueber die sprachunabhaengige Kennung
  const kennung = FIELD_IDS[labelText];
  if (kennung) {
    for (const doc of allDocs()) {
      const treffer = findFieldByIdInDoc(doc, kennung);
      if (treffer) return treffer;
    }
  }

  // Weg 2: ueber die sichtbare Beschriftung - Rueckfall, falls SAP die
  // Kennungen einmal aendert
  const terms = FIELD_SEARCH_TERMS[labelText] || [labelText];
  for (const doc of allDocs()) {
    for (const term of terms) {
      const result = findFieldByLabelInDoc(doc, term);
      if (result) return result;
    }
  }
  return null;
}

// Sucht ein Textfeld ueber die Endung seiner ID. Der View-Praefix wechselt
// (__xmlview0, __xmlview2, ...), deshalb wird nur auf die Endung geprueft.
// SAPUI5 haengt bei Eingabefeldern "-inner" an das eigentliche Element.
function findFieldByIdInDoc(doc, kennung) {
  try {
    const alle = doc.querySelectorAll('textarea, input');
    for (const el of alle) {
      const id = el.id || '';
      if (!id) continue;
      const basis = id.replace(/-inner$/, '');
      if (basis.endsWith('--' + kennung) || basis === kennung) {
        if (isEditableField(el)) return el;
      }
    }
  } catch (e) {}
  return null;
}

function findFieldByLabelInDoc(doc, labelText) {
  const wanted = labelText.trim().toLowerCase();

  // Exakter (nicht Teilstring-)Vergleich, damit z.B. "Message" nicht fälschlich
  // auf ein Label wie "New Message:" anspringt. Ein optionaler Doppelpunkt am
  // Ende des Labels wird toleriert ("Correspondence" == "Correspondence:").
  function labelMatches(text) {
    const norm = text.trim().toLowerCase().replace(/:\s*$/, '').replace(/\*\s*$/, '').trim();
    return norm === wanted;
  }

  // 1. Label elements (SAP and standard)
  const lblSelectors = ['label', '.sapMLabel', '.sapUiFormLabel', '[role="label"]', '.sapMLabelText'];
  for (const sel of lblSelectors) {
    try {
      const lbls = doc.querySelectorAll(sel);
      for (const lbl of lbls) {
        if (labelMatches(lbl.textContent)) {
          const forId = lbl.getAttribute('for') || lbl.getAttribute('labelfor') || lbl.getAttribute('data-for');
          if (forId) {
            const direct = doc.getElementById(forId) || doc.getElementById(forId + '-inner');
            // Nur akzeptieren, wenn es sich wirklich um ein Text-Eingabefeld handelt
            // (keine Checkbox, Radio, etc. — auch wenn das Label zufällig passt)
            if (direct && isEditableField(direct)) return direct;
          }
          const row = lbl.closest('.sapUiFormElement, .sapUiVlt tr, .sapMHBox, .sapMFlexBox, [data-sap-ui]');
          if (row) {
            const inp = row.querySelector('textarea.sapMTextAreaInner, textarea, input.sapMInputBaseInner, input[type="text"]');
            if (inp) return inp;
          }
          // Last resort: next sibling area
          const next = lbl.nextElementSibling;
          if (next) {
            const inp = next.tagName === 'TEXTAREA' || (next.tagName === 'INPUT' && isEditableField(next)) ? next
              : next.querySelector('textarea, input[type="text"]');
            if (inp) return inp;
          }
        }
      }
    } catch(e) {}
  }
  // 2. Placeholder
  try {
    const byPh = doc.querySelector(`textarea[placeholder*="${labelText}"], input[placeholder*="${labelText}"]`);
    if (byPh) return byPh;
  } catch(e) {}
  return null;
}

// ── Correspondence-Feld: Besonderheit ─────────────────────────────
// Das Correspondence-Feld ist standardmäßig geschlossen. Erst ein Klick auf
// "Write Message" öffnet einen DIALOG mit einer neuen, namenlosen Textarea
// (kein Label wie "Correspondence" vorhanden). Deshalb funktioniert die
// normale Label-Suche hier nicht — wir erkennen das neue Feld stattdessen
// per Vorher/Nachher-Vergleich: alle Textareas vor dem Klick merken, dann
// nach dem Öffnen das neu hinzugekommene (sichtbare) Feld verwenden.
// Erkennt den "Write Message"-Button unabhängig von der Portal-Sprache
// (z.B. Englisch: "Write Message", Deutsch: "Nachricht schreiben"/"Nachricht verfassen").
const WRITE_MESSAGE_PATTERNS = [
  /write\s*message/i,
  /nachricht\s*schreiben/i,
  /nachricht\s*verfassen/i,
  /neue\s*nachricht/i,
];

function findWriteMessageButton(doc) {
  // Zuerst ueber die Kennung: Im italienischen Portal heisst der Knopf
  // "Scrivi messaggio", die Textsuche griffe dort nicht.
  try {
    const el = doc.querySelector('[id$="--writeMessageButton"]');
    if (el) return el;
  } catch (e) {}
  try {
    const candidates = doc.querySelectorAll('button, a, span[role="button"], div[role="button"], .sapMBtn, [class*="Btn"]');
    for (const el of candidates) {
      const txt = (el.textContent || '').trim();
      if (txt.length < 60 && WRITE_MESSAGE_PATTERNS.some(re => re.test(txt))) return el;
    }
  } catch(e) {}
  return null;
}

// ── Realistische Klick-Simulation ─────────────────────────────────
// SAPUI5-Buttons (sap.m.Button) reagieren oft nicht auf ein simples
// el.click(), weil ihre "Press"-Logik über eine ganze Sequenz von
// Zeiger-/Maus-Ereignissen ausgelöst wird (pointerdown → mousedown →
// pointerup → mouseup → click), nicht nur über das reine "click"-Event.
// Diese Funktion simuliert diese komplette Abfolge an der exakten
// Bildschirmposition des Elements, damit UI5s Event-Erkennung anspringt.
function simulateRealClick(el) {
  try {
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const view = el.ownerDocument.defaultView || window;
    const base = { bubbles: true, cancelable: true, composed: true, view, clientX: x, clientY: y, button: 0 };

    try { el.focus({ preventScroll: true }); } catch(e) {}

    try { el.dispatchEvent(new PointerEvent('pointerover', { ...base, pointerId: 1, pointerType: 'mouse', isPrimary: true })); } catch(e) {}
    try { el.dispatchEvent(new PointerEvent('pointerenter', { ...base, pointerId: 1, pointerType: 'mouse', isPrimary: true, bubbles: false })); } catch(e) {}
    el.dispatchEvent(new MouseEvent('mouseover', base));
    el.dispatchEvent(new MouseEvent('mouseenter', { ...base, bubbles: false }));
    el.dispatchEvent(new MouseEvent('mousemove', base));

    try { el.dispatchEvent(new PointerEvent('pointerdown', { ...base, pointerId: 1, pointerType: 'mouse', isPrimary: true })); } catch(e) {}
    el.dispatchEvent(new MouseEvent('mousedown', base));

    try { el.dispatchEvent(new PointerEvent('pointerup', { ...base, pointerId: 1, pointerType: 'mouse', isPrimary: true })); } catch(e) {}
    el.dispatchEvent(new MouseEvent('mouseup', base));

    el.dispatchEvent(new MouseEvent('click', base));
  } catch(e) {
    // Letzter Ausweg, falls beim Dispatch etwas schiefging
    try { el.click(); } catch(e2) {}
  }
}

function isVisible(el) {
  if (!el) return false;
  try {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return false;
    const style = (el.ownerDocument.defaultView || window).getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return true;
  } catch(e) { return true; }
}

function isEmptyField(el) {
  try {
    const val = el.value !== undefined ? el.value : el.textContent;
    return !val || !val.trim();
  } catch(e) { return true; }
}

function isOwnUI(el) {
  try {
    const p = window.top.document.getElementById('sram-panel');
    if (p && p.contains(el)) return true;
    const l = window.top.document.getElementById('sram-launcher');
    if (l && l.contains(el)) return true;
  } catch(e) {}
  return false;
}

// Snapshot: Element -> war es zu diesem Zeitpunkt sichtbar?
// (SAPUI5 rendert Dialog-/Popover-Inhalte oft schon vorher unsichtbar im DOM
// vor — sie werden beim Öffnen nur sichtbar gemacht, nicht neu erzeugt.
// Deshalb zählt hier der Sichtbarkeits-Wechsel, nicht nur die reine Existenz.)
function collectFieldVisibility() {
  const map = new Map();
  for (const doc of allDocs()) {
    try {
      doc.querySelectorAll('textarea, [contenteditable="true"]').forEach(el => {
        map.set(el, isVisible(el));
      });
    } catch(e) {}
  }
  return map;
}

function getActiveEditableAcrossFrames() {
  for (const doc of allDocs()) {
    try {
      const act = doc.activeElement;
      if (act && isEditableField(act) && !isOwnUI(act)) return act;
    } catch(e) {}
  }
  return null;
}

// ── Kernlogik: Correspondence-Feld finden bzw. per "Write Message" öffnen ──
// Wiederverwendbar für: (a) den "Korrespondenz"-Button, und (b) automatisch
// beim Einfügen, falls das Feld inzwischen wieder geschlossen wurde.
// onDone(field|null) wird aufgerufen, sobald ein Ergebnis feststeht.
function resolveCorrespondenceField(onDone, onStatus) {
  const say = (txt, color) => { if (onStatus) onStatus(txt, color); };

  // 1. Falls bereits ein passendes, gültiges Feld offen ist
  let field = findFieldByLabel('Correspondence');
  if (field) { onDone(field); return; }

  // Ist das aktuell gepinnte Feld (aus einem vorherigen Öffnen) noch da und sichtbar?
  const current = getPinnedField();
  if (current && getPinnedMode() === 'correspondence') {
    try {
      if (current.isConnected && isVisible(current)) { onDone(current); return; }
    } catch(e) {}
  }

  // 2. Vorher-Snapshot: welche Felder sind gerade sichtbar?
  const before = collectFieldVisibility();

  // 3. "Write Message"-Button suchen und klicken, um den Dialog zu öffnen/zeigen
  let btn = null;
  for (const doc of allDocs()) {
    btn = findWriteMessageButton(doc);
    if (btn) break;
  }
  if (!btn) {
    say('✗ "Write Message"-Button nicht gefunden – bitte Korrespondenz-Tab öffnen', '#C62828');
    onDone(null);
    return;
  }
  say('⏳ Öffne Korrespondenzfeld…', '#B4780D');
  let btnRect = null;
  try { btnRect = btn.getBoundingClientRect(); } catch(e) {}
  try { simulateRealClick(btn); } catch(e) {}

  // 4. Mehrfach mit Verzögerung nach dem Zielfeld suchen. Priorität:
  //    a) das gerade fokussierte Feld (viele SAP-Dialoge fokussieren das Feld automatisch)
  //    b) ein Feld, das von unsichtbar -> sichtbar gewechselt ist (auch neu erzeugte Felder
  //       zählen hier automatisch mit, da sie vorher "nicht sichtbar" waren). Gibt es mehrere
  //       solcher Kandidaten, wird der räumlich nächste zum "Write Message"-Button gewählt.
  //    WICHTIG: kein "irgendein leeres Feld auf der Seite"-Fallback mehr — das hat zuvor
  //    fälschlich bereits vorhandene, leere Felder wie "Internal Memo" oder "Shipping Note"
  //    getroffen, obwohl das Korrespondenz-Popover gar nicht offen war.
  function distanceToBtn(el) {
    if (!btnRect) return 0;
    try {
      const r = el.getBoundingClientRect();
      const ax = r.left + r.width / 2, ay = r.top + r.height / 2;
      const bx = btnRect.left + btnRect.width / 2, by = btnRect.top + btnRect.height / 2;
      return Math.hypot(ax - bx, ay - by);
    } catch(e) { return Infinity; }
  }

  let attempts = 0;
  const tryFind = () => {
    attempts++;

    let target = getActiveEditableAcrossFrames();

    if (!target) {
      const now = collectFieldVisibility();
      const candidates = [];
      for (const [el, visibleNow] of now.entries()) {
        const wasVisible = before.has(el) ? before.get(el) : false;
        if (visibleNow && !wasVisible && !isOwnUI(el)) candidates.push(el);
      }
      if (candidates.length > 1) {
        candidates.sort((a, b) => distanceToBtn(a) - distanceToBtn(b));
      }
      target = candidates.find(isEmptyField) || candidates[0];
    }

    if (target) {
      onDone(target);
    } else if (attempts < 10) {
      setTimeout(tryFind, 300);
    } else {
      say('✗ Korrespondenzfeld nicht gefunden – bitte manuell in das Textfeld klicken', '#C62828');
      onDone(null);
    }
  };
  setTimeout(tryFind, 350);
}

// Wird vom "Korrespondenz"-Button im Zielfeld-Bereich aufgerufen:
// findet/öffnet das Feld und pinnt es dauerhaft als Ziel (Modus "correspondence").
function clickWriteMessageAndPin() {
  const hint = document.getElementById('sram-field-name');
  const setHint = (txt, color) => { if (hint) { hint.textContent = txt; hint.style.color = color; } };

  resolveCorrespondenceField(
    (field) => {
      if (field) {
        setPinnedField(field);
        setPinnedMode('correspondence');
        setPinnedLabel('Correspondence');
        setActiveFieldButton('Correspondence');
        setHint('✓ Zielfeld gesetzt: Correspondence (Write-Message-Dialog)', '#1D9E75');
      }
    },
    setHint
  );
}

// ── Prüfung: ist das Feld überhaupt zur Bearbeitung freigegeben? ──
// Verhindert, dass Texte in gesperrte Felder geschrieben werden,
// solange der Auftrag nicht per "Edit"-Button entsperrt wurde.
const SAP_LOCKED_CLASSES = [
  'sapMInputBaseReadOnly', 'sapMInputBaseDisabled',
  'sapMInputDisabled', 'sapMInputReadOnly',
  'sapMTextAreaReadOnly', 'sapMTextAreaDisabled',
  'sapUiFieldReadOnly', 'sapMInputBaseReadOnlyNoDecoration'
];

function isFieldEditable(el) {
  if (!el) return false;
  if (el.disabled || el.readOnly) return false;
  if (el.getAttribute('aria-disabled') === 'true') return false;
  if (el.getAttribute('aria-readonly') === 'true') return false;

  // SAPUI5-Markierungsklassen entlang der Elternkette prüfen
  let node = el;
  for (let i = 0; i < 6 && node; i++) {
    if (node.classList) {
      for (const cls of SAP_LOCKED_CLASSES) {
        if (node.classList.contains(cls)) return false;
      }
    }
    node = node.parentElement;
  }

  // SAPUI5 Core API: getEditable()/getEnabled()
  const ctrl = findSAPControl(el);
  if (ctrl) {
    try {
      if (typeof ctrl.getEditable === 'function' && ctrl.getEditable() === false) return false;
      if (typeof ctrl.getEnabled === 'function' && ctrl.getEnabled() === false) return false;
    } catch(e) {}
  }

  return true;
}

// ── SAP-kompatible Texteinfügung (APPEND-Modus) ──────────────────
function insertIntoField(text) {
  const el = getPinnedField() || getLastFocused();

  if (!el) {
    navigator.clipboard.writeText(text).catch(() => {});
    return 'clipboard';
  }

  // Feld gesperrt (Auftrag noch nicht per "Edit" freigegeben)? -> nicht schreiben,
  // nur in die Zwischenablage kopieren, damit nichts unbeabsichtigt verändert wird.
  if (!isFieldEditable(el)) {
    navigator.clipboard.writeText(text).catch(() => {});
    return 'locked';
  }

  // Element's own window context (important when element is in an iframe)
  const elWin = (el.ownerDocument && el.ownerDocument.defaultView) || window;

  // ── Helper: liest den aktuellen Feldinhalt ────────────────────
  function getCurrentValue() {
    const ctrl = findSAPControl(el);
    if (ctrl && typeof ctrl.getValue === 'function') return ctrl.getValue() || '';
    if (el.value !== undefined) return el.value || '';
    if (el.isContentEditable || el.getAttribute('contenteditable') === 'true')
      return el.textContent || '';
    return '';
  }

  // ── Helper: vorhandener Inhalt + Zeilenumbruch + neuer Text ───
  function buildNewValue() {
    const current = getCurrentValue();
    return current ? current + '\n' + text : text;
  }

  // Method 0: SAP Core API — most reliable for SAPUI5 controls
  const sapCtrl = findSAPControl(el);
  if (sapCtrl) {
    try {
      const newVal = buildNewValue();
      sapCtrl.setValue(newVal);
      if (typeof sapCtrl.fireChange === 'function') sapCtrl.fireChange({ value: newVal });
      if (typeof sapCtrl.fireLiveChange === 'function') sapCtrl.fireLiveChange({ value: newVal });
      return 'field';
    } catch(e) {}
  }

  // Method 1: execCommand — Cursor ans Ende setzen, dann anhängen
  try {
    el.focus();
    const current = getCurrentValue();
    const insertText = current ? '\n' + text : text;
    // Cursor ans Ende (NICHT alles selektieren)
    if (el.setSelectionRange) {
      el.setSelectionRange(current.length, current.length);
    }
    if (document.execCommand('insertText', false, insertText)) {
      fireSAPEvents(el);
      return 'field';
    }
  } catch(e) {}

  // Method 2: Native setter — type-safe (no more TypeError on wrong prototype)
  try {
    el.focus();
    const newVal = buildNewValue();
    if (el.tagName === 'TEXTAREA') {
      const desc = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
      if (desc && desc.set) desc.set.call(el, newVal);
      else el.value = newVal;
    } else if (el.tagName === 'INPUT') {
      const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      if (desc && desc.set) desc.set.call(el, newVal);
      else el.value = newVal;
    } else if (el.isContentEditable || el.getAttribute('contenteditable') === 'true') {
      el.textContent = newVal;
    } else {
      el.value = newVal;
    }
    fireSAPEvents(el);
    return 'field';
  } catch(e) {}

  // Fallback: clipboard only
  navigator.clipboard.writeText(text).catch(() => {});
  return 'clipboard';
}

function fireSAPEvents(el) {
  try { el.dispatchEvent(new Event('input', { bubbles: true, cancelable: true })); } catch(e) {}
  try { el.dispatchEvent(new Event('change', { bubbles: true, cancelable: true })); } catch(e) {}
  try { el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'a' })); } catch(e) {}
  try { el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'a' })); } catch(e) {}
  // Also try SAP Core API on the element itself (belt + suspenders)
  const ctrl = findSAPControl(el);
  if (ctrl) {
    try {
      const val = el.value !== undefined ? el.value : el.textContent;
      if (typeof ctrl.setValue === 'function') ctrl.setValue(val);
      if (typeof ctrl.fireChange === 'function') ctrl.fireChange({ value: val });
    } catch(e) {}
  }
}

// ── Helpers ───────────────────────────────────────
function esc(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function getItems() {
  let items = state.cat === 'all'
    ? getCATS().flatMap(c => getDATA()[c].map(t => ({...t, _cat: c})))
    : (getDATA()[state.cat] || []).map(t => ({...t, _cat: state.cat}));
  items = enFilter(items);
  if (state.type !== 'all') items = items.filter(t => t.type === state.type);
  if (state.q) {
    const q = state.q.toLowerCase();
    items = items.filter(t =>
      t.heading.toLowerCase().includes(q) || t.body.toLowerCase().includes(q)
    );
  }
  return items;
}

function getTypes() {
  const items = enFilter(state.cat === 'all' ? getCATS().flatMap(c => getDATA()[c]) : (getDATA()[state.cat] || []));
  const seen = {};
  const arr = items.map(t => t.type).filter(t => t && !seen[t] && (seen[t]=1));
  return arr.map((t, i) => ({ t: t, i: i })).sort((a, b) => (typeRank(a.t) - typeRank(b.t)) || (a.i - b.i)).map(o => o.t);
}

// ── Floating launcher button ──────────────────────

function allDocsSafe() { try { return allDocs(); } catch (e) { return [document]; } }

// ── Knopf in die Fussleiste des Auftrags einsetzen ──────────────────
// Die Auftragsmaske hat unten eine sap.m.OverflowToolbar mit der
// ID-Endung "--orderFooter": links "Reset Order", rechts "Hold for
// later" und "Save", dazwischen ein Abstandhalter.
//
// Eingesetzt wird der Knopf als Control in die Aggregation der Leiste,
// nicht als loses HTML-Element im Dokument. Grund: SAPUI5 baut die
// Leiste bei jeder Statusaenderung neu auf - loses HTML waere danach
// weg, ein Control in der Aggregation ueberlebt das.
//
// Position: direkt vor dem Abstandhalter, also links und hinter
// "Reset Order". Der Reset-Knopf ist meist ausgeblendet, aber wenn er
// da ist, soll er zuerst kommen.

// Abstand vom unteren Fensterrand bis zur OBERKANTE der Fussleiste.
//
// Achtung Bezugspunkt: Die Leiste liegt im App-iframe, die Panels liegen
// im Hauptfenster. Die Hoehe der Leiste allein genuegt deshalb NICHT -
// im Test sass der iframe 100 Pixel tiefer und endete 8 Pixel ueber dem
// Fensterrand. Ein Panel mit bottom = Leistenhoehe (40) endete dadurch
// mitten in der Leiste und verdeckte die Knoepfe halb.
// Darum wird die Leistenposition in Fensterkoordinaten umgerechnet.
function footerGap() {
  try {
    const z = findOrderFooter();
    if (!z) return 0;
    const dom = z.tb.getDomRef();
    if (!dom) return 0;
    const r = dom.getBoundingClientRect();
    if (!r.height) return 0;

    // Versatz des iframes im Hauptfenster ermitteln
    let versatz = 0;
    try {
      const w = window.top;
      if (z.w !== w) {
        const rahmen = Array.prototype.find.call(
          w.document.querySelectorAll('iframe'),
          fr => { try { return fr.contentWindow === z.w; } catch (e) { return false; } });
        if (rahmen) versatz = rahmen.getBoundingClientRect().top;
      }
      const oben = versatz + r.top;                  // Oberkante in Fensterkoordinaten
      const abstand = Math.round(w.innerHeight - oben);
      return (abstand > 0 && abstand < w.innerHeight * 0.5) ? abstand : Math.round(r.height);
    } catch (e) { return Math.round(r.height); }
  } catch (e) { return 0; }
}

function findOrderFooter() {
  for (const doc of allDocsSafe()) {
    try {
      const w = doc.defaultView;
      if (!(w && w.sap && w.sap.ui && w.sap.ui.core && w.sap.ui.core.Element)) continue;
      const all = w.sap.ui.core.Element.registry.all();
      for (const id in all) {
        if (!/--orderFooter$/.test(id)) continue;
        const tb = all[id];
        if (tb.getContent && tb.getDomRef && tb.getDomRef()) return { tb: tb, w: w };
      }
    } catch (e) {}
  }
  return null;
}

function footerInsertIndex(tb) {
  const inhalt = tb.getContent() || [];
  for (let i = 0; i < inhalt.length; i++) {
    try { if (/ToolbarSpacer$/.test(inhalt[i].getMetadata().getName())) return i; } catch (e) {}
  }
  return inhalt.length;
}

// Legt einen Knopf in der Leiste an, falls noch keiner mit dieser
// Kennung existiert. Gibt true zurueck, wenn er (jetzt) dort sitzt.
// seite: 'links'  -> vor dem Abstandhalter, also bei "Reset Order"
//        'rechts' -> direkt hinter dem Abstandhalter, also bei "Edit",
//                    "Hold for later" und "Save"
// Der Index wird bei jedem Einfuegen neu ermittelt, weil sich der
// Abstandhalter verschiebt, sobald links ein Knopf dazukommt.
function ensureFooterButton(kennung, beschriftung, beiKlick, seite) {
  const ziel = findOrderFooter();
  if (!ziel) return false;
  const vorhanden = (ziel.tb.getContent() || []).some(c => {
    try { return c.data && c.data('sramTag') === kennung; } catch (e) { return false; }
  });
  if (vorhanden) return true;

  // Bewusst sap.ui.core.HTML und NICHT sap.m.Button:
  // Ein sap.m.Button laesst sich nur ueber Stilregeln umfaerben, und
  // SAPUI5 setzt dabei Groesse und Innenabstaende durch - im ersten
  // Versuch blieb das Logo winzig und der Text klebte am Rand. Mit
  // eigenem HTML sieht der Knopf genauso aus wie der schwebende.
  // Als Control in der Aggregation ueberlebt er trotzdem das
  // Neuzeichnen der Leiste.
  try {
    const stil = 'display:inline-flex;align-items:center;gap:7px;background:#E31836;color:#fff;'
      + 'border:none;border-radius:4px;padding:7px 13px;font-size:12px;font-weight:600;'
      + 'cursor:pointer;font-family:Arial,Helvetica,sans-serif;letter-spacing:0.02em;'
      + 'line-height:1;margin:0 4px;vertical-align:middle;';
    const html = '<button type="button" data-sram-tag="' + kennung + '" style="' + stil + '">'
      + '<img src="data:image/png;base64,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" alt="SRAM" '
      + 'style="height:11px;width:auto;flex-shrink:0;display:block;" />'
      + '<span>' + beschriftung + '</span></button>';

    const ctrl = new ziel.w.sap.ui.core.HTML({ content: html });
    ctrl.data('sramTag', kennung);
    ctrl.attachEvent('afterRendering', function () {
      try {
        const dom = ctrl.getDomRef();
        const b = (dom && dom.tagName === 'BUTTON') ? dom
                : (dom && dom.querySelector ? dom.querySelector('button') : null);
        if (!b || b.dataset.sramWired) return;
        b.dataset.sramWired = '1';
        ['mousedown', 'pointerdown', 'touchstart'].forEach(ev =>
          b.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'mousedown') e.preventDefault(); }));
        b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); beiKlick(); });
      } catch (e) {}
    });

    const pos = footerInsertIndex(ziel.tb) + (seite === 'rechts' ? 1 : 0);
    ziel.tb.insertContent(ctrl, pos);
    return true;
  } catch (e) { return false; }
}

function createLauncher() {
  const existing = document.getElementById('sram-launcher');
  if (existing) {
    if (existing.dataset && existing.dataset.sramBuild === SCRIPT_VERSION) return; // eigene Instanz
    // Knopf einer aelteren Version -> entfernen und uebernehmen
    try {
      existing.remove();
      const oldPanel = document.getElementById('sram-panel'); if (oldPanel) oldPanel.remove();
      const oldTip = document.getElementById('sram-tooltip'); if (oldTip) oldTip.remove();
      panel = null;
      log('Aeltere Version im Tab erkannt und ersetzt.');
    } catch (e) {}
  }
  const btn = document.createElement('button');
  btn.id = 'sram-launcher';
  btn.dataset.sramBuild = SCRIPT_VERSION;
  btn.innerHTML = '<img src="data:image/png;base64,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" alt="SRAM" style="height:11px;width:auto;flex-shrink:0;display:block;" />' +
    '<span>Texte</span>';
  btn.style.cssText = 'position:fixed;bottom:80px;right:20px;z-index:2147483000;background:#E31836;color:#fff;border:none;border-radius:4px;display:flex;align-items:center;gap:7px;padding:8px 13px;font-size:12px;font-weight:600;cursor:pointer;font-family:Arial,Helvetica,sans-serif;box-shadow:0 3px 14px rgba(0,0,0,0.28);letter-spacing:0.02em;';

  // CRITICAL: prevent mousedown so SAP field keeps focus, and stop it from bubbling
  // to document (siehe Erklärung im Panel-Handler weiter unten)
  ['mousedown', 'pointerdown', 'touchstart'].forEach(evtName => {
    btn.addEventListener(evtName, e => {
      e.stopPropagation();
      if (evtName === 'mousedown') e.preventDefault();
    });
  });
  btn.addEventListener('click', togglePanel);
  document.body.appendChild(btn);
}

// ── Panel ─────────────────────────────────────────
let panel = null;

// ── Update-Check: Version vergleichen und Skript abrufen ─────────
function compareVersions(a, b) {
  const pa = String(a).split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const na = pa[i] || 0, nb = pb[i] || 0;
    if (na > nb) return 1;
    if (na < nb) return -1;
  }
  return 0;
}

function checkForUpdate(onResult) {
  console.log('[SRAM Update-Check] Starte Prüfung. URL:', UPDATE_CHECK_URL);
  fetch(UPDATE_CHECK_URL, { cache: 'no-store' })
    .then(response => {
      console.log('[SRAM Update-Check] Antwort erhalten. Status:', response.status);
      if (!response.ok) {
        console.warn('[SRAM Update-Check] Kein OK-Status – Abbruch.');
        onResult(null);
        return null;
      }
      return response.text();
    })
    .then(text => {
      if (text == null) return; // bereits oben abgebrochen
      console.log('[SRAM Update-Check] Antwort-Länge:', text.length, 'Zeichen');
      const m = text.match(/@version\s+([0-9]+(?:\.[0-9]+)*)/);
      if (!m) {
        console.warn('[SRAM Update-Check] Keine @version-Zeile in der Antwort gefunden.');
        onResult(null);
        return;
      }
      console.log('[SRAM Update-Check] Gefundene Remote-Version:', m[1], '| Eigene Version:', SCRIPT_VERSION);
      if (m[1] && compareVersions(m[1], SCRIPT_VERSION) > 0) {
        onResult(m[1]);
      } else {
        onResult(null);
      }
    })
    .catch(err => {
      console.error('[SRAM Update-Check] Netzwerk-/Fetch-Fehler:', err);
      onResult(null);
    });
}

// Panel schliessen und dabei die Filter zuruecksetzen.
//
// Vorher blieb ein Suchbegriff im Zustand stehen, waehrend das Suchfeld
// beim naechsten Oeffnen leer gerendert wurde: die Liste war gefiltert,
// ohne dass man den Grund sehen konnte. Beide Schliesswege (X-Knopf und
// Umschalten ueber den Launcher) laufen jetzt hierdurch, damit sie sich
// nicht unterschiedlich verhalten.
function closePanel() {
  state.q = '';
  if (!merkenAn()) { state.cat = 'all'; state.type = 'all'; }
  state.open = null;
  hideTooltip();
  if (panel) { panel.remove(); panel = null; }
}

function togglePanel() {
  if (document.getElementById('sram-panel')) { closePanel(); return; }
  buildPanel();
}

// ── Zielfeld-Buttons: aktiven Zustand markieren/zurücksetzen ──────
function clearActiveFieldButtons() {
  if (!panel) return;
  panel.querySelectorAll('.sram-fld-btn').forEach(b => {
    b.style.background = '#FFFFFF';
    b.style.borderColor = '#D0D0D0';
    b.style.color = '#454545';
  });
}

function setActiveFieldButton(lbl) {
  if (!panel) return;
  clearActiveFieldButtons();
  const btn = panel.querySelector(`.sram-fld-btn[data-lbl="${lbl}"]`);
  if (btn) {
    btn.style.background = '#E31836';
    btn.style.borderColor = '#E31836';
    btn.style.color = '#FFFFFF';
  }
}

function buildPanel() {
  ladeAuswahl();
  if (panel) panel.remove();
  panel = document.createElement('div');
  panel.id = 'sram-panel';
  panel.style.cssText = 'position:fixed;top:0;right:0;bottom:0;width:440px;background:#FFFFFF;border-left:3px solid #E31836;border-bottom:3px solid #E31836;border-radius:8px 0 0 8px;overflow:hidden;z-index:2147483647;display:flex;flex-direction:column;font-family:Arial,Helvetica,sans-serif;font-size:13px;box-shadow:-6px 0 24px rgba(0,0,0,0.18);color:#312929;';

  // CRITICAL: prevent all mousedown events inside panel from stealing focus from SAP fields
  // UND: verhindern, dass Klicks im Panel bis zum document durchbubbeln.
  // Grund: SAPUI5-Popover (z.B. das "Write Message"-Popup) schließen sich automatisch,
  // sobald sie ein "Klick außerhalb" erkennen — was sie über einen document-weiten
  // mousedown/pointerdown-Listener tun. Ohne stopPropagation() würde jeder Klick auf
  // unser Panel das Popover schließen, bevor der Text eingefügt werden kann.
  ['mousedown', 'pointerdown', 'touchstart'].forEach(evtName => {
    panel.addEventListener(evtName, e => {
      e.stopPropagation();
      if (evtName !== 'mousedown') return;
      // Ausnahme: Suchfeld und die Textvorschau sollen normal funktionieren
      // (Vorschau = manuelles Markieren/Kopieren einzelner Textstellen per Maus)
      if (e.target.id === 'sram-q') return;
      if (e.target.closest && e.target.closest('.sram-preview-text')) return;
      e.preventDefault();
    });
  });

  panel.innerHTML = `
    <div style="padding:12px 14px;background:#E31836;border-bottom:1px solid #B2132B;display:flex;align-items:center;gap:10px;flex-shrink:0;">
      <img src="data:image/png;base64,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" alt="SRAM" style="height:15px;width:auto;flex-shrink:0;display:block;" />
      <span style="font-size:13px;font-weight:600;color:#FFFFFF;flex:1;">Lieferschein Texte</span>
      <button id="sram-info-btn" title="Leitfaden für Bearbeiter: Portal, Allgemeines, E-Mail-Vorlagen" style="border:1.5px solid rgba(255,255,255,0.8);border-radius:50%;cursor:pointer;font-size:13px;font-weight:700;font-style:italic;width:22px;height:22px;padding:0;line-height:19px;text-align:center;margin-right:8px;flex-shrink:0;font-family:Georgia,'Times New Roman',serif;background:transparent;color:#FFFFFF;">i</button><button id="sram-lang-de" title="Deutsch" style="border:none;border-radius:3px;cursor:pointer;font-size:10.5px;padding:3px 7px;margin-right:3px;font-family:Arial,Helvetica,sans-serif;">DE</button><button id="sram-lang-en" title="English" style="border:none;border-radius:3px;cursor:pointer;font-size:10.5px;padding:3px 7px;margin-right:6px;font-family:Arial,Helvetica,sans-serif;">EN</button><button id="sram-x" style="background:none;border:none;color:#FFFFFF;cursor:pointer;font-size:18px;padding:0 4px;line-height:1;opacity:0.9;">✕</button>
    </div>
    <div id="sram-update-banner" style="display:none;padding:8px 14px;background:#FFF4D6;border-bottom:1px solid #E8D9A6;font-size:11.5px;flex-shrink:0;color:#7A5B00;line-height:1.4;"></div>
    <div id="sram-info-bar" style="display:none;padding:7px 14px;background:#EAF2FA;border-bottom:1px solid #C9DBEC;font-size:10.5px;color:#1F5F99;line-height:1.4;flex-shrink:0;"><b>Information</b> – Leitfaden für Bearbeiter. Diese Texte gehören nicht in SSP und werden nicht eingefügt; zum Mitnehmen gibt es „Kopieren".</div>
    <div id="sram-lang-note" style="display:none;padding:7px 14px;background:#FFF8E1;border-bottom:1px solid #F0E3B0;font-size:10.5px;color:#7A5B00;line-height:1.4;flex-shrink:0;"></div>
    <div style="padding:10px 14px;background:#FFFFFF;border-bottom:1px solid #E5E5E5;flex-shrink:0;">
      <input id="sram-q" type="text" placeholder="Suchen… / Search…" autocomplete="off" style="width:100%;padding:8px 10px;background:#F7F7F7;border:1px solid #D0D0D0;border-radius:4px;color:#312929;font-size:13px;outline:none;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;" />
    </div>
    <div style="padding:8px 14px;background:#F7F7F7;border-bottom:1px solid #E5E5E5;flex-shrink:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
      <!-- Zwei Zeilen: oben Beschriftung und Hinweis, unten die Knoepfe.
           Reset steht am rechten Rand der Knopfzeile - es gehoert zur Auswahl,
           hebt sich durch den Abstand aber von den Feldknoepfen ab. -->
      <span style="font-size:10px;color:#6B6B6B;font-weight:700;letter-spacing:0.04em;">ZIELFELD</span>
      <span style="font-size:10px;color:#9A9A9A;">bleibt angepinnt, auch über Aufträge hinweg</span>
      <div style="flex-basis:100%;height:0;"></div>
      <button class="sram-fld-btn" data-lbl="Interne Info" style="padding:4px 9px;border-radius:3px;border:1px solid #D0D0D0;background:#FFFFFF;color:#454545;font-size:11px;cursor:pointer;font-family:Arial,Helvetica,sans-serif;">Interne Info</button>
      <button class="sram-fld-btn" data-lbl="Versandinformation" style="padding:4px 9px;border-radius:3px;border:1px solid #D0D0D0;background:#FFFFFF;color:#454545;font-size:11px;cursor:pointer;font-family:Arial,Helvetica,sans-serif;">Versandinformation</button>
      <button class="sram-fld-btn" data-lbl="Bemerkungen" style="padding:4px 9px;border-radius:3px;border:1px solid #D0D0D0;background:#FFFFFF;color:#454545;font-size:11px;cursor:pointer;font-family:Arial,Helvetica,sans-serif;">Bemerkungen</button>
      <span style="width:1px;height:16px;align-self:center;background:#E2E2E2;margin:0 5px;"></span>
      <button id="sram-fld-auto" style="padding:4px 9px;border-radius:3px;border:1px solid #D0D0D0;background:#FFFFFF;color:#8A8A8A;font-size:10px;cursor:pointer;font-family:Arial,Helvetica,sans-serif;transition:background 140ms,color 140ms,border-color 140ms;" title="Anpinnung aufheben – danach wird das Zielfeld wieder automatisch erkannt">Reset</button>
      <!-- Waagerechte Linie trennt die dauerhaft anpinnbaren Felder von der
           Korrespondenz: die oeffnet einen Dialog und gilt nur in der
           aktuellen Maske, wird also nicht ueber Auftraege hinweg gemerkt. -->
      <div style="flex-basis:100%;height:1px;background:#E2E2E2;margin:7px 0 2px;"></div>
      <button class="sram-fld-btn" data-lbl="Correspondence" style="padding:4px 9px;border-radius:3px;border:1px solid #D0D0D0;background:#FFFFFF;color:#454545;font-size:11px;cursor:pointer;font-family:Arial,Helvetica,sans-serif;" title="Öffnet den Write-Message-Dialog. Gilt nur für diesen Auftrag und wird nicht dauerhaft angepinnt.">Korrespondenz</button>
    </div>
    <div id="sram-field-hint" style="padding:6px 14px;background:#FFFBEA;border-bottom:1px solid #E5E5E5;font-size:10.5px;flex-shrink:0;display:flex;align-items:center;gap:6px;">
      <span id="sram-field-name" style="color:#B4780D;">⚠ Kein Feld gewählt – Zielfeld-Button klicken oder Textfeld im Portal anklicken</span>
    </div>
    <div id="sram-cats" style="display:flex;flex-wrap:wrap;gap:5px;padding:10px 14px;border-bottom:1px solid #E5E5E5;flex-shrink:0;background:#FFFFFF;"></div>
    <div id="sram-types" style="display:flex;flex-wrap:wrap;gap:4px;padding:8px 14px;border-bottom:1px solid #E5E5E5;flex-shrink:0;background:#F7F7F7;"></div>
    <div id="sram-results" style="flex:1;overflow-y:auto;padding:10px;background:#FFFFFF;"></div>
  `;

  document.body.appendChild(panel);
  baueAnsichtsleiste();
  // Oberhalb der Fussleiste enden, damit die Knoepfe sichtbar bleiben
  try { panel.style.bottom = (footerGap() + 10) + 'px'; } catch (e) {}

  // Angepinntes Zielfeld wiederherstellen - auch ueber Auftraege hinweg.
  //
  // Reihenfolge: Ist das gemerkte Feld noch im Dokument, wird es behalten.
  // Sonst wird es anhand der gespeicherten Beschriftung neu gesucht; das
  // greift nach einem Auftragswechsel, wo das alte Feld nicht mehr
  // existiert. Wird nichts gefunden (etwa auf der Startseite), bleibt die
  // Beschriftung gespeichert und der Knopf trotzdem markiert - beim
  // naechsten Auftrag ist das Feld dann wieder da.
  try {
    const lbl = getPinnedLabel();
    if (lbl) {
      const pinned = getPinnedField();
      let nochDa = false;
      try { nochDa = !!(pinned && pinned.isConnected); } catch (e) {}
      if (!nochDa) {
        let neu = null;
        try { neu = findFieldByLabel(lbl); } catch (e) {}
        if (neu) { setPinnedField(neu); setPinnedMode(null); }
        else { setPinnedField(null); }
      }
      setActiveFieldButton(lbl);
      // Hinweiszeile selbst setzen - eine zentrale Funktion dafuer gibt es nicht
      const hint = document.getElementById('sram-field-name');
      if (hint) {
        if (getPinnedField()) {
          hint.textContent = '\u2713 Zielfeld: ' + lbl + ' (angepinnt)';
          hint.style.color = '#1D9E75';
        } else {
          hint.textContent = '\u2713 Zielfeld: ' + lbl + ' \u2013 wird im Auftrag gesucht';
          hint.style.color = '#B4780D';
        }
      }
    }
  } catch (e) {}

  document.getElementById('sram-x').addEventListener('click', closePanel);
  document.getElementById('sram-results').addEventListener('scroll', hideTooltip);

  // Sprachschalter
  ['de', 'en'].forEach(l => {
    const b = document.getElementById('sram-lang-' + l);
    if (!b) return;
    ['mousedown', 'pointerdown', 'touchstart'].forEach(ev =>
      b.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'mousedown') e.preventDefault(); }));
    b.addEventListener('click', () => setLang(l));
  });
  updateLangButtons();
  (function () {
    const ib = document.getElementById('sram-info-btn');
    if (!ib) return;
    ['mousedown', 'pointerdown', 'touchstart'].forEach(ev =>
      ib.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'mousedown') e.preventDefault(); }));
    ib.addEventListener('click', () => setMode(MODE === 'info' ? 'texte' : 'info'));
    updateModeButton();
  })();

  // Beim Öffnen einmalig prüfen, ob eine neuere Version verfügbar ist
  checkForUpdate((newerVersion) => {
    if (!newerVersion) return;
    const banner = document.getElementById('sram-update-banner');
    if (!banner) return;
    banner.style.display = 'block';
    banner.innerHTML = `🔔 Version <strong>${esc(newerVersion)}</strong> ist verfügbar (installiert: ${esc(SCRIPT_VERSION)}). Sie wird automatisch installiert, meist innerhalb eines Tages – danach die Portalseite neu laden. <a href="${esc(UPDATE_CHECK_URL)}" target="_blank" style="color:#7A5B00;text-decoration:underline;">Sofort holen</a>, wenn es schneller gehen soll.`;
  });

  document.getElementById('sram-q').addEventListener('input', e => {
    state.q = e.target.value.trim();
    state.open = null;
    renderResults();
  });

  // Zielfeld pinning buttons
  panel.querySelectorAll('.sram-fld-btn').forEach(btn => {
    btn.addEventListener('mousedown', e => e.preventDefault());
    btn.addEventListener('click', () => {
      const lbl = btn.getAttribute('data-lbl');

      // Sonderfall Correspondence: Feld muss ggf. erst per "Write Message" geöffnet werden
      if (lbl === 'Correspondence') {
        clickWriteMessageAndPin();
        return;
      }

      const found = findFieldByLabel(lbl);
      if (found) {
        setPinnedField(found);
        setPinnedMode(null);
        setPinnedLabel(lbl);
        setActiveFieldButton(lbl);
        const hint = document.getElementById('sram-field-name');
        if (hint) { hint.textContent = '✓ Zielfeld gesetzt: ' + lbl; hint.style.color = '#1D9E75'; }
      } else {
        const hint = document.getElementById('sram-field-name');
        if (hint) { hint.textContent = '✗ Feld "' + lbl + '" nicht gefunden – Textfeld im Portal öffnen'; hint.style.color = '#C62828'; }
      }
    });
  });

  document.getElementById('sram-fld-auto').addEventListener('mousedown', e => e.preventDefault());
  document.getElementById('sram-fld-auto').addEventListener('click', () => {
    setPinnedField(null);
    setPinnedMode(null);
    setPinnedLabel(null);
    clearActiveFieldButtons();
    const hint = document.getElementById('sram-field-name');
    if (hint) { hint.textContent = '↺ Zurückgesetzt – automatische Erkennung aktiv'; hint.style.color = '#6B6B6B'; }

    // Kurz rot aufleuchten. Ohne Rueckmeldung war nicht erkennbar, ob der
    // Klick angekommen ist - die Knopf-Markierungen verschwinden ja, und
    // wenn vorher keine gesetzt war, aendert sich sichtbar gar nichts.
    const b = document.getElementById('sram-fld-auto');
    if (b) {
      b.style.background = '#E31836';
      b.style.borderColor = '#E31836';
      b.style.color = '#FFFFFF';
      setTimeout(() => {
        b.style.background = '#FFFFFF';
        b.style.borderColor = '#D0D0D0';
        b.style.color = '#8A8A8A';
      }, 420);
    }
  });

  // Live hint: show current target field
  setInterval(() => {
    const hint = document.getElementById('sram-field-name');
    if (!hint) return;
    const pinned = getPinnedField();
    const auto   = getLastFocused();
    const active = pinned || auto;
    if (active) {
      try {
        const lbl = active.placeholder ||
          active.getAttribute('aria-label') ||
          (active.getAttribute('aria-labelledby') && (active.ownerDocument.getElementById(active.getAttribute('aria-labelledby')) || {}).textContent) ||
          active.name || active.id || active.tagName.toLowerCase();
        const locked = !isFieldEditable(active);
        if (locked) {
          hint.textContent = '🔒 Zielfeld: ' + String(lbl || '?').substring(0, 50) + ' – gesperrt, erst "Edit" klicken';
          hint.style.color = '#C62828';
        } else {
          hint.textContent = '✓ Zielfeld: ' + String(lbl || '?').substring(0, 50) + (pinned ? ' (gesetzt)' : ' (auto)');
          hint.style.color = '#1D9E75';
        }
      } catch(e) {
        hint.textContent = '✓ Zielfeld erkannt (iframe)';
        hint.style.color = '#1D9E75';
      }
    } else {
      hint.textContent = '⚠ Kein Feld gewählt – Zielfeld-Button klicken oder Textfeld im Portal anklicken';
      hint.style.color = '#B4780D';
    }
  }, 500);

  render();
}

function pill(label, active, cb, small, color, tint) {
  const b = document.createElement('button');
  b.textContent = label;
  if (color) {
    // Farbige Knoepfe: inaktiv getoent mit farbigem Rand, aktiv voll gefuellt
    b.style.cssText = `padding:${small?'3px 8px':'5px 11px'};border-radius:3px;border:1px solid ${color};border-left-width:4px;background:${active?color:(tint||'#FFFFFF')};color:${active?'#FFFFFF':'#312929'};font-size:${small?'10px':'11px'};cursor:pointer;white-space:nowrap;font-family:Arial,Helvetica,sans-serif;font-weight:${active?'700':'500'};`;
    b.addEventListener('mousedown', e => e.preventDefault());
    b.addEventListener('click', cb);
    return b;
  }
  b.style.cssText = `padding:${small?'3px 8px':'5px 11px'};border-radius:3px;border:1px solid ${active?'#E31836':'#D0D0D0'};background:${active?'#E31836':'#FFFFFF'};color:${active?'#FFFFFF':'#454545'};font-size:${small?'10px':'11px'};cursor:pointer;white-space:nowrap;font-family:Arial,Helvetica,sans-serif;font-weight:${active?'600':'400'};`;
  // CRITICAL: prevent mousedown so SAP field keeps focus when clicking filters
  b.addEventListener('mousedown', e => e.preventDefault());
  b.addEventListener('click', cb);
  return b;
}

function renderCats() {
  const c = document.getElementById('sram-cats'); if (!c) return;
  c.innerHTML = '';
  c.appendChild(pill(t('all'), state.cat==='all', ()=>{ state.cat='all'; state.type='all'; speichereAuswahl(); render(); }));
  getCATS().forEach(cat => c.appendChild(pill(cat, state.cat===cat, ()=>{ state.cat=cat; state.type='all'; speichereAuswahl(); render(); }, true, catColor(cat))));
}

function renderTypes() {
  const c = document.getElementById('sram-types'); if (!c) return;
  c.innerHTML = '';
  const types = getTypes(); if (!types.length) return;
  c.appendChild(pill(t('allTypes'), state.type==='all', ()=>{ state.type='all'; speichereAuswahl(); render(); }, true));
  types.forEach(tp => { const st = typeStyle(tp); c.appendChild(pill(tp, state.type===tp, ()=>{ state.type=tp; speichereAuswahl(); render(); }, true, st ? st.fg : null, st ? st.bg : null)); });
}

// ── Tooltip für abgeschnittene Überschriften ──────
function ensureTooltip() {
  let tip = document.getElementById('sram-tooltip');
  if (!tip) {
    tip = document.createElement('div');
    tip.id = 'sram-tooltip';
    tip.style.cssText = 'position:fixed;z-index:2147483647;background:#312929;color:#FFFFFF;padding:7px 11px;border-radius:4px;font-size:12px;font-family:Arial,Helvetica,sans-serif;max-width:340px;box-shadow:0 4px 16px rgba(0,0,0,0.28);pointer-events:none;display:none;line-height:1.45;white-space:normal;word-break:break-word;';
    document.body.appendChild(tip);
  }
  return tip;
}

function showTooltip(el, text) {
  const tip = ensureTooltip();
  tip.textContent = text;
  tip.style.display = 'block';
  const rect = el.getBoundingClientRect();
  let top = rect.top - tip.offsetHeight - 8;
  if (top < 4) top = rect.bottom + 8; // nicht genug Platz oben -> unterhalb anzeigen
  let left = rect.left;
  const maxLeft = window.innerWidth - tip.offsetWidth - 8;
  if (left > maxLeft) left = Math.max(4, maxLeft);
  tip.style.top = top + 'px';
  tip.style.left = left + 'px';
}

function hideTooltip() {
  const tip = document.getElementById('sram-tooltip');
  if (tip) tip.style.display = 'none';
}

function renderResults() {
  const c = document.getElementById('sram-results'); if (!c) return;
  hideTooltip();
  c.innerHTML = '';
  const items = getItems();
  if (!items.length) {
    c.innerHTML = '<div style="color:#8A8A8A;text-align:center;padding:40px;font-size:12px;">Keine Texte gefunden</div>';
    return;
  }
  let lastGroup = null;
  items.forEach(item => {
    const isOpen = state.open === item.id;
    const tst = typeStyle(item.type);
    const cc = catColor(item._cat);
    // Gruppenkopf, sobald sich Baugruppe oder Typ aendert
    const grp = (state.cat === 'all' ? item._cat + '|' : '') + item.type;
    if (grp !== lastGroup && state.type === 'all') {
      lastGroup = grp;
      const gh = document.createElement('div');
      gh.style.cssText = `margin:${c.children.length ? '12px' : '0'} 0 5px;padding:4px 9px;border-radius:3px;font-size:10px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;font-family:Arial,Helvetica,sans-serif;background:${tst ? tst.bg : '#F0F0F0'};color:${tst ? tst.fg : '#666'};border-left:4px solid ${tst ? tst.bar : '#C8C8C8'};`;
      gh.textContent = (state.cat === 'all' ? item._cat + ' · ' : '') + (item.type || '');
      c.appendChild(gh);
    }
    const card = document.createElement('div');
    card.style.cssText = `background:#FFFFFF;border:1px solid ${isOpen?(cc||'#E31836'):'#E5E5E5'};border-left:4px solid ${cc || (tst ? tst.bar : '#D0D0D0')};border-radius:4px;margin-bottom:6px;overflow:hidden;`;

    const hdr = document.createElement('div');
    hdr.style.cssText = 'padding:9px 11px;cursor:pointer;display:flex;align-items:center;gap:8px;user-select:none;background:' + (tst ? tst.bg : '#FAFAFA') + ';';
    hdr.innerHTML = `<span style="font-size:9px;text-transform:uppercase;letter-spacing:0.05em;color:${tst ? tst.fg : '#8A8A8A'};font-family:Arial,Helvetica,sans-serif;white-space:nowrap;flex-shrink:0;">${esc(item.type||'')}</span>${(LANG === 'en' && item._en === false) ? '<span title="Noch nicht \u00fcbersetzt / not yet translated" style="font-size:8.5px;font-weight:700;letter-spacing:0.04em;background:#E8E8E8;color:#7A7A7A;border-radius:2px;padding:1px 4px;flex-shrink:0;">DE</span>' : ''}<span class="sram-item-heading" style="font-size:12.5px;font-weight:600;color:#312929;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(item.heading)}</span><span style="color:#B0B0B0;font-size:11px;">${isOpen?'▲':'▼'}</span>`;
    hdr.addEventListener('mousedown', e => e.preventDefault());
    hdr.addEventListener('click', () => { state.open = isOpen ? null : item.id; renderResults(); });
    const headingSpan = hdr.querySelector('.sram-item-heading');
    if (headingSpan) {
      headingSpan.addEventListener('mouseenter', () => {
        // Nur anzeigen, wenn der Text tatsächlich abgeschnitten ist
        if (headingSpan.scrollWidth > headingSpan.clientWidth) {
          showTooltip(headingSpan, item.heading);
        }
      });
      headingSpan.addEventListener('mouseleave', hideTooltip);
    }
    card.appendChild(hdr);

    if (isOpen) {
      const body = document.createElement('div');
      body.style.cssText = 'padding:0 11px 11px;border-top:1px solid #E5E5E5;background:#FFFFFF;';
      // Überschrift steht bereits als Kartentitel oben – hier nur den reinen Textinhalt
      // (Fallback auf "full", falls der Eintrag keinen separaten Body-Text hat)
      const rawText = (item.body && item.body.trim()) ? item.body : item.full;
      // Eingefuegt und kopiert wird nur der Kundentext, ohne die roten Bearbeiterhinweise
      const textOnly = stripInternal(rawText);

      const pre = document.createElement('div');
      pre.className = 'sram-preview-text sram-pre';
      pre.style.cssText = 'margin:9px 0;font-size:11.5px;line-height:1.65;color:#454545;white-space:pre-wrap;word-break:break-word;max-height:220px;overflow-y:auto;background:#F7F7F7;padding:10px;border:1px solid #E5E5E5;border-radius:3px;user-select:text;cursor:text;';
      if (hasInternal(rawText)) {
        // Rot = nur fuer den Bearbeiter. Wird nicht eingefuegt.
        rawText.split(/(⟦[\s\S]*?⟧)/).forEach(part => {
          if (!part) return;
          const sp = document.createElement('span');
          if (part.charAt(0) === INT_OPEN) { sp.textContent = part.slice(1, -1); sp.style.cssText = 'color:#D00000;font-weight:600;'; }
          else sp.textContent = part;
          pre.appendChild(sp);
        });
      } else pre.textContent = rawText;

      const actions = document.createElement('div');
      actions.style.cssText = 'display:flex;gap:6px;margin-top:9px;';

      const btnInsert = document.createElement('button');
      btnInsert.innerHTML = '↳ In Feld einfügen';
      btnInsert.style.cssText = 'flex:1;padding:9px 12px;background:#E31836;color:#fff;border:none;border-radius:4px;font-size:12px;font-weight:600;cursor:pointer;font-family:Arial,Helvetica,sans-serif;';
      btnInsert.addEventListener('mousedown', e => e.preventDefault()); // Keep SAP field focused

      function showInsertResult(mode) {
        if (mode === 'field') {
          btnInsert.textContent = '✓ Eingefügt!';
          btnInsert.style.background = '#1D9E75';
          zaehle('text');            // nur bei hinterlegter Anmeldung
        } else if (mode === 'locked') {
          btnInsert.textContent = '🔒 Feld gesperrt – erst "Edit" klicken (kopiert)';
          btnInsert.style.background = '#C62828';
        } else if (mode === 'notfound') {
          btnInsert.textContent = '✗ Korrespondenzfeld nicht gefunden (kopiert)';
          btnInsert.style.background = '#C62828';
        } else {
          btnInsert.textContent = '✓ In Zwischenablage (Strg+V)';
          btnInsert.style.background = '#B4780D';
        }
        setTimeout(() => { btnInsert.innerHTML = '↳ In Feld einfügen'; btnInsert.style.background = '#E31836'; }, 3500);
      }

      btnInsert.addEventListener('click', () => {
        // Sonderfall Correspondence: "Write Message" automatisch (neu) öffnen,
        // falls das Feld nicht mehr vorhanden/sichtbar ist (z.B. Popover zwischenzeitlich geschlossen)
        if (getPinnedMode() === 'correspondence') {
          btnInsert.textContent = '⏳ Öffne Korrespondenzfeld…';
          btnInsert.style.background = '#B4780D';
          resolveCorrespondenceField((field) => {
            if (field) {
              setPinnedField(field);
              const mode = insertIntoField(textOnly);
              showInsertResult(mode);
            } else {
              navigator.clipboard.writeText(textOnly).catch(() => {});
              showInsertResult('notfound');
            }
          });
          return;
        }

        const mode = insertIntoField(textOnly);
        showInsertResult(mode);
      });

      const btnCopy = document.createElement('button');
      btnCopy.textContent = 'Kopieren';
      btnCopy.style.cssText = 'padding:9px 12px;background:#FFFFFF;color:#454545;border:1px solid #D0D0D0;border-radius:4px;font-size:12px;cursor:pointer;font-family:Arial,Helvetica,sans-serif;';
      btnCopy.addEventListener('mousedown', e => e.preventDefault());
      btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(textOnly);
        btnCopy.textContent = '✓ Kopiert';
        setTimeout(() => { btnCopy.textContent = 'Kopieren'; }, 2000);
      });

      if (MODE !== 'info') actions.appendChild(btnInsert);
      actions.appendChild(btnCopy);
      body.appendChild(pre);
      if (hasInternal(rawText)) {
        const legend = document.createElement('div');
        legend.style.cssText = 'font-size:10.5px;color:#D00000;margin:-3px 0 4px;';
        legend.textContent = 'Rot = nur für den Bearbeiter – wird nicht eingefügt oder kopiert.';
        body.appendChild(legend);
      }
      body.appendChild(actions);
      card.appendChild(body);
    }
    c.appendChild(card);
  });
}

function render() { renderCats(); renderTypes(); renderResults(); }

// Only create the launcher/panel in the TOP frame.
// iframe instances of this script only do focus tracking (above).
// Die Textbausteine werden nur INNERHALB eines Auftrags gebraucht.
// Deshalb erscheint der Knopf ausschliesslich in der Fussleiste der
// Auftragsmaske - ausserhalb gibt es ihn nicht. Das Portal ist eine
// Einzelseiten-Anwendung, die Leiste kommt und geht also ohne Neuladen.
// Darum wird regelmaessig geprueft, ob sie da ist.
function platziereTexteKnopf() {
  if (!IS_TOP_FRAME) return;
  ensureFooterButton('sramTexts', 'Texte', function () { togglePanel(); }, 'rechts');
  // Offenes Panel mitziehen, falls die Leiste erst jetzt auftaucht
  if (panel) { try { panel.style.bottom = (footerGap() + 10) + 'px'; } catch (e) {} }
  // Schwebenden Knopf einer aelteren Fassung aufraeumen
  const alt = document.getElementById('sram-launcher');
  if (alt) { try { alt.remove(); } catch (e) {} }
}

if (IS_TOP_FRAME) {
  const start = () => { try { platziereTexteKnopf(); } catch (e) {} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  setInterval(start, 1500);
  window.addEventListener('hashchange', () => setTimeout(start, 600));
}

// Sicherheitsnetz: laedt eine aeltere Version erst NACH dieser, wuerde sie
// unseren Knopf verdraengen. Zwei kurze Nachpruefungen holen das Panel dann
// zurueck. createLauncher() bricht ab, wenn unsere eigene Markierung schon
// steht, es entstehen also keine doppelten Knoepfe.
if (IS_TOP_FRAME) {
  setTimeout(() => { try { createLauncher(); } catch (e) {} }, 1500);
  setTimeout(() => { try { createLauncher(); } catch (e) {} }, 4000);
}


// ═══════════════════════════════════════════════════════════════════
// ===== FELD-BRUECKE ANFANG =====
// Stellt dem Sicherungs-Teil die Feldlogik bereit. Dort nachzubauen
// waere eine Fehlerquelle: die Eigenheiten (SAPUI5-Control-API,
// gesperrte Felder, Suche ueber mehrere iframes, die Sonderbehandlung
// des Korrespondenz-Dialogs) stecken alle in diesen Funktionen.
// ═══════════════════════════════════════════════════════════════════
try {
  // Die Beschriftungen der Zielfelder heissen je Standort anders. Statt
  // sie fest einzutragen, werden sie aus FIELD_SEARCH_TERMS ermittelt:
  // gesucht wird der Schluessel, dessen Suchbegriffe den englischen
  // Portalnamen enthalten.
  function labelFuer(portalName) {
    try {
      for (const key of Object.keys(FIELD_SEARCH_TERMS)) {
        if ((FIELD_SEARCH_TERMS[key] || []).some(t => t === portalName)) return key;
      }
    } catch (e) {}
    return portalName;
  }

  window.__sramFieldApi = {
    findFieldByLabel: findFieldByLabel,
    isFieldEditable: isFieldEditable,
    readField: function (el) {
      try {
        const ctrl = findSAPControl(el);
        if (ctrl && typeof ctrl.getValue === 'function') return ctrl.getValue() || '';
        if (el && el.value !== undefined) return el.value || '';
        if (el) return el.textContent || '';
      } catch (e) {}
      return '';
    },
    writeField: function (el, text) {
      setPinnedField(el);
      return insertIntoField(text);
    },
    allDocs: allDocs,
    simulateRealClick: simulateRealClick,
    resolveCorrespondenceField: resolveCorrespondenceField,
    labels: {
      TextIntMemo:  labelFuer('Internal Memo'),
      TextShipNote: labelFuer('Shipping Note'),
      TextHeadNote: labelFuer('Header Note')
    }
  };
} catch (e) {}
// ===== FELD-BRUECKE ENDE =====

})();

// ═══════════════════════════════════════════════════════════════════
// ===== BACKUP-TEIL ANFANG =====
// Auftrags-Sicherung: sichert den Bearbeitungsstand lokal im Browser
// und kann ihn zurueckschreiben. Eigener Funktionsblock, eigene
// DOM-Kennungen (sram-bk-*), kein gemeinsamer Zustand mit dem
// Textteil ausser der Bruecke window.__sramFieldApi.
// ═══════════════════════════════════════════════════════════════════
(function () {
'use strict';

// ============================================================
// STUFE 1 - NUR BEOBACHTEN
// Dieses Script sichert Daten und zeigt sie an. Es schreibt
// bewusst NICHTS zurueck in die Portalfelder. Damit kann es
// keine Auftragsdaten veraendern.
// ============================================================

// Version sichtbar im Panel. Ohne Anzeige war nicht erkennbar, welche
// Fassung gerade laeuft - das hat beim Testen mehrfach zu Fehlsuchen
// gefuehrt, weil Beobachtungen aus einer alten Fassung stammten.
const BK_VERSION   = '2.1';
const PREFIX       = 'sramBk:';
const KEY_STATUS   = PREFIX + 'status';
const KEY_LOG      = PREFIX + 'log';
const KEY_ORDER    = PREFIX + 'order:';
const SNAP_INTERVAL= 5000;      // alle 5 Sekunden pruefen
const MAX_AGE_MS   = 7 * 24 * 3600 * 1000;  // Sicherungen nach 7 Tagen entfernen
const MAX_ORDERS   = 10;    // nur die letzten N Auftraege behalten
const WARN_BYTES   = 600000; // ab dieser Groesse im Panel warnen
const SAVESTATE_MAX = 2 * 3600 * 1000; // Speicher-Markierung nach 2 Std. verfallen
const MAX_LOG      = 60;
const MAX_RAW_CHARS= 400000;    // Notbremse gegen uebergrosse Rohdaten

const IS_TOP = (function () { try { return window.top === window.self; } catch (e) { return false; } })();

function log() { try { console.log('%c[SRAM Backup]', 'background:#E31836;color:#fff;padding:2px 6px;border-radius:3px;', ...arguments); } catch (e) {} }

// ─── Speicher-Helfer ────────────────────────────────────────
function lsGet(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function lsSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (e) { log('Speichern fehlgeschlagen (Speicher voll?):', e && e.name); return false; }
}
function listBackupKeys() {
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf(KEY_ORDER) === 0) out.push(k);
    }
  } catch (e) {}
  return out;
}
function cleanupOld() {
  const now = Date.now();
  // a) Zu alte Sicherungen entfernen
  listBackupKeys().forEach(k => {
    const s = lsGet(k, null);
    if (!s || !s.ts || (now - s.ts) > MAX_AGE_MS) { try { localStorage.removeItem(k); } catch (e) {} }
  });
  // b) Nur die letzten MAX_ORDERS Auftraege behalten.
  //    Gesichert wird jeder Auftrag, an dem gearbeitet wird - als Netz
  //    gegen CPI-Fehler UND gegen ein abgelaufenes Sitzungs-Timeout.
  //    Ohne Obergrenze wuerde der Browserspeicher langsam volllaufen.
  //    Sicherungen mit fehlgeschlagenem Speichern werden dabei bevorzugt
  //    behalten, denn genau die braucht man noch.
  const all = listBackupKeys().map(k => {
    const s = lsGet(k, null);
    return { key: k, ts: (s && s.ts) || 0, failed: !!(s && s.saveState && s.saveState.state === 'fehlgeschlagen') };
  });
  if (all.length <= MAX_ORDERS) return;
  all.sort((a, b) => {
    if (a.failed !== b.failed) return a.failed ? -1 : 1; // Fehlgeschlagene zuerst behalten
    return b.ts - a.ts;                                  // dann die neuesten
  });
  all.slice(MAX_ORDERS).forEach(x => { try { localStorage.removeItem(x.key); } catch (e) {} });
}

function storageBytes() {
  let n = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf(PREFIX) === 0) n += k.length + (localStorage.getItem(k) || '').length;
    }
  } catch (e) {}
  return n * 2; // UTF-16
}
function addEvent(ev) {
  const arr = lsGet(KEY_LOG, []);
  ev.ts = Date.now();
  // Auftragsnummer mitschreiben, damit im Protokoll erkennbar ist, zu
  // welchem Auftrag ein Speicherversuch gehoert.
  if (!ev.order) {
    const st = lsGet(KEY_STATUS, null);
    ev.order = (st && st.order) || (function () {
      try { const m = String(window.top.location.href).match(/Order=(\d{4,})/); return m ? m[1] : null; }
      catch (e) { return null; }
    })();
  }
  arr.push(ev);
  while (arr.length > MAX_LOG) arr.shift();
  lsSet(KEY_LOG, arr);
}

// ─── Das 'order'-Modell finden ──────────────────────────────
// Der komplette Bearbeitungsstand liegt in einem JSONModel namens
// 'order'. Die View-ID wechselt (__xmlview0, __xmlview2, ...),
// deshalb wird ueber die Endung der Control-ID gesucht.
function hasUi5() {
  try { return !!(window.sap && sap.ui && sap.ui.core && sap.ui.core.Element && sap.ui.core.Element.registry); }
  catch (e) { return false; }
}

function findOrderModel() {
  if (!hasUi5()) return null;
  let all;
  try { all = sap.ui.core.Element.registry.all(); } catch (e) { return null; }

  // Weg 1: ueber die bekannten Textfelder (deren Binding haengt am 'order'-Modell)
  for (const id in all) {
    if (!/--(internalMemoTextArea|shipNoteTextArea|headerNoteTextArea)$/.test(id)) continue;
    try {
      const b = all[id].getBinding('value');
      if (b && b.getModel && typeof b.getModel().getData === 'function') {
        const d = b.getModel().getData();
        if (d && typeof d === 'object') return { model: b.getModel(), via: id };
      }
    } catch (e) {}
  }

  // Weg 2: ueber die Positions-Tabelle
  for (const id in all) {
    if (!/--itemsTable$/.test(id)) continue;
    try {
      const b = all[id].getBinding('rows') || all[id].getBinding('items');
      if (b && b.getModel && typeof b.getModel().getData === 'function') {
        return { model: b.getModel(), via: id };
      }
    } catch (e) {}
  }

  // Weg 3: ueber die View und das benannte Modell
  for (const id in all) {
    const c = all[id];
    try {
      if (!c.getMetadata || !/XMLView$/.test(c.getMetadata().getName())) continue;
      const m = c.getModel('order');
      if (m && typeof m.getData === 'function') {
        const d = m.getData();
        if (d && typeof d === 'object' && ('Items' in d || 'TextHeadNote' in d)) return { model: m, via: id + " (Modell 'order')" };
      }
    } catch (e) {}
  }
  return null;
}

// ─── Auftragsnummer bestimmen ───────────────────────────────
function getOrderNo(data) {
  if (data && data.Order) return String(data.Order).replace(/^0+/, '') || String(data.Order);
  // Aus der URL (Top-Frame und eigener Frame)
  const hashes = [];
  try { hashes.push(String(window.top.location.href)); } catch (e) {}
  try { hashes.push(String(window.location.href)); } catch (e) {}
  for (const h of hashes) {
    const m = h.match(/Order=(\d{4,})/);
    if (m) return m[1];
  }
  // Aus dem OData-Zwischenspeicher
  try {
    const all = sap.ui.core.Element.registry.all();
    for (const id in all) {
      const m2 = all[id].getModel && all[id].getModel();
      if (m2 && typeof m2.getObject === 'function') {
        const root = m2.getObject('/');
        if (root) {
          const k = Object.keys(root).find(x => x.indexOf('SoHeaderSet(') === 0);
          if (k) { const mm = k.match(/'(\d+)'/); if (mm) return mm[1]; }
        }
      }
    }
  } catch (e) {}
  return null;
}

// ─── Positionen einsammeln (inkl. verschachtelter Nachtraege) ──
// WICHTIG: Ueber das rote Plus hinzugefuegte Materialien liegen
// NICHT flach in /Items, sondern verschachtelt unter der
// Originalposition, z. B. /Items/0/Actuals/0. Deshalb wird hier
// rekursiv gesucht - sonst gingen genau diese Nachtraege verloren.
const NESTED_KEYS = ['Actuals', 'SubItems', 'Items', 'Children'];

// Nimmt die Position VOLLSTAENDIG mit. Frueher wurden nur ausgesuchte
// Felder gesichert - dabei fehlten unter anderem Status, Delivery Date,
// Man., 50%/25% Goodwill, Net Value und das Ship-Kennzeichen. Verliert
// das Portal einen Auftrag, muessen aber alle Spalten wieder eingetragen
// werden, also wird jetzt jedes Feld gesichert. Die ausgewaehlten Felder
// darunter bleiben fuer die Anzeige erhalten.
function allFields(it) {
  const o = {};
  try {
    for (const k of Object.keys(it)) {
      if (k === '__metadata') continue;
      const v = it[k];
      if (Array.isArray(v)) continue;                 // Actuals werden separat behandelt
      if (v && typeof v === 'object') {               // z. B. Datumsobjekte
        try { o[k] = JSON.parse(JSON.stringify(v)); } catch (e) {}
        continue;
      }
      o[k] = v;
    }
  } catch (e) {}
  return o;
}

function pickItem(it, parentItem, path) {
  return {
    _all:               allFields(it),
    Item:               it.Item || null,
    Material:           it.Material || null,
    ItemDescription:    it.ItemDescription || null,
    Quantity:           it.Quantity || null,
    Plant:              it.Plant || null,
    StorageLocation:    it.StorageLocation || null,
    SerialNumber:       it.SerialNumber || it.SerialNumberLong || null,
    ItemCategory:       it.ItemCategory || null,
    SymptomDescription: it.SymptomDescription || null,
    TextItemMemo:       it.TextItemMemo || null,
    PurchaseDate:       it.PurchaseDate || null,
    CQFNumber:          it.CQFNumber || it.CqfNumber || null,
    ItemStatusKey:      it.ItemStatusKey || null,
    _parentItem:        parentItem || null,
    _path:              path
  };
}

function collectItems(items, out, parentItem, basePath) {
  if (!Array.isArray(items)) return out;
  items.forEach((it, idx) => {
    if (!it || typeof it !== 'object') return;
    const path = basePath + '/' + idx;
    out.push(pickItem(it, parentItem, path));
    NESTED_KEYS.forEach(key => {
      if (Array.isArray(it[key]) && it[key].length) {
        collectItems(it[key], out, it.Item || null, path + '/' + key);
      }
    });
  });
  return out;
}

// ─── Rohdaten absichern (Groesse begrenzen) ─────────────────
function safeRaw(data) {
  let txt;
  try { txt = JSON.stringify(data); } catch (e) { return { _note: 'Rohdaten nicht serialisierbar' }; }
  if (!txt) return null;
  if (txt.length > MAX_RAW_CHARS) {
    // Anhangs-Inhalte sind die wahrscheinliche Ursache -> entfernen und erneut versuchen
    try {
      const copy = JSON.parse(txt);
      if (Array.isArray(copy.Attachments)) {
        copy.Attachments = copy.Attachments.map(a => ({
          FileName: (a && (a.FileName || a.Name || a.fileName)) || '(unbenannt)',
          _contentStripped: true
        }));
      }
      const t2 = JSON.stringify(copy);
      if (t2.length <= MAX_RAW_CHARS) return copy;
      return { _note: 'Rohdaten zu gross (' + Math.round(t2.length / 1024) + ' KB), nicht gesichert' };
    } catch (e) {
      return { _note: 'Rohdaten zu gross (' + Math.round(txt.length / 1024) + ' KB)' };
    }
  }
  try { return JSON.parse(txt); } catch (e) { return null; }
}

// Liest einen noch nicht abgeschickten Korrespondenz-Entwurf mit.
//
// Wichtig: Dieser Entwurf steckt NICHT im Datenmodell. Er lebt nur im
// Textfeld des "Write Message"-Dialogs, solange dieser offen ist - und
// genau er geht bei einem CPI-Fehler oder Sitzungsverlust verloren.
// Gelesen wird daher rein passiv: der Dialog wird NIE von selbst
// geoeffnet, denn alle 5 Sekunden ein Dialog waere unbrauchbar.
function readCorrespondenceDraft() {
  try {
    const tas = document.querySelectorAll('textarea');
    for (const ta of tas) {
      if (/internalMemoTextArea|shipNoteTextArea|headerNoteTextArea/.test(ta.id || '')) continue;
      if (isOwnUiElement(ta)) continue;
      const r = ta.getBoundingClientRect();
      if (!r.width && !r.height) continue;            // ausgeblendet
      const wert = (ta.value || '').trim();
      if (!wert) continue;
      const imDialog = !!(ta.closest && (ta.closest('.sapMDialog') || ta.closest('.sapMPopover') || ta.closest('[role="dialog"]')));
      return { text: ta.value, imDialog: imDialog, feldId: (ta.id || '').split('--').pop() || null };
    }
  } catch (e) {}
  return null;
}

// Eigene Panel-Elemente ausschliessen, damit nicht unser Suchfeld oder
// das Anzeigefeld fuer Fehlertexte als Entwurf gesichert wird.
function isOwnUiElement(el) {
  try {
    if (!el) return false;
    if (el.closest && (el.closest('#sram-bk-panel') || el.closest('#sramtest-panel') || el.closest('#sram-panel'))) return true;
    const w = window.top;
    for (const id of ['sram-bk-panel', 'sramtest-panel', 'sram-panel']) {
      const p = w.document.getElementById(id);
      if (p && p.contains(el)) return true;
    }
  } catch (e) {}
  return false;
}

function attachmentNames(data) {
  if (!Array.isArray(data.Attachments)) return [];
  return data.Attachments.map(a => (a && (a.FileName || a.Name || a.fileName || a.filename)) || '(unbenannt)');
}

// ─── Eine Momentaufnahme bauen ──────────────────────────────
// Liest aus der Positions-Tabelle, welche Felder ueberhaupt beschreibbare
// Spalten haben. Damit zeigt das Panel spaeter genau die Felder, die der
// Bearbeiter selbst ausfuellt - und nicht die vielen Systemfelder wie
// CreatedDate, DGIndicator, ProductType oder Upc, die nur verwirren.
function editableFieldNames() {
  try {
    if (!hasUi5()) return null;
    const all = sap.ui.core.Element.registry.all();
    let tbl = null;
    for (const id in all) { if (/--itemsTable$/.test(id)) { tbl = all[id]; break; } }
    if (!tbl || !tbl.getRows) return null;
    const felder = {};
    (tbl.getRows() || []).forEach(row => {
      (row.getCells ? row.getCells() : []).forEach(c => {
        try {
          const bi = c.getBindingInfo('value') || c.getBindingInfo('selectedKey') || c.getBindingInfo('selected');
          const pfad = bi && bi.parts && bi.parts[0] && bi.parts[0].path;
          if (pfad) felder[String(pfad).split('/').pop()] = true;
        } catch (e) {}
      });
    });
    const liste = Object.keys(felder);
    return liste.length ? liste : null;
  } catch (e) { return null; }
}

function buildSnapshot(reason) {
  const found = findOrderModel();
  if (!found) return null;
  let d;
  try { d = found.model.getData(); } catch (e) { return null; }
  if (!d || typeof d !== 'object') return null;

  const orderNo = getOrderNo(d);
  if (!orderNo) return null;

  const items = collectItems(d.Items, [], null, '/Items');

  return {
    v: 1,
    ts: Date.now(),
    reason: reason || 'automatisch',
    order: orderNo,
    via: found.via,
    texts: {
      TextIntMemo:  d.TextIntMemo  || '',
      TextShipNote: d.TextShipNote || '',
      TextHeadNote: d.TextHeadNote || ''
    },
    items: items,
    editableFields: editableFieldNames(),
    attachments: attachmentNames(d),
    correspondenceCount: Array.isArray(d.Correspondence) ? d.Correspondence.length : 0,
    // Den INHALT mitsichern, nicht nur die Anzahl. Im Test stand in der
    // Sicherung "Korrespondenz: 1", nach dem Neuladen war das Modell leer -
    // die Nachricht war also noch nicht gespeichert und ging verloren.
    // Mit nur einem Zaehler liess sie sich nicht wiederherstellen.
    correspondence: Array.isArray(d.Correspondence) ? d.Correspondence.map(allFields) : [],
    correspondenceDraft: readCorrespondenceDraft(),
    header: {
      DocumentType:       d.DocumentType || null,
      ExternalReference:  d.ExternalReference || null,
      HeaderStatusKey:    d.HeaderStatusKey || null,
      OrderReason:        d.OrderReason || null,
      ShipTo:             d.ShipTo || null,
      SoldTo:             d.SoldTo || null,
      CompleteDelivery:   d.CompleteDelivery,
      CustomerEmail:      d.CustomerEmail || null
    },
    raw: safeRaw(d)
  };
}

// Fingerabdruck, um unnoetiges Schreiben zu vermeiden
function fingerprint(s) {
  if (!s) return '';
  try {
    return JSON.stringify({ t: s.texts, i: s.items, a: s.attachments, c: s.correspondenceCount, h: s.header });
  } catch (e) { return String(s.ts); }
}

function hasContent(s) {
  if (!s) return false;
  const t = s.texts || {};
  if ((t.TextIntMemo || t.TextShipNote || t.TextHeadNote || '').length) return true;
  if (s.correspondenceDraft && s.correspondenceDraft.text) return true;
  if (Array.isArray(s.correspondence) && s.correspondence.some(c => korrText(c))) return true;
  if (Array.isArray(s.items) && s.items.length) return true;
  return false;
}

// Mass fuer den "Gehalt" einer Sicherung. Positionen wiegen schwerer als
// Zeichen, weil ein verlorener Materialnachtrag mehr Arbeit kostet als
// ein Satz Text.
// Holt den Nachrichtentext aus einem Korrespondenz-Eintrag. Die Feldnamen
// des Portals sind hier nicht sicher bekannt, deshalb wird das laengste
// Textfeld genommen - das ist in der Praxis die Nachricht selbst.
function korrText(c) {
  if (!c || typeof c !== 'object') return '';
  // Das Portal nutzt 'messageText' (klein geschrieben) - im Test enthielt
  // der Eintrag genau zwei Felder: Sender und messageText.
  const bevorzugt = ['messageText', 'MessageText', 'Text', 'text', 'Message',
                     'Nachricht', 'LongText', 'Body', 'Comment'];
  for (const k of bevorzugt) { if (typeof c[k] === 'string' && c[k].trim()) return c[k]; }
  // Rueckfall: das laengste Textfeld. Dabei muessen Zaehler, Kennzeichen,
  // Datums- und Nummernfelder ausgeschlossen werden - sonst wird etwa ein
  // Zaehler "001" als Nachricht ausgegeben.
  let best = '';
  try {
    Object.keys(c).forEach(k => {
      const v = c[k];
      if (typeof v !== 'string') return;
      const x = v.trim();
      if (x.length < 15) return;                       // zu kurz fuer eine Nachricht
      if (/^[\d.,:\-\/\s]+$/.test(x)) return;          // reine Zahlen, Datum, Uhrzeit
      if (/^\d{4}-\d{2}-\d{2}T/.test(x)) return;        // ISO-Zeitstempel (2026-10-07T00:00:00.000Z)
      if (/^PT?\d+[HMS]/.test(x)) return;              // Zeitdauer (PT08H00M00S)
      if (/^[A-Z0-9_\-]+$/.test(x)) return;             // Schluessel wie ZWRN, E0001
      if (x.length > best.length) best = x;
    });
  } catch (e) {}
  return best;
}

function contentScore(s) {
  if (!s) return -1;
  const t = s.texts || {};
  const entwurf = (s.correspondenceDraft && s.correspondenceDraft.text) ? s.correspondenceDraft.text.length : 0;
  const korr = Array.isArray(s.correspondence)
    ? s.correspondence.reduce((n, c) => n + korrText(c).length, 0) : 0;
  const chars = (t.TextIntMemo || '').length + (t.TextShipNote || '').length + (t.TextHeadNote || '').length + entwurf;
  const items = Array.isArray(s.items) ? s.items.length : 0;
  const atts  = Array.isArray(s.attachments) ? s.attachments.length : 0;
  return chars + korr + items * 200 + atts * 20;
}

// Fuehrt zwei Staende zusammen, statt den aermeren komplett zu verwerfen.
//
// Das ist der Kern: ein reiner Vergleich "welcher Stand ist gehaltvoller"
// hat im Test dazu gefuehrt, dass eine NEU hinzugekommene Korrespondenz
// verloren ging - der neue Stand hatte insgesamt weniger Inhalt (kuerzere
// Texte, eine Position weniger) und wurde deshalb ganz verworfen, obwohl
// er als Einziger die Nachricht enthielt.
// Zusammengefuehrt wird daher Teil fuer Teil: pro Textfeld der laengere
// Inhalt, bei Positionen und Korrespondenz die gehaltvollere Liste.
function mergeSnapshots(prev, next) {
  if (!prev) return next;

  const zusammen = JSON.parse(JSON.stringify(next));

  // Texte: je Feld den laengeren behalten
  ['TextIntMemo', 'TextShipNote', 'TextHeadNote'].forEach(k => {
    const a = (prev.texts && prev.texts[k]) || '';
    const b = (next.texts && next.texts[k]) || '';
    zusammen.texts[k] = (a.length > b.length) ? a : b;
  });

  // Positionen: die Liste mit mehr Gehalt
  const itemGehalt = arr => Array.isArray(arr)
    ? arr.reduce((n, i) => n + 200 + JSON.stringify(i._all || i).length, 0) : 0;
  if (itemGehalt(prev.items) > itemGehalt(next.items)) {
    zusammen.items = prev.items;
    if (prev.editableFields && !next.editableFields) zusammen.editableFields = prev.editableFields;
  }

  // Korrespondenz: die Liste mit mehr Text
  const korrGehalt = arr => Array.isArray(arr) ? arr.reduce((n, c) => n + korrText(c).length, 0) : 0;
  if (korrGehalt(prev.correspondence) > korrGehalt(next.correspondence)) {
    zusammen.correspondence = prev.correspondence;
    zusammen.correspondenceCount = prev.correspondenceCount;
  }

  // Entwurf: den laengeren behalten
  const dA = (prev.correspondenceDraft && prev.correspondenceDraft.text) || '';
  const dB = (next.correspondenceDraft && next.correspondenceDraft.text) || '';
  if (dA.length > dB.length) zusammen.correspondenceDraft = prev.correspondenceDraft;

  // Anhaenge: die laengere Liste
  if ((prev.attachments || []).length > (next.attachments || []).length) {
    zusammen.attachments = prev.attachments;
  }

  zusammen.merged = true;
  return zusammen;
}

// Darf die neue Sicherung die vorhandene ersetzen?
// Hintergrund: Verwirft man im Portal die Bearbeitung (Display) oder laeuft
// die Sitzung ab, zeigt das Formular anschliessend leere Felder. Ein
// automatischer Schnappschuss wuerde dann die gute Sicherung durch den
// leeren Stand ersetzen - im Test ist genau das passiert (2 Positionen und
// 368 Zeichen wurden zu 1 Position und 0 Zeichen).
// Deshalb: ein AUTOMATISCHER Schnappschuss ueberschreibt nur, wenn er
// mindestens so gehaltvoll ist. Ein Schnappschuss direkt vor dem Speichern
// oder bei Sitzungsverlust ist der verbindliche Stand und darf immer.
function mayReplace(prev, next) {
  if (!prev) return true;
  const verbindlich = next.reason === 'vor dem Speichern' || next.reason === 'Sitzung abgelaufen';
  if (verbindlich) return true;
  return contentScore(next) >= contentScore(prev);
}

// ─── Sicherungs-Schleife (nur im App-Frame aktiv) ───────────
let lastFp = null;
let lastSnapAt = 0;

function snapshotNow(reason) {
  let snap = buildSnapshot(reason);

  // Statusanzeige fuer das Panel aktualisieren.
  //
  // Achtung Wettlauf: das Script laeuft in ALLEN Frames (@all-frames).
  // Nur der App-Frame findet die Auftragsdaten, der aeussere Frame nicht.
  // Beide schrieben bisher alle 5 Sekunden denselben Statuseintrag, also
  // zeigte das Panel abwechselnd "erkannt" und "nicht gefunden".
  // Deshalb: eine negative Meldung ueberschreibt eine frische positive
  // nicht. Nur wenn seit 20 Sekunden keine Instanz mehr Erfolg gemeldet
  // hat, gilt "nicht gefunden".
  const vorherStatus = lsGet(KEY_STATUS, null);
  if (!snap && vorherStatus && vorherStatus.found &&
      (Date.now() - (vorherStatus.ts || 0)) < 20000) {
    return null;
  }

  lsSet(KEY_STATUS, {
    ts: Date.now(),
    found: !!snap,
    order: snap ? snap.order : null,
    via: snap ? snap.via : null,
    itemCount: snap ? snap.items.length : 0,
    textLens: snap ? {
      IntMemo: snap.texts.TextIntMemo.length,
      ShipNote: snap.texts.TextShipNote.length,
      HeadNote: snap.texts.TextHeadNote.length
    } : null,
    attachments: snap ? snap.attachments.length : 0,
    url: (function () { try { return String(location.href).slice(0, 200); } catch (e) { return null; } })()
  });

  if (!snap || !hasContent(snap)) return null;

  const fp = fingerprint(snap);
  const forced = reason && reason !== 'automatisch';
  if (!forced && fp === lastFp) return null;   // nichts geaendert

  const key = KEY_ORDER + snap.order;
  const prev = lsGet(key, null);

  // Verbindliche Staende (vor dem Speichern, Sitzungsverlust) ersetzen
  // vollstaendig. Automatische Schnappschuesse werden mit dem vorhandenen
  // Stand zusammengefuehrt, damit weder Altes verloren geht noch Neues
  // uebersehen wird.
  let zuSpeichern = snap;
  if (!mayReplace(prev, snap)) {
    zuSpeichern = mergeSnapshots(prev, snap);
    // Nichts gewonnen? Dann nicht schreiben.
    if (contentScore(zuSpeichern) <= contentScore(prev)) { lastFp = fp; return null; }
  }
  snap = zuSpeichern;

  // Vorherige Markierung uebernehmen - aber nur, solange sie aktuell ist.
  // Eine einmal gesetzte Markierung "Speichern fehlgeschlagen" wurde sonst
  // bei jedem neuen Schnappschuss mitgeschleppt und blieb fuer immer
  // kleben, selbst wenn sie (wie bei der alten Fehlererkennung) falsch war.
  if (prev && prev.saveState && (Date.now() - (prev.saveState.at || 0)) < SAVESTATE_MAX) {
    snap.saveState = prev.saveState;
  }
  if (lsSet(key, snap)) {
    lastFp = fp;
    lastSnapAt = snap.ts;
    cleanupOld();   // Obergrenze einhalten
    log('Sicherung aktualisiert:', snap.order, '| Positionen:', snap.items.length, '| Grund:', snap.reason);
  }
  return snap;
}

function markSaveState(state, info) {
  const st = lsGet(KEY_STATUS, null);
  const orderNo = (st && st.order) || (function () {
    try { const m = String(window.top.location.href).match(/Order=(\d{4,})/); return m ? m[1] : null; } catch (e) { return null; }
  })();
  if (!orderNo) return;
  const key = KEY_ORDER + orderNo;
  const snap = lsGet(key, null);
  if (!snap) return;
  snap.saveState = { state: state, at: Date.now(), info: info || null };
  lsSet(key, snap);
}

// ─── Speicherversuche mitlesen (rein passiv) ────────────────
// Wird nur protokolliert. Es wird nichts abgefangen, umgeleitet
// oder veraendert - die Anfragen laufen unveraendert durch.
function trimUrl(u) {
  try { const s = String(u); return s.length > 160 ? s.slice(0, 160) + '…' : s; } catch (e) { return null; }
}

function looksLikeSave(method, url) {
  const m = String(method || '').toUpperCase();
  const u = String(url || '');
  if (!/^(POST|PUT|PATCH|MERGE)$/.test(m)) return false;
  return /\$batch|SoHeaderSet|SoItemSet|ServiceOrder/i.test(u);
}

// Erkennt ein abgelaufenes Sitzungs-Timeout. Das Portal antwortet dann
// mit 401/403 oder leitet auf eine Anmeldeseite um - die Eingaben im
// Formular sind in dem Moment noch da, gehen aber beim naechsten
// Seitenwechsel verloren. Genau dafuer ist die Sicherung gedacht.
function looksLikeSessionLoss(status, text) {
  if (status === 401 || status === 403) return true;
  const t = String(text || '');
  if (!t) return false;
  if (/HTTP\/1\.[01]\s+(401|403)/.test(t)) return true;
  // Antwort ist ploetzlich eine Anmeldeseite statt Daten
  if (/<form[^>]+login|saml2|SAMLRequest|j_spring_security_check/i.test(t)) return true;
  return false;
}

// Schneidet den Auszug UM die Fehlerstelle herum zu. Vorher wurden die
// ersten 1500 Zeichen gespeichert - bei einer langen $batch-Antwort steht
// der fehlgeschlagene Teilvorgang aber oft am Ende, sodass im Protokoll
// nur harmlose Kopfzeilen landeten und der Fehler unsichtbar blieb.
function errorExcerpt(text, status) {
  const t = String(text || '');
  if (!t) return null;
  const muster = [/HTTP\/1\.[01]\s+[45]\d\d/, /"error"\s*:\s*\{/, /<error[\s>]/i];
  let pos = -1;
  for (const re of muster) { const m = t.match(re); if (m && m.index !== undefined) { pos = m.index; break; } }
  if (pos < 0) {
    // Kein Muster gefunden (z. B. reiner HTTP-Fehlerstatus) -> Anfang und Ende
    if (t.length <= 2000) return t;
    return t.slice(0, 1000) + '\n\n[... ' + (t.length - 2000) + ' Zeichen uebersprungen ...]\n\n' + t.slice(-1000);
  }
  const von = Math.max(0, pos - 500);
  const bis = Math.min(t.length, pos + 2000);
  return (von > 0 ? '[... ' + von + ' Zeichen davor ...]\n\n' : '') +
         t.slice(von, bis) +
         (bis < t.length ? '\n\n[... ' + (t.length - bis) + ' Zeichen danach ...]' : '');
}

function looksLikeError(status, text) {
  if (status >= 400) return true;
  const t = String(text || '');
  if (!t) return false;
  // Im $batch stecken Teilfehler im Antwortkoerper, obwohl der Status 202
  // lautet. Deshalb wird dort nach einem echten Fehlerstatus oder einem
  // Fehlerobjekt gesucht.
  //
  // Bewusst NICHT nach dem Wort "CPI" suchen: im Auftragskopf steht
  // CreatedBy "CPI_SP_CF", das hat jede normale Antwort als Fehler
  // markiert. Im Test waren so 1 von 32 Eintraegen ein Fehlalarm.
  if (/HTTP\/1\.[01]\s+[45]\d\d/.test(t)) return true;
  if (/"error"\s*:\s*\{/.test(t)) return true;
  if (/<error[\s>]/i.test(t)) return true;
  return false;
}

// Unterscheidet Schreib- von Lesevorgaengen. Das Portal feuert laufend
// $batch-Anfragen, im Test 27 in wenigen Minuten. Wuerde man alle
// protokollieren, findet man den echten Fehler nicht mehr. Gesichert wird
// weiterhin bei jeder Anfrage, protokolliert nur bei Schreibvorgaengen
// und bei Fehlern.
function isWriteRequest(body) {
  try {
    const b = (typeof body === 'string') ? body : '';
    if (!b) return false;
    return /(MERGE|PATCH|PUT|DELETE)\s+\S*(SoHeaderSet|SoItemSet)/i.test(b)
        || /POST\s+\S*(SoItemSet|SoHeaderSet)/i.test(b);
  } catch (e) { return false; }
}

function installNetworkMonitor() {
  if (window.__sramBkNet) return;
  window.__sramBkNet = true;

  // XMLHttpRequest
  try {
    const XO = XMLHttpRequest.prototype.open;
    const XS = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      try { this.__sramM = method; this.__sramU = url; } catch (e) {}
      return XO.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function () {
      try {
        const self = this;
        if (looksLikeSave(self.__sramM, self.__sramU)) {
          const istSchreiben = isWriteRequest(arguments[0]);
          // Vor dem Absenden sichern - das ist der Stand, der gespeichert werden soll
          snapshotNow(istSchreiben ? 'vor dem Speichern' : 'automatisch');
          self.addEventListener('loadend', function () {
            try {
              let txt = '';
              try { if (!self.responseType || self.responseType === 'text') txt = String(self.responseText || ''); } catch (e) {}
              const bad = looksLikeError(self.status, txt);
              const sessionWeg = looksLikeSessionLoss(self.status, txt);
              if (sessionWeg) {
                snapshotNow('Sitzung abgelaufen');
                addEvent({ type: 'sitzung-abgelaufen', status: self.status,
                           method: String(self.__sramM || '').toUpperCase(),
                           url: trimUrl(self.__sramU), snippet: errorExcerpt(txt, self.status) });
                markSaveState('sitzung-abgelaufen', 'HTTP ' + self.status);
                log('Sitzung scheint abgelaufen - Stand gesichert.');
              }
              // Lesevorgaenge ohne Fehler nicht protokollieren
              if (!sessionWeg && (bad || istSchreiben)) {
                addEvent({
                  type: bad ? 'speichern-fehlgeschlagen' : 'speichern-ok',
                  status: self.status,
                  method: String(self.__sramM || '').toUpperCase(),
                  url: trimUrl(self.__sramU),
                  snippet: bad ? errorExcerpt(txt, self.status) : null
                });
              }
              if (!sessionWeg && (bad || istSchreiben)) markSaveState(bad ? 'fehlgeschlagen' : 'ok', bad ? ('HTTP ' + self.status) : null);
              if (bad) log('Speichern fehlgeschlagen - Sicherung bleibt erhalten. Status', self.status);
            } catch (e) {}
          });
        }
      } catch (e) {}
      return XS.apply(this, arguments);
    };
  } catch (e) { log('XHR-Monitor nicht installierbar:', e && e.message); }

  // fetch (falls das Portal teils fetch nutzt)
  try {
    const of = window.fetch;
    if (typeof of === 'function') {
      window.fetch = function (input, init) {
        let url = null, method = 'GET';
        try {
          url = (typeof input === 'string') ? input : (input && input.url);
          method = (init && init.method) || (input && input.method) || 'GET';
        } catch (e) {}
        const isSave = looksLikeSave(method, url);
        const istSchreiben = isSave && isWriteRequest(init && init.body);
        if (isSave) snapshotNow(istSchreiben ? 'vor dem Speichern' : 'automatisch');
        return of.apply(this, arguments).then(res => {
          if (isSave) {
            try {
              res.clone().text().then(txt => {
                const bad = looksLikeError(res.status, txt);
                if (bad || istSchreiben) {
                  addEvent({
                    type: bad ? 'speichern-fehlgeschlagen' : 'speichern-ok',
                    status: res.status, method: String(method).toUpperCase(),
                    url: trimUrl(url), snippet: bad ? errorExcerpt(txt, res.status) : null
                  });
                  markSaveState(bad ? 'fehlgeschlagen' : 'ok', bad ? ('HTTP ' + res.status) : null);
                }
              }).catch(() => {});
            } catch (e) {}
          }
          return res;
        });
      };
    }
  } catch (e) { log('fetch-Monitor nicht installierbar:', e && e.message); }
}

// ============================================================
// OBERFLAECHE (nur im obersten Fenster)
// ============================================================
let panel = null;
// Merkt, welche Sicherungen aufgeklappt sind. Das Panel aktualisiert sich
// alle 5 Sekunden selbst; ohne diesen Merker klappte der Inhalt dabei
// sofort wieder zu.
let openDetails = {};
// Das Protokoll ist im Alltag Beiwerk und wird daher zugeklappt
// angezeigt. Nur fehlgeschlagene Eintraege sind interessant.
let logOpen = false;

function fmtAge(ts) {
  if (!ts) return '–';
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return 'vor ' + s + ' Sek.';
  if (s < 3600) return 'vor ' + Math.round(s / 60) + ' Min.';
  if (s < 86400) return 'vor ' + Math.round(s / 3600) + ' Std.';
  return 'vor ' + Math.round(s / 86400) + ' Tg.';
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}


function allDocsSafe() {
  try { const api = fieldApi(); if (api && api.allDocs) return api.allDocs(); } catch (e) {}
  const docs = [document];
  try { document.querySelectorAll('iframe').forEach(fr => { try { if (fr.contentDocument) docs.push(fr.contentDocument); } catch (e) {} }); } catch (e) {}
  return docs;
}

// ── Knopf in die Fussleiste des Auftrags einsetzen ──────────────────
// Die Auftragsmaske hat unten eine sap.m.OverflowToolbar mit der
// ID-Endung "--orderFooter": links "Reset Order", rechts "Hold for
// later" und "Save", dazwischen ein Abstandhalter.
//
// Eingesetzt wird der Knopf als Control in die Aggregation der Leiste,
// nicht als loses HTML-Element im Dokument. Grund: SAPUI5 baut die
// Leiste bei jeder Statusaenderung neu auf - loses HTML waere danach
// weg, ein Control in der Aggregation ueberlebt das.
//
// Position: direkt vor dem Abstandhalter, also links und hinter
// "Reset Order". Der Reset-Knopf ist meist ausgeblendet, aber wenn er
// da ist, soll er zuerst kommen.

// Abstand vom unteren Fensterrand bis zur OBERKANTE der Fussleiste.
//
// Achtung Bezugspunkt: Die Leiste liegt im App-iframe, die Panels liegen
// im Hauptfenster. Die Hoehe der Leiste allein genuegt deshalb NICHT -
// im Test sass der iframe 100 Pixel tiefer und endete 8 Pixel ueber dem
// Fensterrand. Ein Panel mit bottom = Leistenhoehe (40) endete dadurch
// mitten in der Leiste und verdeckte die Knoepfe halb.
// Darum wird die Leistenposition in Fensterkoordinaten umgerechnet.
function footerGap() {
  try {
    const z = findOrderFooter();
    if (!z) return 0;
    const dom = z.tb.getDomRef();
    if (!dom) return 0;
    const r = dom.getBoundingClientRect();
    if (!r.height) return 0;

    // Versatz des iframes im Hauptfenster ermitteln
    let versatz = 0;
    try {
      const w = window.top;
      if (z.w !== w) {
        const rahmen = Array.prototype.find.call(
          w.document.querySelectorAll('iframe'),
          fr => { try { return fr.contentWindow === z.w; } catch (e) { return false; } });
        if (rahmen) versatz = rahmen.getBoundingClientRect().top;
      }
      const oben = versatz + r.top;                  // Oberkante in Fensterkoordinaten
      const abstand = Math.round(w.innerHeight - oben);
      return (abstand > 0 && abstand < w.innerHeight * 0.5) ? abstand : Math.round(r.height);
    } catch (e) { return Math.round(r.height); }
  } catch (e) { return 0; }
}

function findOrderFooter() {
  for (const doc of allDocsSafe()) {
    try {
      const w = doc.defaultView;
      if (!(w && w.sap && w.sap.ui && w.sap.ui.core && w.sap.ui.core.Element)) continue;
      const all = w.sap.ui.core.Element.registry.all();
      for (const id in all) {
        if (!/--orderFooter$/.test(id)) continue;
        const tb = all[id];
        if (tb.getContent && tb.getDomRef && tb.getDomRef()) return { tb: tb, w: w };
      }
    } catch (e) {}
  }
  return null;
}

function footerInsertIndex(tb) {
  const inhalt = tb.getContent() || [];
  for (let i = 0; i < inhalt.length; i++) {
    try { if (/ToolbarSpacer$/.test(inhalt[i].getMetadata().getName())) return i; } catch (e) {}
  }
  return inhalt.length;
}

// Legt einen Knopf in der Leiste an, falls noch keiner mit dieser
// Kennung existiert. Gibt true zurueck, wenn er (jetzt) dort sitzt.
// seite: 'links'  -> vor dem Abstandhalter, also bei "Reset Order"
//        'rechts' -> direkt hinter dem Abstandhalter, also bei "Edit",
//                    "Hold for later" und "Save"
// Der Index wird bei jedem Einfuegen neu ermittelt, weil sich der
// Abstandhalter verschiebt, sobald links ein Knopf dazukommt.
function ensureFooterButton(kennung, beschriftung, beiKlick, seite) {
  const ziel = findOrderFooter();
  if (!ziel) return false;
  const vorhanden = (ziel.tb.getContent() || []).some(c => {
    try { return c.data && c.data('sramTag') === kennung; } catch (e) { return false; }
  });
  if (vorhanden) return true;

  // Bewusst sap.ui.core.HTML und NICHT sap.m.Button:
  // Ein sap.m.Button laesst sich nur ueber Stilregeln umfaerben, und
  // SAPUI5 setzt dabei Groesse und Innenabstaende durch - im ersten
  // Versuch blieb das Logo winzig und der Text klebte am Rand. Mit
  // eigenem HTML sieht der Knopf genauso aus wie der schwebende.
  // Als Control in der Aggregation ueberlebt er trotzdem das
  // Neuzeichnen der Leiste.
  try {
    const stil = 'display:inline-flex;align-items:center;gap:7px;background:#E31836;color:#fff;'
      + 'border:none;border-radius:4px;padding:7px 13px;font-size:12px;font-weight:600;'
      + 'cursor:pointer;font-family:Arial,Helvetica,sans-serif;letter-spacing:0.02em;'
      + 'line-height:1;margin:0 4px;vertical-align:middle;';
    const html = '<button type="button" data-sram-tag="' + kennung + '" style="' + stil + '">'
      + '<img src="data:image/png;base64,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" alt="SRAM" '
      + 'style="height:11px;width:auto;flex-shrink:0;display:block;" />'
      + '<span>' + beschriftung + '</span></button>';

    const ctrl = new ziel.w.sap.ui.core.HTML({ content: html });
    ctrl.data('sramTag', kennung);
    ctrl.attachEvent('afterRendering', function () {
      try {
        const dom = ctrl.getDomRef();
        const b = (dom && dom.tagName === 'BUTTON') ? dom
                : (dom && dom.querySelector ? dom.querySelector('button') : null);
        if (!b || b.dataset.sramWired) return;
        b.dataset.sramWired = '1';
        ['mousedown', 'pointerdown', 'touchstart'].forEach(ev =>
          b.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'mousedown') e.preventDefault(); }));
        b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); beiKlick(); });
      } catch (e) {}
    });

    const pos = footerInsertIndex(ziel.tb) + (seite === 'rechts' ? 1 : 0);
    ziel.tb.insertContent(ctrl, pos);
    return true;
  } catch (e) { return false; }
}

function createLauncher() {
  if (document.getElementById('sram-bk-launcher')) return;
  const btn = document.createElement('button');
  btn.id = 'sram-bk-launcher';
  btn.type = 'button';
  // Logo mit fester Hoehe und automatischer Breite -> kein Verzerren.
  btn.innerHTML = '<img src="data:image/png;base64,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" alt="SRAM" style="height:11px;width:auto;flex-shrink:0;display:block;" />' +
    '<span>Backup</span>' +
    '<span id="sram-bk-badge" style="background:#fff;color:#E31836;border-radius:9px;padding:0 5px;font-size:10px;font-weight:700;">0</span>';
  // Position bewusst hoeher als die Portal-Leiste: bei der Auftragserstellung
  // sitzt unten links der Reset-Knopf, den darf der Backup-Knopf nicht verdecken.
  btn.style.cssText = 'position:fixed;left:20px;bottom:80px;z-index:2147483000;background:#E31836;color:#fff;border:none;border-radius:4px;' +
    'display:flex;align-items:center;gap:7px;padding:8px 13px;font-size:12px;font-weight:600;cursor:pointer;' +
    'font-family:Arial,Helvetica,sans-serif;box-shadow:0 3px 14px rgba(0,0,0,0.28);letter-spacing:0.02em;';
  ['mousedown', 'pointerdown', 'touchstart'].forEach(ev => btn.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'mousedown') e.preventDefault(); }));
  btn.addEventListener('click', togglePanel);
  document.body.appendChild(btn);
  updateBadge();
  setInterval(updateBadge, 4000);
}

function updateBadge() {
  const b = document.getElementById('sram-bk-badge');
  if (!b) return;
  const n = listBackupKeys().length;
  b.textContent = String(n);
  const launcher = document.getElementById('sram-bk-launcher');
  const failed = listBackupKeys().some(k => { const s = lsGet(k, null);
    return s && s.saveState && (s.saveState.state === 'fehlgeschlagen' || s.saveState.state === 'sitzung-abgelaufen'); });
  if (launcher) launcher.style.background = failed ? '#C62828' : '#E31836';
}

function togglePanel() {
  if (panel) { panel.remove(); panel = null; return; }
  buildPanel();
}

function buildPanel() {
  panel = document.createElement('div');
  panel.id = 'sram-bk-panel';
  panel.style.cssText = 'position:fixed;left:20px;bottom:122px;width:460px;max-height:70vh;z-index:2147483001;background:#fff;' +
    'border:1px solid #D0D0D0;border-radius:6px;box-shadow:0 8px 28px rgba(0,0,0,.28);display:flex;flex-direction:column;' +
    'font-family:Arial,Helvetica,sans-serif;color:#312929;overflow:hidden;';
  panel.innerHTML =
    '<div style="display:flex;align-items:center;gap:10px;padding:12px 14px;background:#E31836;border-bottom:1px solid #B2132B;color:#fff;flex-shrink:0;">' +
      '<img src="data:image/png;base64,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" alt="SRAM" style="height:15px;width:auto;flex-shrink:0;display:block;" />' +
      '<span style="font-size:13px;font-weight:600;flex:1;">Auftrags-Sicherung</span>' +
      '<button id="sram-bk-x" style="background:none;border:none;color:#fff;cursor:pointer;font-size:17px;line-height:1;padding:0 3px;">✕</button>' +
    '</div>' +
    '<div style="padding:8px 12px;background:#FFF8E1;border-bottom:1px solid #F0E3B0;font-size:11px;color:#7A5B00;flex-shrink:0;">' +
      'Sichert Eingaben lokal im Browser. Beim Zurückschreiben werden nur <b>leere</b> Felder gefüllt.' +
    '</div>' +
    '<div id="sram-bk-body" style="overflow-y:auto;padding:12px;font-size:12px;line-height:1.5;"></div>';

  ['mousedown', 'pointerdown', 'touchstart'].forEach(ev => panel.addEventListener(ev, e => {
    e.stopPropagation();
    if (ev === 'mousedown' && !/^(TEXTAREA|INPUT|BUTTON)$/.test(e.target.tagName)) e.preventDefault();
  }));

  document.body.appendChild(panel);
  // Oberhalb der Fussleiste bzw. des schwebenden Knopfes beginnen
  try { const h = footerGap(); panel.style.bottom = (h ? h + 8 : 122) + 'px'; } catch (e) {}
  document.getElementById('sram-bk-x').addEventListener('click', () => { panel.remove(); panel = null; });
  renderBody();
}

function renderBody() {
  const body = document.getElementById('sram-bk-body');
  if (!body) return;

  const st = lsGet(KEY_STATUS, null);
  const keys = listBackupKeys().sort();
  const logArr = lsGet(KEY_LOG, []).slice().reverse();

  let h = '';

  // Erkennung
  h += '<div style="font-weight:700;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#777;margin-bottom:6px;">Erkennung</div>';
  if (!st) {
    h += '<div style="background:#F7F7F7;border:1px solid #E5E5E5;border-radius:4px;padding:9px;margin-bottom:14px;">' +
         'Noch keine Rückmeldung. Bitte einen Auftrag öffnen (Reiter <b>Order Data</b>).</div>';
  } else {
    const ok = st.found;
    h += '<div style="background:' + (ok ? '#EDF7F1' : '#FFF4F4') + ';border:1px solid ' + (ok ? '#BFE3CD' : '#F3C9C9') +
         ';border-radius:4px;padding:9px;margin-bottom:14px;">' +
         '<div>' + (ok ? '✔ Auftragsdaten erkannt' : '✖ Keine Auftragsdaten gefunden') + ' · <span style="color:#777;">' + fmtAge(st.ts) + '</span></div>';
    if (ok) {
      h += '<div style="margin-top:5px;">Auftrag ' + nummerVerweis(st.order) + ' · Positionen: <b>' + st.itemCount + '</b> · Anhänge: ' + st.attachments + '</div>';
      // Zeichenzahl je Textfeld wird nicht mehr angezeigt - fuer die
      // Fehlersuche war sie nuetzlich, dem Anwender sagt sie nichts.
      // Der Wert bleibt im Statuseintrag erhalten.
      // Herkunft der Daten (z. B. "__xmlview0--internalMemoTextArea") wird
      // nicht mehr angezeigt: fuer die Fehlersuche war sie nuetzlich, fuer
      // den Anwender ist sie nur verwirrend. Im Protokoll steckt sie weiter.
    }
    h += '</div>';
  }

  // Sicherungen
  const bytes = storageBytes();
  h += '<div style="font-weight:700;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#777;margin-bottom:6px;">' +
       'Sicherungen (' + keys.length + ' von max. ' + MAX_ORDERS + ') &middot; ' + Math.round(bytes/1024) + ' KB</div>';
  if (bytes > WARN_BYTES) {
    h += '<div style="background:#FFF8E1;border:1px solid #F0E3B0;border-radius:4px;padding:7px 9px;margin-bottom:8px;font-size:11px;color:#7A5B00;">' +
         'Der Speicher fuellt sich. Aeltere Sicherungen werden automatisch entfernt.</div>';
  }
  if (!keys.length) {
    h += '<div style="background:#F7F7F7;border:1px solid #E5E5E5;border-radius:4px;padding:9px;margin-bottom:14px;color:#666;">' +
         'Noch keine Sicherung vorhanden. Sobald Texte oder Positionen im Auftrag stehen, wird automatisch gesichert.</div>';
  } else {
    // Reihenfolge und Darstellung:
    // Der gerade geoeffnete Auftrag steht oben und wird vollstaendig
    // angezeigt - nur mit ihm kann man arbeiten. Alle anderen folgen
    // nach Alter und werden schmal dargestellt, damit man sie
    // ueberblickt und bei Bedarf nach unten scrollt.
    const karten = keys.map(k => {
      const s = lsGet(k, null);
      if (!s) return null;
      return { k: k, s: s, aktuell: !!(st && st.found && String(st.order) === String(s.order)) };
    }).filter(Boolean);
    karten.sort((a, b) => {
      if (a.aktuell !== b.aktuell) return a.aktuell ? -1 : 1;
      return (b.s.ts || 0) - (a.s.ts || 0);
    });

    karten.forEach(eintrag => {
      const k = eintrag.k, s = eintrag.s, istAktuell = eintrag.aktuell;
      const failed = s.saveState && s.saveState.state === 'fehlgeschlagen';
      const sessionLost = s.saveState && s.saveState.state === 'sitzung-abgelaufen';
      const tl = s.texts || {};
      const zeichen = (tl.TextIntMemo || '').length + (tl.TextShipNote || '').length + (tl.TextHeadNote || '').length;
      const nachtraege = (s.items || []).filter(i => i._parentItem).length;
      const korr = Array.isArray(s.correspondence) ? s.correspondence.filter(c => korrText(c)).length : 0;
      const entwurf = !!(s.correspondenceDraft && s.correspondenceDraft.text);

      const nummer = '<a href="' + esc(auftragsAdresse(s.order)) + '" class="sram-bk-goto" data-nr="' + esc(s.order) +
        '" style="color:#E31836;text-decoration:underline;">' + esc(s.order) + '</a>';
      const abzeichen = sessionLost
        ? '<span style="background:#B4780D;color:#fff;font-size:9.5px;font-weight:700;padding:1px 5px;border-radius:3px;">Sitzung abgelaufen</span>'
        : (failed ? '<span style="background:#C62828;color:#fff;font-size:9.5px;font-weight:700;padding:1px 5px;border-radius:3px;">Speichern fehlgeschlagen</span>' : '');

      if (!istAktuell) {
        // ── Schmale Zeile fuer nicht geoeffnete Auftraege ──
        h += '<div style="border:1px solid ' + (failed ? '#F3C9C9' : '#EDEDED') + ';border-left:3px solid ' +
             (failed ? '#C62828' : '#D8D8D8') + ';border-radius:4px;padding:6px 8px;margin-bottom:5px;' +
             'background:' + (failed ? '#FFF9F9' : '#FCFCFC') + ';">' +
             '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
               '<b style="font-size:12px;">' + nummer + '</b>' +
               '<span style="color:#999;font-size:10.5px;">' + fmtAge(s.ts) + '</span>' +
               abzeichen +
               '<span style="margin-left:auto;display:flex;gap:4px;">' +
                 '<button class="sram-bk-det" data-k="' + esc(k) + '" style="font-size:10px;padding:2px 7px;border:1px solid #D5D5D5;background:#fff;border-radius:3px;cursor:pointer;">Inhalt</button>' +
                 '<button class="sram-bk-cp" data-k="' + esc(k) + '" style="font-size:10px;padding:2px 7px;border:1px solid #D5D5D5;background:#fff;border-radius:3px;cursor:pointer;">Kopieren</button>' +
                 ((failed || sessionLost) ? '<button class="sram-bk-clearflag" data-k="' + esc(k) + '" style="font-size:10px;padding:2px 7px;border:1px solid #D5D5D5;background:#fff;border-radius:3px;cursor:pointer;">Markierung</button>' : '') +
                 '<button class="sram-bk-del" data-k="' + esc(k) + '" style="font-size:10px;padding:2px 7px;border:1px solid #E0B4B4;background:#FFF6F6;color:#A02020;border-radius:3px;cursor:pointer;">Verwerfen</button>' +
               '</span>' +
             '</div>' +
             '<div style="color:#8A8A8A;font-size:10.5px;margin-top:2px;">' +
               (s.items ? s.items.length : 0) + ' Positionen' +
               (nachtraege ? ' (' + nachtraege + ' Nachtrag' + (nachtraege > 1 ? 'e' : '') + ')' : '') +
               ' · ' + zeichen + ' Zeichen' +
               (korr ? ' · ' + korr + ' Nachricht' + (korr > 1 ? 'en' : '') : '') +
               (entwurf ? ' · Entwurf' : '') +
             '</div>' +
             '<div class="sram-bk-detbox" id="det-' + esc(k) + '" style="display:none;margin-top:6px;"></div>' +
             '</div>';
        return;
      }

      // ── Vollstaendige Karte fuer den geoeffneten Auftrag ──
      const rahmen = failed ? '#F3C9C9' : (istAktuell ? '#BFE3CD' : '#E5E5E5');
      const kante  = failed ? '#C62828' : (istAktuell ? '#1D9E75' : '#C7C7C7');
      const grund  = failed ? '#FFF8F8' : (istAktuell ? '#F3FAF6' : '#fff');
      h += '<div style="border:1px solid ' + rahmen + ';border-left:3px solid ' + kante +
           ';border-radius:4px;padding:9px;margin-bottom:8px;background:' + grund + ';">' +
           '<div style="display:flex;align-items:baseline;gap:6px;">' +
             // Auftragsnummer anklickbar: springt direkt in den Auftrag.
             // Nuetzlich vor allem ausserhalb eines Auftrags - von der
             // Startseite aus kommt man so zu dem Auftrag, dessen
             // Sicherung man braucht.
             '<b style="font-size:13px;">Auftrag <a href="' + esc(auftragsAdresse(s.order)) + '" class="sram-bk-goto" data-nr="' + esc(s.order) +
             '" style="color:#E31836;text-decoration:underline;">' + esc(s.order) + '</a></b>' +
             '<span style="color:#777;font-size:11px;">' + fmtAge(s.ts) + '</span>' +
             (sessionLost ? '<span style="margin-left:auto;background:#B4780D;color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:3px;" title="' + fmtAge(s.saveState.at) + '">Sitzung abgelaufen ' + fmtAge(s.saveState.at) + '</span>'
                 : failed ? '<span style="margin-left:auto;background:#C62828;color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:3px;">Speichern fehlgeschlagen ' + fmtAge(s.saveState.at) + '</span>'
                     : (s.saveState && s.saveState.state === 'ok'
                        ? '<span style="margin-left:auto;background:#1D9E75;color:#fff;font-size:10px;padding:1px 6px;border-radius:3px;">gespeichert</span>' : '')) +
           '</div>' +
           (istAktuell
             ? '<div style="margin-top:4px;"><span style="background:#1D9E75;color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:3px;">Dieser Auftrag ist gerade geoeffnet</span></div>'
             : (st && st.found
                ? '<div style="margin-top:4px;color:#8A8A8A;font-size:10.5px;">Gerade geoeffnet ist Auftrag ' + nummerVerweis(st.order) + ' &ndash; zum Zur&uuml;ckschreiben diesen Auftrag &ouml;ffnen.</div>'
                : '<div style="margin-top:4px;color:#8A8A8A;font-size:10.5px;">Kein Auftrag ge&ouml;ffnet erkannt.</div>')) +
           '<div style="margin-top:5px;color:#444;">Positionen: <b>' + (s.items ? s.items.length : 0) + '</b>' +
             ' · Texte: ' + ((tl.TextIntMemo || '').length + (tl.TextShipNote || '').length + (tl.TextHeadNote || '').length) + ' Zeichen' +
             ' · Anhänge: ' + ((s.attachments && s.attachments.length) || 0) +
             ' · Korrespondenz: ' + (s.correspondenceCount || 0) +
             ((Array.isArray(s.correspondence) && s.correspondence.some(c => korrText(c)))
               ? ' <span style="background:#EDF7F1;border:1px solid #BFE3CD;color:#1A7A45;font-size:10px;padding:0 5px;border-radius:2px;">Inhalt gesichert</span>'
               : '') +
             ((s.correspondenceDraft && s.correspondenceDraft.text)
               ? ' <span style="background:#FFF4D6;border:1px solid #E8D9A6;color:#7A5B00;font-size:10px;padding:0 5px;border-radius:2px;">Entwurf ' + s.correspondenceDraft.text.length + ' Zeichen</span>'
               : '') + '</div>' +
           // "Grund" nur zeigen, wenn er etwas aussagt: ein verbindlicher
           // Stand vor dem Speichern oder bei Sitzungsverlust ist eine
           // Information, "automatisch" ist der Normalfall und damit Rauschen.
           ((s.reason && s.reason !== 'automatisch' && s.reason !== 'automatic')
             ? '<div style="margin-top:3px;color:#888;font-size:11px;">Grund: ' + esc(s.reason) + '</div>'
             : '') +
           // Der Hauptknopf steht bewusst direkt auf der Karte: im Ernstfall
           // will man zurueckschreiben, nicht erst aufklappen.
           (function () {
             const tx = s.texts || {};
             const hatText = !!((tx.TextIntMemo || '') + (tx.TextShipNote || '') + (tx.TextHeadNote || ''));
             const nach = (s.items || []).filter(i => i._parentItem);
             const hatEntwurf = !!(s.correspondenceDraft && s.correspondenceDraft.text) ||
                                (Array.isArray(s.correspondence) && s.correspondence.some(c => korrText(c)));
             const teile = [];
             const posFelder = (s.items || []).filter(i => !i._parentItem).length;
             if (hatText) teile.push('Texte');
             if (posFelder) teile.push('Positionsfelder');
             if (hatEntwurf) teile.push('Korrespondenz');
             if (nach.length) teile.push(nach.length + ' Material' + (nach.length > 1 ? 'ien' : ''));
             if (!teile.length) return '';
             const aktiv = istAktuell;
             return '<div style="margin-top:8px;">' +
               '<button class="sram-bk-restore-all" data-k="' + esc(k) + '" ' + (aktiv ? '' : 'disabled ') +
               'title="' + (aktiv ? '' : 'Nur moeglich, wenn dieser Auftrag geoeffnet ist') + '" ' +
               'style="width:100%;font-size:12px;font-weight:700;padding:9px 12px;border:none;border-radius:4px;' +
               'cursor:' + (aktiv ? 'pointer' : 'not-allowed') + ';background:' + (aktiv ? '#E31836' : '#D8D8D8') +
               ';color:#fff;">\u21B3 Alles zur\u00fcckschreiben (' + teile.join(' + ') + ')</button>' +
               '<div class="sram-bk-restore-result" data-k="' + esc(k) + '" style="display:none;margin-top:8px;"></div>' +
               '</div>';
           })() +
           '<div style="margin-top:7px;display:flex;gap:6px;">' +
             '<button class="sram-bk-det" data-k="' + esc(k) + '" style="font-size:11px;padding:4px 9px;border:1px solid #C7C7C7;background:#F7F7F7;border-radius:3px;cursor:pointer;">Inhalt anzeigen</button>' +
             '<button class="sram-bk-cp"  data-k="' + esc(k) + '" style="font-size:11px;padding:4px 9px;border:1px solid #C7C7C7;background:#F7F7F7;border-radius:3px;cursor:pointer;">Als Text kopieren</button>' +
             ((failed || sessionLost) ? '<button class="sram-bk-clearflag" data-k="' + esc(k) + '" style="font-size:11px;padding:4px 9px;border:1px solid #C7C7C7;background:#F7F7F7;border-radius:3px;cursor:pointer;">Markierung zur&uuml;cksetzen</button>' : '') +
             '<button class="sram-bk-del" data-k="' + esc(k) + '" style="font-size:11px;padding:4px 9px;border:1px solid #E0B4B4;background:#FFF4F4;color:#A02020;border-radius:3px;cursor:pointer;margin-left:auto;">Verwerfen</button>' +
           '</div>' +
           '<div class="sram-bk-detbox" id="det-' + esc(k) + '" style="display:none;margin-top:8px;"></div>' +
           '</div>';
    });

    // Sammelknopf: bei mehreren Sicherungen ist Einzelklicken muehsam.
    // Absichtlich zurueckhaltend gestaltet und mit Rueckfrage - das Loeschen
    // ist nicht umkehrbar, und fehlgeschlagene Staende sind die wertvollsten.
    if (karten.length > 1) {
      h += '<div style="display:flex;justify-content:flex-end;margin:10px 0 2px;">' +
           '<button id="sram-bk-delall" style="font-size:11px;padding:5px 11px;border:1px solid #E0B4B4;' +
           'background:#FFFFFF;color:#A02020;border-radius:3px;cursor:pointer;' +
           'font-family:Arial,Helvetica,sans-serif;">Alle ' + karten.length + ' Sicherungen verwerfen</button>' +
           '</div>';
    }
  }

  // Protokoll
  const fehlerAnzahl = logArr.filter(e => e.type === 'speichern-fehlgeschlagen' || e.type === 'sitzung-abgelaufen').length;
  h += '<div style="margin:14px 0 6px;">' +
       '<button id="sram-bk-logtoggle" style="background:none;border:none;padding:0;cursor:pointer;' +
       'font-weight:700;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#777;' +
       'font-family:Arial,Helvetica,sans-serif;">' +
       (logOpen ? '\u25BC' : '\u25B6') + ' Speicherversuche (' + logArr.length + ')' +
       (fehlerAnzahl ? ' <span style="background:#C62828;color:#fff;border-radius:9px;padding:0 6px;font-size:10px;">' + fehlerAnzahl + '</span>' : '') +
       '</button></div>';
  if (!logOpen) {
    h += '';
  } else if (!logArr.length) {
    h += '<div style="color:#666;background:#F7F7F7;border:1px solid #E5E5E5;border-radius:4px;padding:9px;">Noch nichts protokolliert.</div>';
  } else {
    h += '<div style="border:1px solid #E5E5E5;border-radius:4px;overflow:hidden;">';
    logArr.slice(0, 20).forEach((e, i) => {
      const bad = e.type === 'speichern-fehlgeschlagen' || e.type === 'sitzung-abgelaufen';
      h += '<div style="padding:7px 9px;border-bottom:' + (i === 19 ? 'none' : '1px solid #F0F0F0') + ';background:' + (bad ? '#FFF8F8' : '#fff') + ';">' +
           '<div><span style="color:' + (bad ? '#C62828' : '#1D9E75') + ';font-weight:700;">' + (bad ? '✖' : '✔') + ' ' + esc(e.type) + '</span>' +
           (e.order ? ' <span style="background:#EEE;color:#444;font-size:10.5px;font-weight:700;border-radius:2px;padding:1px 5px;">Auftrag ' + esc(e.order) + '</span>' : '') +
           ' <span style="color:#888;font-size:11px;">HTTP ' + esc(e.status) + ' · ' + esc(e.method) + ' · ' + fmtAge(e.ts) + '</span></div>';
      if (e.snippet) {
        h += '<div style="margin-top:4px;"><button class="sram-bk-snip" data-i="' + i + '" style="font-size:10.5px;padding:2px 7px;border:1px solid #C7C7C7;background:#F7F7F7;border-radius:3px;cursor:pointer;">Fehlertext anzeigen</button>' +
             '<div id="snip-' + i + '" style="display:none;margin-top:5px;"></div></div>';
      }
      h += '</div>';
    });
    h += '</div>';
  }

  body.innerHTML = h;

  // Aktionen verdrahten
  body.querySelectorAll('.sram-bk-det').forEach(b => b.addEventListener('click', () => {
    const k = b.getAttribute('data-k');
    const box = document.getElementById('det-' + k);
    if (!box) return;
    if (box.style.display === 'block') {
      box.style.display = 'none'; b.textContent = 'Inhalt anzeigen';
      delete openDetails[k];
      return;
    }
    box.style.display = 'block';
    b.textContent = 'Inhalt ausblenden';
    box.innerHTML = renderDetail(lsGet(k, null));
    openDetails[k] = true;
    wireRestore(box, k);
  }));

  // Nach einer Aktualisierung die vorher offenen Inhalte wieder aufklappen
  Object.keys(openDetails).forEach(k => {
    const box = document.getElementById('det-' + k);
    const btn = body.querySelector('.sram-bk-det[data-k="' + k + '"]');
    if (box && btn) {
      box.style.display = 'block';
      btn.textContent = 'Inhalt ausblenden';
      box.innerHTML = renderDetail(lsGet(k, null));
      wireRestore(box, k);
    } else {
      delete openDetails[k];
    }
  });

  body.querySelectorAll('.sram-bk-cp').forEach(b => b.addEventListener('click', () => {
    const s = lsGet(b.getAttribute('data-k'), null);
    if (!s) return;
    const txt = plainText(s);
    navigator.clipboard.writeText(txt).then(() => {
      b.textContent = '✔ kopiert';
      setTimeout(() => { b.textContent = 'Als Text kopieren'; }, 2500);
    }).catch(() => { b.textContent = '✖ nicht möglich'; });
  }));

  wireGoto(body);

  // Hauptknopf jeder Karte verdrahten
  body.querySelectorAll('.sram-bk-restore-all').forEach(b => {
    const k = b.getAttribute('data-k');
    const ziel = body.querySelector('.sram-bk-restore-result[data-k="' + k + '"]');
    wireRestoreButton(b, ziel, k);
  });

  body.querySelectorAll('.sram-bk-clearflag').forEach(b => b.addEventListener('mousedown', e => e.preventDefault()));
  body.querySelectorAll('.sram-bk-clearflag').forEach(b => b.addEventListener('click', () => {
    const k = b.getAttribute('data-k');
    const s2 = lsGet(k, null);
    if (!s2) return;
    delete s2.saveState;
    lsSet(k, s2);
    renderBody();
    updateBadge();
  }));

  body.querySelectorAll('.sram-bk-del').forEach(b => b.addEventListener('click', () => {
    const k = b.getAttribute('data-k');
    if (!window.confirm('Diese Sicherung wirklich verwerfen?\n\n(Betrifft nur die lokale Sicherung, nicht den Auftrag im Portal.)')) return;
    try { localStorage.removeItem(k); } catch (e) {}
    lastFp = null;
    renderBody();
    updateBadge();
  }));

  // Alles verwerfen
  const da = document.getElementById('sram-bk-delall');
  if (da) {
    da.addEventListener('mousedown', e => e.preventDefault());
    da.addEventListener('click', () => {
      const keys = listBackupKeys();
      // Fehlgeschlagene Staende getrennt nennen: genau die braucht man im
      // Ernstfall, und sie sind nach dem Loeschen nicht wiederherstellbar.
      let fehl = 0;
      keys.forEach(k => {
        const s = lsGet(k, null);
        if (s && s.saveState && (s.saveState.state === 'fehlgeschlagen' || s.saveState.state === 'sitzung-abgelaufen')) fehl++;
      });
      const frage = 'Alle ' + keys.length + ' Sicherungen verwerfen?\n\n' +
        (fehl ? 'Darunter ' + fehl + ' mit fehlgeschlagenem Speichern - genau die braucht man im Ernstfall.\n\n' : '') +
        'Das laesst sich nicht rueckgaengig machen. Die Auftraege im Portal bleiben unberuehrt.';
      if (!window.confirm(frage)) return;
      keys.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
      renderBody();
      updateBadge();
    });
  }

  const lt = document.getElementById('sram-bk-logtoggle');
  if (lt) {
    lt.addEventListener('mousedown', e => e.preventDefault());
    lt.addEventListener('click', () => { logOpen = !logOpen; renderBody(); });
  }

  body.querySelectorAll('.sram-bk-snip').forEach(b => b.addEventListener('click', () => {
    const i = parseInt(b.getAttribute('data-i'), 10);
    const arr = lsGet(KEY_LOG, []).slice().reverse();
    const box = document.getElementById('snip-' + i);
    if (!box || !arr[i]) return;
    if (box.style.display === 'block') { box.style.display = 'none'; b.textContent = 'Fehlertext anzeigen'; return; }
    box.style.display = 'block';
    b.textContent = 'Fehlertext ausblenden';
    const ta = document.createElement('textarea');
    ta.readOnly = true;
    ta.value = arr[i].snippet || '';
    ta.style.cssText = 'width:100%;height:200px;font-family:monospace;font-size:10.5px;border:1px solid #E5E5E5;border-radius:3px;padding:6px;background:#FAFAFA;';
    box.innerHTML = '';
    box.appendChild(ta);
  }));
}

// ── Zurueckschreiben in die Portalfelder ────────────────────────────
// Genutzt wird die Feldlogik aus dem Textteil (findFieldByLabel,
// isFieldEditable, die SAP-kompatiblen Schreibwege). Sie liegt in einem
// eigenen Funktionsblock, deshalb wird sie ueber window.__sramFieldApi
// bereitgestellt. Doppelt implementieren waere eine Fehlerquelle: die
// Besonderheiten (SAPUI5-Control-API, gesperrte Felder, iframes) stecken
// alle dort drin.
// Die Beschriftungen der Zielfelder unterscheiden sich je Standort
// (Deutschland: "Interne Info", Australien: "Internal Info"). Sie werden
// deshalb aus der Bruecke bezogen, die sie im Textteil selbst ermittelt.
function feldZuordnung() {
  const api = fieldApi();
  const l = (api && api.labels) || {};
  return [
    { key: 'TextIntMemo',  label: l.TextIntMemo  || 'Internal Memo', anzeige: 'Internal Memo' },
    { key: 'TextShipNote', label: l.TextShipNote || 'Shipping Note', anzeige: 'Shipping Note' },
    { key: 'TextHeadNote', label: l.TextHeadNote || 'Header Note',   anzeige: 'Header Note' }
  ];
}

function fieldApi() {
  try { return window.__sramFieldApi || (window.top && window.top.__sramFieldApi) || null; }
  catch (e) { return null; }
}

function restoreTexts(snap) {
  const api = fieldApi();
  if (!api) return [{ ok: false, feld: '-', meldung: 'Feldlogik nicht verfuegbar (laeuft der Textteil?)' }];

  const ergebnis = [];
  feldZuordnung().forEach(f => {
    const text = (snap.texts && snap.texts[f.key]) || '';
    if (!text) { ergebnis.push({ ok: null, feld: f.anzeige, meldung: 'in der Sicherung leer, uebersprungen' }); return; }

    let el = null;
    try { el = api.findFieldByLabel(f.label); } catch (e) {}
    if (!el) { ergebnis.push({ ok: false, feld: f.anzeige, meldung: 'Feld im Portal nicht gefunden' }); return; }

    let editierbar = true;
    try { editierbar = api.isFieldEditable(el); } catch (e) {}
    if (!editierbar) { ergebnis.push({ ok: false, feld: f.anzeige, meldung: 'gesperrt - erst "Edit" klicken' }); return; }

    // Vorhandenen Inhalt NICHT ueberschreiben: lieber ueberspringen als
    // etwas zerstoeren, das der Bearbeiter gerade getippt hat.
    let aktuell = '';
    try { aktuell = api.readField(el) || ''; } catch (e) {}
    if (aktuell.trim()) { ergebnis.push({ ok: null, feld: f.anzeige, meldung: 'Feld ist nicht leer, uebersprungen' }); return; }

    let modus = null;
    try { modus = api.writeField(el, text); } catch (e) { modus = 'fehler'; }
    if (modus === 'field') ergebnis.push({ ok: true, feld: f.anzeige, meldung: text.length + ' Zeichen eingefuegt' });
    else if (modus === 'locked') ergebnis.push({ ok: false, feld: f.anzeige, meldung: 'gesperrt - in die Zwischenablage kopiert' });
    else if (modus === 'clipboard') ergebnis.push({ ok: false, feld: f.anzeige, meldung: 'kein Ziel - in die Zwischenablage kopiert' });
    else ergebnis.push({ ok: false, feld: f.anzeige, meldung: 'Schreiben fehlgeschlagen' });
  });
  return ergebnis;
}

// ── Materialien wieder anlegen ──────────────────────────────────────
// Das rote Plus ist eine sap.ui.table.RowAction. SAPUI5 rendert diese
// Zeilenaktionen in einem eigenen Container NEBEN der Tabelle, nicht in
// den Zeilen selbst, und eine Zuordnung ueber IDs gibt es nicht. Sie
// laeuft daher ueber die vertikale Ueberlappung.
//
// Wichtig ist die Hunderter-Logik: 100, 200, 300 sind die Produkte,
// 101, 201 das jeweils zugehoerige Material. Jedes Produkt hat sein
// eigenes Plus. Ein Klick an der falschen Zeile wuerde das Material dem
// falschen Produkt zuordnen - daher die Gegenpruefung vor dem Klick.

function normItem(v) { return String(v == null ? '' : v).replace(/^0+/, ''); }

function findItemsTable() {
  const api = fieldApi();
  const docs = (api && api.allDocs) ? api.allDocs() : [document];
  for (const doc of docs) {
    try {
      const w = doc.defaultView;
      if (!(w && w.sap && w.sap.ui && w.sap.ui.core && w.sap.ui.core.Element)) continue;
      const all = w.sap.ui.core.Element.registry.all();
      for (const id in all) {
        if (!/--itemsTable$/.test(id)) continue;
        const tbl = all[id];
        const b = tbl.getBinding && (tbl.getBinding('rows') || tbl.getBinding('items'));
        if (b) return { tbl: tbl, binding: b, w: w, doc: doc };
      }
    } catch (e) {}
  }
  return null;
}

function findPlusForItem(tc, itemNo) {
  const ctxs = tc.binding.getContexts(0, 200) || [];
  let idx = -1;
  ctxs.forEach((c, i) => {
    const o = c.getObject() || {};
    if (normItem(o.Item) === normItem(itemNo)) idx = i;
  });
  if (idx < 0) return { fehler: 'Produktzeile ' + itemNo + ' nicht in der Tabelle gefunden' };

  const rows = tc.tbl.getRows ? tc.tbl.getRows() : [];
  const row = rows[idx];
  const dom = row && row.getDomRef && row.getDomRef();
  if (!dom) return { fehler: 'Zeile ' + itemNo + ' nicht sichtbar - bitte in der Tabelle dorthin scrollen' };
  const rb = dom.getBoundingClientRect();

  const rowCtx = row.getBindingContext('order') || row.getBindingContext();
  const rowItem = rowCtx && rowCtx.getObject() && rowCtx.getObject().Item;
  if (normItem(rowItem) !== normItem(itemNo)) {
    return { fehler: 'Sicherheitsabbruch: Zeile passt nicht zu Position ' + itemNo };
  }

  const aktionen = Array.from(tc.doc.querySelectorAll('div.sapUiTableAction'));
  for (const a of aktionen) {
    const ab = a.getBoundingClientRect();
    if (!ab.width && !ab.height) continue;
    const mitte = ab.top + ab.height / 2;
    if (mitte < rb.top || mitte > rb.bottom) continue;
    const icon = a.querySelector('span[class*="sapUiIcon"]') || a;
    return { icon: icon, aktion: a, zeileIndex: idx };
  }
  return { fehler: 'Kein Plus bei Position ' + itemNo + ' gefunden (nur Produktzeilen haben eines)' };
}

// nurLeere = true: vorhandene Werte werden nicht angetastet. Das wird beim
// Auffuellen BESTEHENDER Produktzeilen gebraucht - dort darf nichts
// ueberschrieben werden, was der Bearbeiter schon eingetragen hat.
// Vorgabewerte, die das Portal von sich aus eintraegt. Sie muessen als
// "leer" gelten, sonst wird ein gesicherter Wert nicht zurueckgeschrieben:
// NetValue steht nach einem Fehlschlag auf "0.00", und meine frueher Pruefung
// "ist das Feld leer?" hat das als belegt gewertet - der vom Bearbeiter
// eingetragene Preis kam dadurch nicht zurueck.
// Die Reihenfolge ist zwingend, nicht nur guenstig:
//   1. Materialnummer  - danach laedt das Portal die erlaubten Item
//      Categories passend zum Material nach (im Testauftrag hatte die
//      Produktzeile nur ZTAX, ein Nachtrag fuenf Werte, ein anderer zwei)
//   2. Item Category   - muss stehen, bevor die Preisfelder freigeschaltet
//      werden
//   3. Manual Price    - der Haken schaltet das Preisfeld erst frei
//   4. Net Value       - erst danach laesst sich der Preis eintragen
// In anderer Reihenfolge verwirft das Portal die Eingaben. Zwischen den
// Phasen wird gewartet, damit das Portal nachladen kann.
const PHASEN = [['Material', 'Quantity'], ['ItemCategory'], ['ManualPriceIndicator'], ['NetValue']];

// Alle Felder, die eine eigene Phase haben - in der Abschlussphase werden
// sie uebersprungen, weil sie dort schon gesetzt sind.
const VORRANG = ['Material', 'Quantity', 'ItemCategory', 'ManualPriceIndicator', 'NetValue'];

// Fuellt eine Zeile in den oben festgelegten Phasen und meldet das Ergebnis
// gesammelt, sobald alle Phasen durch sind.
// Wartet, bis die Auswahllisten dieser Zeile gefuellt sind.
//
// Gemessen: Nach Eingabe der Materialnummer brauchte das Portal rund
// 1050 ms, bis die Item Categories geladen waren - nach 350 und 700 ms war
// die Liste noch leer. Eine feste Pause ist deshalb untauglich: zu kurz
// verliert Werte, zu lang macht den Vorgang unnoetig langsam. Darum wird
// gezielt gewartet, bis die Liste Einträge hat.
//
// Wichtig: Es wird NICHTS ueber erwartete Werte angenommen. Werk und
// Lagerort unterscheiden sich je Standort und Material - im Testauftrag
// standen zwei Werke und zehn Lagerorte zur Wahl. Gesetzt wird immer das,
// was in der Sicherung stand.
function warteAufAuswahl(tc, rowIndex, felder, daten, fertig, versuch) {
  versuch = versuch || 0;
  const rows = tc.tbl.getRows ? tc.tbl.getRows() : [];
  const row = rows[rowIndex];
  if (!row || versuch > 20) { fertig(); return; }      // max. ca. 3 s
  let warten = false;
  (row.getCells ? row.getCells() : []).forEach(c => {
    try {
      const typ = c.getMetadata().getName();
      if (!/\.(Select|ComboBox)$/.test(typ)) return;
      const bi = c.getBindingInfo('selectedKey') || c.getBindingInfo('value');
      const pfad = bi && bi.parts && bi.parts[0] && bi.parts[0].path;
      if (!pfad) return;
      const feld = String(pfad).split('/').pop();
      if (felder && felder.indexOf(feld) < 0) return;

      // Nur warten, wenn fuer dieses Feld ueberhaupt ein Wert gesichert ist.
      // Sonst lief der Vorgang in die volle Zeitueberschreitung: Die
      // Produktzeile hat beim Lagerort regulaer NULL Auswahlmoeglichkeiten,
      // und darauf zu warten kostete jedes Mal drei Sekunden.
      const ziel = daten ? daten[feld] : undefined;
      if (ziel === null || ziel === undefined || ziel === '') return;

      // Steht der gesuchte Wert schon in der Liste? Dann ist sie geladen.
      const schluessel = (c.getItems() || []).map(x => { try { return String(x.getKey()); } catch (e) { return ''; } });
      if (schluessel.indexOf(String(ziel)) < 0) warten = true;
    } catch (e) {}
  });
  if (!warten) { fertig(); return; }
  setTimeout(() => warteAufAuswahl(tc, rowIndex, felder, daten, fertig, versuch + 1), 150);
}

function fuelleInPhasen(tc, rowIndex, daten, erlaubt, nurLeere, fertig) {
  const schritte = PHASEN.concat([null]);   // null = alle uebrigen Felder
  let gesetzt = 0, offen = [], i = 0;
  (function naechstePhase() {
    if (i >= schritte.length) { fertig({ ok: gesetzt > 0, gesetzt: gesetzt, offen: offen }); return; }
    const phase = schritte[i];

    // Phase ueberspringen, wenn dafuer nichts gesichert ist - sonst wird fuer
    // jede leere Phase gewartet, obwohl es nichts zu schreiben gibt.
    const etwasZuTun = !phase || phase.some(f => {
      const v = daten ? daten[f] : undefined;
      return v !== null && v !== undefined && v !== '';
    });
    if (!etwasZuTun) { i++; naechstePhase(); return; }

    warteAufAuswahl(tc, rowIndex, phase, daten, () => {
      let r = { gesetzt: 0, offen: [] };
      try { r = fillRow(tc, rowIndex, daten, erlaubt, nurLeere, phase); } catch (e) {}
      gesetzt += r.gesetzt;
      offen = offen.concat(r.offen);
      i++;
      setTimeout(naechstePhase, 120);
    });
  })();
}

function istVorgabe(v) {
  if (v === null || v === undefined || v === '' || v === false) return true;
  const s = String(v).trim().replace(',', '.');
  return s === '0' || s === '0.0' || s === '0.00';
}

// nurFelder: begrenzt den Durchgang auf diese Felder (null = alle uebrigen).
// Gebraucht fuer die Reihenfolge beim Wiederanlegen: Das Portal laedt die
// erlaubten Item Categories NACH der Materialnummer. Im Testauftrag hatte
// die Produktzeile nur ZTAX zur Wahl, ein Nachtrag fuenf Werte und ein
// anderer zwei - die Liste haengt also am Material. Wird die Kategorie vor
// dem Material gesetzt, ist die Liste noch leer und der Wert faellt weg.
function fillRow(tc, rowIndex, daten, erlaubt, nurLeere, nurFelder) {
  const rows = tc.tbl.getRows ? tc.tbl.getRows() : [];
  const row = rows[rowIndex];
  if (!row) return { ok: false, gesetzt: 0, offen: ['neue Zeile nicht erreichbar'] };
  let gesetzt = 0; const offen = [];
  const cells = row.getCells ? row.getCells() : [];
  cells.forEach(c => {
    try {
      const bi = c.getBindingInfo && (c.getBindingInfo('value') || c.getBindingInfo('selectedKey') || c.getBindingInfo('selected'));
      const pfad = bi && bi.parts && bi.parts[0] && bi.parts[0].path;
      if (!pfad) return;
      const feld = String(pfad).split('/').pop();
      if (!(feld in daten)) return;
      if (erlaubt && erlaubt.indexOf(feld) < 0) return;
      if (nurFelder && nurFelder.indexOf(feld) < 0) return;
      if (!nurFelder && VORRANG.indexOf(feld) >= 0) return;   // im ersten Durchgang erledigt
      const wert = daten[feld];
      if (wert === null || wert === undefined || wert === '') return;

      if (nurLeere) {
        // Steht im Feld schon etwas? Dann nicht anfassen.
        let aktuell = null;
        try {
          if (typeof c.getSelectedKey === 'function' && /\.(Select|ComboBox)$/.test(c.getMetadata().getName())) aktuell = c.getSelectedKey();
          else if (typeof c.getValue === 'function') aktuell = c.getValue();
          else if (typeof c.getSelected === 'function') aktuell = c.getSelected();
        } catch (e) {}
        // Stimmt der Wert schon mit der Sicherung ueberein? Dann nichts tun.
        if (String(aktuell) === String(wert)) return;

        // Unterschieden wird nach Art des Feldes, nicht nach erwarteten Werten:
        //
        // Auswahlfelder und Haken werden vom Portal selbst vorbelegt - nach
        // Eingabe der Materialnummer wurde im Test etwa ZTDN vorausgewaehlt,
        // obwohl ZTAD gesichert war. Eine Vorauswahl darf daher ueberschrieben
        // werden, sonst kaeme der gesicherte Wert nie zurueck.
        //
        // Freie Textfelder (Preis, Seriennummer, Datum) tippt dagegen ein
        // Mensch. Steht dort etwas anderes als in der Sicherung und nicht
        // bloss eine Null, wurde nach dem Fehlschlag eingegriffen - das wird
        // nicht zerstoert, sondern gemeldet.
        const istAuswahl2 = /\.(Select|ComboBox|CheckBox|Switch)$/.test(c.getMetadata().getName());
        if (!istAuswahl2 && !istVorgabe(aktuell)) {
          offen.push(feld + ' (abweichend gefuellt: ' + String(aktuell).slice(0, 20) + ', uebersprungen)');
          return;
        }
      }

      // Der Schreibweg wird nach dem CONTROL-TYP entschieden, nicht nach der
      // Verfuegbarkeit einer Methode: sap.m.Select bringt ebenfalls ein
      // setValue() mit, das dort aber nichts bewirkt. Eine Pruefung
      // "hat setValue?" waere bei allen Dropdowns (Symptom, Status, Item
      // Category, Plant, Storage Loc.) ins Leere gelaufen.
      const typ = c.getMetadata().getName();
      const istAuswahl  = /\.(Select|ComboBox|MultiComboBox)$/.test(typ);
      const istHaken    = /\.(CheckBox|Switch)$/.test(typ);
      const istTextfeld = /\.(Input|TextArea|MaskInput|DatePicker)$/.test(typ);

      if (istAuswahl) {
        const schluessel = String(wert);
        let items = [];
        try { items = c.getItems ? (c.getItems() || []) : []; } catch (e) {}

        // In einer FRISCH angelegten Zeile ist die Auswahlliste oft noch
        // leer (bei Symptom beobachtet: 0 Eintraege). setSelectedKey wuerde
        // dann ins Leere greifen. Deshalb in diesem Fall direkt in das
        // Datenmodell schreiben - der Wert erscheint, sobald die Liste
        // nachgeladen ist, und wird beim Speichern mitgesendet.
        if (!items.length) {
          let viaModell = false;
          try {
            const ctx = row.getBindingContext('order') || row.getBindingContext();
            if (ctx && ctx.getModel && ctx.getModel().setProperty) {
              ctx.getModel().setProperty(pfad, schluessel, ctx);
              const o = ctx.getObject() || {};
              viaModell = String(o[feld]) === schluessel;
            }
          } catch (e) {}
          if (viaModell) { gesetzt++; return; }
          offen.push(feld + ' (Auswahlliste leer, Wert nicht setzbar)');
          return;
        }

        if (!items.some(it => String(it.getKey ? it.getKey() : '') === schluessel)) {
          offen.push(feld + ' (Auswahl ' + schluessel + ' nicht in der Liste)');
          return;
        }
        c.setSelectedKey(schluessel);
        try { if (typeof c.fireChange === 'function') c.fireChange({ selectedItem: c.getSelectedItem ? c.getSelectedItem() : null }); } catch (e) {}
        try { if (c.getSelectedKey && String(c.getSelectedKey()) !== schluessel) { offen.push(feld + ' (nicht uebernommen)'); return; } } catch (e) {}
        gesetzt++;
      } else if (istHaken && typeof wert === 'boolean') {
        if (typeof c.setSelected === 'function') c.setSelected(wert);
        else if (typeof c.setState === 'function') c.setState(wert);
        try { if (typeof c.fireSelect === 'function') c.fireSelect({ selected: wert }); } catch (e) {}
        gesetzt++;
      } else if (istTextfeld && typeof c.setValue === 'function') {
        c.setValue(String(wert));
        try { if (typeof c.fireChange === 'function') c.fireChange({ value: String(wert) }); } catch (e) {}
        try { if (c.getValue && String(c.getValue()) !== String(wert)) { offen.push(feld + ' (nicht uebernommen)'); return; } } catch (e) {}
        gesetzt++;
      } else {
        offen.push(feld + ' (' + typ.split('.').pop() + ' nicht beschreibbar)');
      }
    } catch (e) {}
  });
  return { ok: gesetzt > 0, gesetzt: gesetzt, offen: offen };
}

// Fuellt die Felder BESTEHENDER Positionszeilen wieder auf.
//
// Hintergrund: Die Produktzeile selbst (100, 200, ...) kommt nach einem
// Fehlschlag vom Backend zurueck, ihre Eingabefelder sind aber leer.
// Genau dort stehen Symptom, Serial Number, Status, Delivery Date,
// Item Text, Purchase Date und CQF Number - im Test fehlte das Symptom,
// weil das Zurueckschreiben bisher nur Kopftexte und neue Materialien
// bearbeitet hat.
function restoreItemFields(snap, fertig) {
  const tc = findItemsTable();
  if (!tc) { fertig([{ ok: false, text: 'Positions-Tabelle nicht gefunden' }]); return; }

  const erlaubt = Array.isArray(snap.editableFields) ? snap.editableFields : null;
  const melde = [];
  const ctxs = tc.binding.getContexts(0, 200) || [];
  const rows = tc.tbl.getRows ? tc.tbl.getRows() : [];

  // Nur Produktzeilen; Nachtraege laufen ueber restoreMaterials.
  const aufgaben = (snap.items || []).filter(it => !it._parentItem && it.Item);
  if (!aufgaben.length) { fertig([{ ok: null, text: 'keine Positionsfelder zu fuellen' }]); return; }

  // Zeilen werden NACHEINANDER gefuellt, nicht parallel: jede Zeile laeuft
  // durch die Phasen Material -> Item Category -> Manual Price -> Net Value,
  // und zwei Zeilen gleichzeitig wuerden sich dabei in die Quere kommen.
  let n = 0;
  (function naechsteZeile() {
    if (n >= aufgaben.length) { fertig(melde); return; }
    const it = aufgaben[n++];
    let idx = -1;
    ctxs.forEach((c, i) => {
      const o = c.getObject() || {};
      if (normItem(o.Item) === normItem(it.Item)) idx = i;
    });
    if (idx < 0) { melde.push({ ok: false, text: 'Position ' + it.Item + ': Zeile nicht gefunden' }); naechsteZeile(); return; }
    if (!rows[idx]) { melde.push({ ok: false, text: 'Position ' + it.Item + ': Zeile nicht sichtbar' }); naechsteZeile(); return; }

    fuelleInPhasen(tc, idx, it._all || it, erlaubt, true, (res) => {
      if (res.gesetzt) {
        melde.push({ ok: true, text: 'Position ' + it.Item + ': ' + res.gesetzt + ' Feld(er) gefuellt' +
          (res.offen.length ? ' (' + res.offen.length + ' uebersprungen)' : '') });
      } else {
        melde.push({ ok: null, text: 'Position ' + it.Item + ': nichts zu fuellen' });
      }
      naechsteZeile();
    });
  })();
}

function restoreMaterials(snap, fertig) {
  const api = fieldApi();
  const melde = [];
  if (!api || !api.simulateRealClick) { fertig([{ ok: false, text: 'Klick-Logik nicht verfuegbar (laeuft der Textteil?)' }]); return; }

  const tc = findItemsTable();
  if (!tc) { fertig([{ ok: false, text: 'Positions-Tabelle nicht gefunden - ist der Auftrag im Bearbeitungsmodus?' }]); return; }

  const erlaubt = Array.isArray(snap.editableFields) ? snap.editableFields : null;

  // Doppelte Zeilen vermeiden, wenn der Knopf mehrmals gedrueckt wird.
  // Der Vergleich laeuft ueber ANZAHLEN, nicht ueber "gibt es diese
  // Materialnummer schon": unter einer Position kann dieselbe Nummer
  // mehrfach berechtigt vorkommen (im Testauftrag lag 87.0100.999.502
  // zweimal unter Position 100). Angelegt wird daher nur die Differenz
  // zwischen Soll (Sicherung) und Ist (Auftrag).
  function istBestand() {
    const zaehler = {};
    try {
      const ctxs = tc.binding.getContexts(0, 200) || [];
      let aktuellerParent = null;
      ctxs.forEach(c => {
        const o = c.getObject() || {};
        const istNachtrag = /\/Actuals\/\d+$/.test(c.getPath());
        if (!istNachtrag) { aktuellerParent = normItem(o.Item); return; }
        if (!o.Material) return;                       // leere, noch nicht gefuellte Zeile
        const key = aktuellerParent + '|' + String(o.Material).replace(/\./g, '');
        zaehler[key] = (zaehler[key] || 0) + 1;
      });
    } catch (e) {}
    return zaehler;
  }

  const bestand = istBestand();
  const uebersprungen = [];
  const aufgaben = [];
  const sollZaehler = {};

  (snap.items || []).forEach(i => {
    if (!i._parentItem) return;
    const key = normItem(i._parentItem) + '|' + String(i.Material || '').replace(/\./g, '');
    sollZaehler[key] = (sollZaehler[key] || 0) + 1;
    const schonDa = bestand[key] || 0;
    if (sollZaehler[key] <= schonDa) {
      uebersprungen.push({ ok: null, text: i.Material + ' bei Position ' + i._parentItem + ': liegt bereits im Auftrag, uebersprungen' });
      return;
    }
    aufgaben.push({ parent: i._parentItem, mat: i });
  });

  if (!aufgaben.length) {
    fertig(uebersprungen.length ? uebersprungen
      : [{ ok: null, text: 'keine nachgetragenen Materialien in der Sicherung' }]);
    return;
  }
  uebersprungen.forEach(u => melde.push(u));

  let n = 0;
  function naechste() {
    if (n >= aufgaben.length) { fertig(melde); return; }
    const a = aufgaben[n++];
    const daten = a.mat._all || a.mat;

    const plus = findPlusForItem(tc, a.parent);
    if (plus.fehler) { melde.push({ ok: false, text: a.mat.Material + ' -> ' + plus.fehler }); naechste(); return; }

    const vorher = (tc.binding.getContexts(0, 200) || []).length;
    try { api.simulateRealClick(plus.icon); }
    catch (e) { melde.push({ ok: false, text: a.mat.Material + ' -> Klick auf das Plus fehlgeschlagen' }); naechste(); return; }

    let versuche = 0;
    (function warte() {
      versuche++;
      const ctxs = tc.binding.getContexts(0, 200) || [];
      if (ctxs.length > vorher) {
        let neuIdx = -1;
        ctxs.forEach((c, idx) => {
          const o = c.getObject() || {};
          if (/\/Actuals\/\d+$/.test(c.getPath()) && !o.Material) neuIdx = idx;
        });
        if (neuIdx < 0) neuIdx = ctxs.length - 1;
        fuelleInPhasen(tc, neuIdx, daten, erlaubt, false, (res) => {
          melde.push({
            ok: res.ok,
            text: a.mat.Material + ' bei Position ' + a.parent + (res.ok
              ? ': angelegt, ' + res.gesetzt + ' Felder gefuellt' + (res.offen.length ? ' (offen: ' + res.offen.join(', ') + ')' : '')
              : ': Zeile angelegt, Felder konnten nicht gefuellt werden')
          });
          setTimeout(naechste, 400);
        });
        return;
      }
      if (versuche < 12) { setTimeout(warte, 250); return; }
      melde.push({ ok: false, text: a.mat.Material + ' -> keine neue Zeile erschienen' });
      naechste();
    })();
  }
  naechste();
}

// Korrespondenz-Entwurf zurueckschreiben. Nutzt die Sonderbehandlung aus
// dem Textteil: das Feld traegt kein passendes Label und erscheint erst,
// wenn "Write Message" geklickt wurde. Diese Logik dort wiederzuverwenden
// ist sicherer, als sie hier nachzubauen.
function restoreCorrespondence(snap, fertig) {
  // Zu schreiben ist: ein noch offener Entwurf, und/oder die im Modell
  // gesicherten, aber noch nicht gespeicherten Nachrichten.
  const stuecke = [];
  if (Array.isArray(snap.correspondence)) {
    snap.correspondence.forEach(c => { const x = korrText(c); if (x) stuecke.push(x); });
  }
  const entwurfText = snap.correspondenceDraft && snap.correspondenceDraft.text;
  if (entwurfText && stuecke.indexOf(entwurfText) < 0) stuecke.push(entwurfText);

  if (!stuecke.length) { fertig([{ ok: null, text: 'Korrespondenz: nichts gesichert' }]); return; }

  // Mehrere Nachrichten lassen sich nicht automatisch nacheinander
  // abschicken - dafuer muesste jeweils "Ok" im Dialog gedrueckt werden,
  // und das wuerde Nachrichten ungeprueft versenden. Deshalb wird die
  // erste eingefuegt und der Rest zum Uebernehmen angezeigt.
  const entwurf = stuecke[0];
  const weitere = stuecke.slice(1);

  const api = fieldApi();
  if (!api || !api.resolveCorrespondenceField) {
    fertig([{ ok: false, text: 'Korrespondenz: Logik nicht verfuegbar (laeuft der Textteil?)' }]);
    return;
  }

  api.resolveCorrespondenceField(function (el) {
    if (!el) {
      fertig([{ ok: false, text: 'Korrespondenz: Feld nicht gefunden - bitte "Write Message" oeffnen' }]);
      return;
    }
    let vorhanden = '';
    try { vorhanden = api.readField(el) || ''; } catch (e) {}
    if (vorhanden.trim()) {
      fertig([{ ok: null, text: 'Korrespondenz: Feld ist nicht leer, uebersprungen' }]);
      return;
    }
    let modus = null;
    try { modus = api.writeField(el, entwurf); } catch (e) { modus = 'fehler'; }
    const rest = weitere.length
      ? [{ ok: null, text: 'Korrespondenz: ' + weitere.length + ' weitere Nachricht(en) bitte einzeln uebernehmen - Text unter "Inhalt anzeigen"' }]
      : [];
    if (modus === 'field') fertig([{ ok: true, text: 'Korrespondenz: ' + entwurf.length + ' Zeichen eingefuegt' }].concat(rest));
    else if (modus === 'locked') fertig([{ ok: false, text: 'Korrespondenz: Feld gesperrt - in die Zwischenablage kopiert' }]);
    else if (modus === 'clipboard') fertig([{ ok: false, text: 'Korrespondenz: kein Ziel - in die Zwischenablage kopiert' }]);
    else fertig([{ ok: false, text: 'Korrespondenz: Schreiben fehlgeschlagen' }]);
  }, function () { /* Statusmeldungen des Textteils hier nicht anzeigen */ });
}

// Kopier-Knoepfe fuer Korrespondenz und Entwurf verdrahten. Das ist der
// verlaessliche Weg: Nachrichten lassen sich nicht automatisch abschicken
// (dafuer muesste "Ok" gedrueckt werden), kopieren und selbst einfuegen
// funktioniert dagegen immer.
// Springt in einen Auftrag. Das Portal nutzt eine Adresse mit Raute,
// die sich aus der Auftragsnummer bauen laesst. Zuerst wird nur der
// Teil hinter der Raute gesetzt - dann wechselt das Portal die Maske
// ohne Neuladen. Klappt das nicht, folgt ein vollstaendiger Aufruf.
// Vollstaendige Adresse eines Auftrags, fuer das href der Verweise.
//
// Der Grundteil kommt aus dem laufenden Fenster statt fest eingetragen zu
// sein: Das Portal ist unter b2b.sram.com erreichbar und unter der langen
// Adresse bei sramllcprodcf...hana.ondemand.com.
// ── Nutzungszaehler ──────────────────────────────────────────────────────
//
// Zaehlt, wie oft Textbausteine eingefuegt werden - um den Nutzen des
// Werkzeugs mit Zahlen statt Schaetzungen belegen zu koennen.
//
// WICHTIG, und das ist bewusst so gebaut: Der Zaehler laeuft NUR bei der unten
// hinterlegten Anmeldung. Bei allen anderen passiert gar nichts - kein
// Speichern, keine Anzeige, kein Eintrag im Browser.
//
// Grund: Ein verdeckter Zaehler ueber die Nutzung anderer Kollegen waere eine
// heimliche Leistungskontrolle und in Deutschland mitbestimmungspflichtig.
// Deshalb misst sich hier nur, wer das selbst entschieden hat.
//
// Die Zahlen bleiben im Browser. Sie werden nirgendwohin uebertragen.
const ZAEHLER_FUER = 'cteuschler@sram.com';
const KEY_ZAEHLER = 'sramTexteZaehler';
// Kennzeichen des Standorts. Alle vier Scripte schreiben in DENSELBEN
// Speicher, nur mit eigenem Kennzeichen - dadurch bleiben die Zahlen
// getrennt, auch wenn jemand mehrere Fassungen ausprobiert.
const STANDORT = 'DE';

function angemeldeteMail() {
  for (const w of [window.top, window]) {
    try {
      const u = w.sap && w.sap.ushell && w.sap.ushell.Container &&
                w.sap.ushell.Container.getUser && w.sap.ushell.Container.getUser();
      if (u && u.getEmail && u.getEmail()) return u.getEmail();
    } catch (e) {}
  }
  return null;
}

function zaehlerAktiv() {
  const m = angemeldeteMail();
  return !!(m && m.toLowerCase() === ZAEHLER_FUER.toLowerCase());
}

function zaehle(art) {
  if (!zaehlerAktiv()) return;
  try {
    const alle = JSON.parse(localStorage.getItem(KEY_ZAEHLER) || '{}');
    const tag = new Date().toISOString().slice(0, 10);
    if (!alle[tag]) alle[tag] = {};
    const schluessel = STANDORT + ':' + art;
    alle[tag][schluessel] = (alle[tag][schluessel] || 0) + 1;
    localStorage.setItem(KEY_ZAEHLER, JSON.stringify(alle));
  } catch (e) {}
}

// Abruf der Zahlen - OHNE Knopf und ohne Anzeige im Werkzeug.
//
// Aufruf in der Browser-Konsole (F12) auf einer Portalseite:
//
//     sramZahlen()            Uebersicht je Standort
//     sramZahlen(true)        zusaetzlich die Tagesliste
//     copy(sramZahlenText())  alles in die Zwischenablage
//
// Bewusst kein Knopf im Panel: Die Zahl soll fuer die Einordnung da sein,
// nicht im Arbeitsweg stehen.
function zaehlerAuswerten() {
  let alle = {};
  try { alle = JSON.parse(localStorage.getItem(KEY_ZAEHLER) || '{}'); } catch (e) {}
  const heute = new Date();
  const jeStandort = {};
  const tage = Object.keys(alle).sort();
  tage.forEach(tag => {
    const alt = (heute - new Date(tag + 'T00:00:00')) / 86400000;
    Object.keys(alle[tag]).forEach(schluessel => {
      const teile = schluessel.split(':');
      const ort = teile.length > 1 ? teile[0] : '?';
      const art = teile.length > 1 ? teile[1] : schluessel;
      const n = alle[tag][schluessel];
      if (!jeStandort[ort]) jeStandort[ort] = { gesamt: 0, woche: 0, tage: 0, arten: {} };
      jeStandort[ort].gesamt += n;
      if (alt <= 7) jeStandort[ort].woche += n;
      jeStandort[ort].arten[art] = (jeStandort[ort].arten[art] || 0) + n;
    });
  });
  // Tage je Standort zaehlen
  Object.keys(jeStandort).forEach(ort => {
    jeStandort[ort].tage = tage.filter(tag =>
      Object.keys(alle[tag]).some(k => k.indexOf(ort + ':') === 0)).length;
    jeStandort[ort].proTag = jeStandort[ort].tage
      ? Math.round(jeStandort[ort].gesamt / jeStandort[ort].tage * 10) / 10 : 0;
  });
  return { jeStandort: jeStandort, vonTag: tage[0] || null, bisTag: tage[tage.length - 1] || null, roh: alle };
}

function zaehlerAlsText() {
  const a = zaehlerAuswerten();
  const z = ['Textbausteine eingefuegt  (' + (a.vonTag || '-') + ' bis ' + (a.bisTag || '-') + ')', ''];
  z.push('Standort\tgesamt\t7 Tage\tTage\tpro Tag');
  Object.keys(a.jeStandort).sort().forEach(ort => {
    const s = a.jeStandort[ort];
    z.push(ort + '\t' + s.gesamt + '\t' + s.woche + '\t' + s.tage + '\t' + s.proTag);
  });
  z.push('', 'Tagesliste:');
  Object.keys(a.roh).sort().forEach(tag => {
    z.push(tag + '\t' + Object.keys(a.roh[tag]).map(k => k + '=' + a.roh[tag][k]).join('  '));
  });
  return z.join('\n');
}

function auftragsAdresse(nr) {
  let basis = '';
  try { const l = window.top.location; basis = l.origin + l.pathname; } catch (e) {}
  return basis + '#ServiceOrders-Create?Order=' + encodeURIComponent(nr) +
         '&sap-app-origin-hint=saas_approuter&/orderentry?editing=false';
}

// Auftragsnummer als Verweis. Dieselbe Gestaltung an allen Stellen.
function nummerVerweis(nr) {
  return '<a href="' + esc(auftragsAdresse(nr)) + '" class="sram-bk-goto" data-nr="' + esc(nr) +
         '" title="Klick öffnet hier, Rechtsklick für neuen Tab"' +
         ' style="color:#E31836;text-decoration:underline;font-weight:700;">' + esc(nr) + '</a>';
}

function gotoOrder(nr) {
  const ziel = 'https://b2b.sram.com/site#ServiceOrders-Create?Order=' + encodeURIComponent(nr) +
               '&sap-app-origin-hint=saas_approuter&/orderentry?editing=false';
  try {
    const w = window.top;
    // Warnen, wenn ein ANDERER Auftrag offen ist und Inhalt hat -
    // der Wechsel wuerde dessen nicht gespeicherte Eingaben verwerfen.
    const st = lsGet(KEY_STATUS, null);
    if (st && st.found && String(st.order) !== String(nr)) {
      const offeneTexte = st.textLens ? (st.textLens.IntMemo + st.textLens.ShipNote + st.textLens.HeadNote) : 0;
      if (offeneTexte > 0 || (st.itemCount || 0) > 0) {
        if (!w.confirm('Auftrag ' + st.order + ' ist gerade geoeffnet.\n\n' +
              'Beim Wechsel zu ' + nr + ' gehen dort nicht gespeicherte Eingaben verloren.\n' +
              'Gesichert sind sie weiterhin in diesem Fenster.\n\nWechseln?')) return;
      }
    }
    const hash = ziel.split('#')[1];
    if (w.location.hostname.indexOf('b2b.sram.com') >= 0) w.location.hash = hash;
    else w.location.href = ziel;
  } catch (e) {
    try { window.top.location.href = ziel; } catch (e2) {}
  }
}

function wireGoto(wurzel) {
  wurzel.querySelectorAll('.sram-bk-goto').forEach(a => {
    if (a.dataset.verdrahtet) return;
    a.dataset.verdrahtet = '1';
    // Kein preventDefault auf mousedown mehr: Das haette die mittlere
    // Maustaste blockiert und damit den neuen Reiter verhindert.
    a.addEventListener('click', e => {
      // Strg, Umschalt, Alt oder mittlere Maustaste: Browser machen lassen,
      // damit "in neuem Tab oeffnen" funktioniert. Die Warnung vor
      // ungespeicherten Eingaben entfaellt dort bewusst - ein neuer Reiter
      // verwirft im aktuellen Auftrag ja nichts.
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      gotoOrder(a.getAttribute('data-nr'));
    });
  });
}

function wireCopy(box, key) {
  box.querySelectorAll('.sram-bk-copykorr').forEach(b => {
    if (b.dataset.verdrahtet) return;
    b.dataset.verdrahtet = '1';
    b.addEventListener('mousedown', e => e.preventDefault());
    b.addEventListener('click', () => {
      const s = lsGet(key, null);
      if (!s) return;
      const i = b.getAttribute('data-i');
      let txt = '';
      if (i === 'draft') txt = (s.correspondenceDraft && s.correspondenceDraft.text) || '';
      else txt = korrText((s.correspondence || [])[parseInt(i, 10)] || {});
      if (!txt) return;
      const alt = b.textContent;
      navigator.clipboard.writeText(txt).then(() => {
        b.textContent = '\u2713 kopiert';
        setTimeout(() => { b.textContent = alt; }, 2500);
      }).catch(() => { b.textContent = '\u2717 nicht moeglich'; setTimeout(() => { b.textContent = alt; }, 2500); });
    });
  });
}

function wireRestore(box, key) { wireCopy(box, key); }

function wireRestoreButton(btn, ziel, key) {
  if (!btn || btn.dataset.verdrahtet) return;
  btn.dataset.verdrahtet = '1';

  function zeile(ok, text) {
    const farbe = ok === true ? '#1D9E75' : (ok === null ? '#8A8A8A' : '#C62828');
    const icon  = ok === true ? '\u2713' : (ok === null ? '\u2013' : '\u2717');
    return '<div style="color:' + farbe + ';">' + icon + ' ' + esc(text) + '</div>';
  }
  function ausgeben(html) {
    if (!ziel) return;
    ziel.style.display = 'block';
    ziel.innerHTML = '<div style="background:#F7F7F7;border:1px solid #E5E5E5;border-radius:4px;' +
      'padding:9px;font-size:11.5px;line-height:1.6;">' + html + '</div>';
  }

  btn.addEventListener('mousedown', e => e.preventDefault());
  btn.addEventListener('click', () => {
    const snap = lsGet(key, null);
    if (!snap) return;

    const nach = (snap.items || []).filter(i => i._parentItem);
    let frage = 'In Auftrag ' + snap.order + ' wird zurueckgeschrieben:\n\n';
    const tx = snap.texts || {};
    feldZuordnung().forEach(f => {
      const v = tx[f.key] || '';
      if (v) frage += '  ' + f.anzeige + ' (' + v.length + ' Zeichen, nur falls leer)\n';
    });
    const korrStuecke = [];
    if (Array.isArray(snap.correspondence)) snap.correspondence.forEach(c => { const x = korrText(c); if (x) korrStuecke.push(x); });
    if (snap.correspondenceDraft && snap.correspondenceDraft.text && korrStuecke.indexOf(snap.correspondenceDraft.text) < 0) {
      korrStuecke.push(snap.correspondenceDraft.text);
    }
    if (korrStuecke.length) {
      frage += '  Korrespondenz: ' + korrStuecke.length + ' Nachricht(en) - die erste wird zuletzt eingefuegt,\n' +
               '    der Dialog bleibt offen und muss von Hand mit "Ok" bestaetigt werden\n';
    }
    const posListe = (snap.items || []).filter(i => !i._parentItem);
    if (posListe.length) {
      frage += '  Felder der Positionen ' + posListe.map(i => i.Item).join(', ') +
               ' (Symptom, Serial, Status ... nur leere Felder)\n';
    }
    nach.forEach(i => { frage += '  Material ' + i.Material + ' bei Position ' + i._parentItem + '\n'; });
    frage += '\nDas veraendert den Auftrag im Portal. Fortfahren?';
    if (!window.confirm(frage)) return;

    btn.disabled = true;
    ausgeben('<div style="color:#7A5B00;">Wird zurueckgeschrieben...</div>');

    // 1. Texte
    const textErgebnis = restoreTexts(snap);
    let html = '<div style="font-weight:700;margin-bottom:3px;">Texte</div>' +
               textErgebnis.map(r => zeile(r.ok, r.feld + ': ' + r.meldung)).join('');

    const abschluss = () => '<div style="margin-top:7px;padding-top:6px;border-top:1px solid #E5E5E5;color:#7A5B00;">' +
      'Bitte pruefen, bevor gespeichert wird.</div>';

    // 2. Korrespondenz (oeffnet bei Bedarf "Write Message")
    const hatEntwurf = korrStuecke.length > 0;

    // Reihenfolge: Texte -> Materialien -> Korrespondenz ZULETZT.
    //
    // Die Korrespondenz muss am Ende stehen: der "Write Message"-Dialog ist
    // modal. Solange er offen ist, ist die Positionstabelle nicht
    // erreichbar, das Anlegen der Materialien wuerde also scheitern.
    // Ausserdem bleibt der Dialog danach bewusst offen stehen - der
    // Bearbeiter muss den Text selbst mit "Ok" bestaetigen, damit das
    // System weiterarbeitet. Diesen Schritt nimmt das Script absichtlich
    // nicht ab, sonst wuerden Nachrichten ungeprueft abgeschickt.
    const zumSchluss = () => {
      if (!hatEntwurf) { ausgeben(html + abschluss()); btn.disabled = false; return; }
      ausgeben(html + '<div style="font-weight:700;margin:8px 0 3px;">Korrespondenz</div>' +
               '<div style="color:#7A5B00;">\u201eWrite Message\u201c wird geoeffnet...</div>');
      restoreCorrespondence(snap, function (melde) {
        btn.disabled = false;
        ausgeben(html +
          '<div style="font-weight:700;margin:8px 0 3px;">Korrespondenz</div>' +
          melde.map(r => zeile(r.ok, r.text)).join('') +
          '<div style="margin-top:7px;padding-top:6px;border-top:1px solid #E5E5E5;color:#7A5B00;">' +
          'Der Dialog bleibt offen: bitte den Text pr&uuml;fen und mit <b>Ok</b> best&auml;tigen. ' +
          'Danach den Auftrag speichern.</div>');
      });
    };

    // Reihenfolge: Texte -> Felder bestehender Positionen -> neue
    // Materialien -> Korrespondenz. Die Positionsfelder zuerst, weil das
    // Anlegen neuer Zeilen die Tabelle umbaut.
    const dannMaterial = () => {
      if (!nach.length) { setTimeout(zumSchluss, 200); return; }
      ausgeben(html + '<div style="font-weight:700;margin:8px 0 3px;">Materialien</div>' +
               '<div style="color:#7A5B00;">Werden angelegt...</div>');
      restoreMaterials(snap, function (melde) {
        html += '<div style="font-weight:700;margin:8px 0 3px;">Materialien</div>' +
                melde.map(r => zeile(r.ok, r.text)).join('');
        setTimeout(zumSchluss, 300);
      });
    };

    const hatPositionsfelder = (snap.items || []).some(i => !i._parentItem);
    if (hatPositionsfelder) {
      ausgeben(html + '<div style="font-weight:700;margin:8px 0 3px;">Positionsfelder</div>' +
               '<div style="color:#7A5B00;">Werden gefuellt...</div>');
      restoreItemFields(snap, function (melde) {
        html += '<div style="font-weight:700;margin:8px 0 3px;">Positionsfelder</div>' +
                melde.map(r => zeile(r.ok, r.text)).join('');
        setTimeout(dannMaterial, 250);
      });
    } else {
      dannMaterial();
    }
  });
}

function renderDetail(s) {
  if (!s) return '<div style="color:#999;">Sicherung nicht lesbar.</div>';
  const t = s.texts || {};
  let h = '<div style="background:#FAFAFA;border:1px solid #EEE;border-radius:4px;padding:8px;">';

  h += '<div style="font-weight:700;margin-bottom:4px;">Texte</div>';
  [['Internal Memo', t.TextIntMemo], ['Shipping Note', t.TextShipNote], ['Header Note', t.TextHeadNote]].forEach(([lbl, val]) => {
    h += '<div style="margin-bottom:5px;"><span style="color:#777;font-size:11px;">' + lbl + '</span>' +
         (val ? '<div style="white-space:pre-wrap;background:#fff;border:1px solid #E5E5E5;border-radius:3px;padding:5px;margin-top:2px;">' + esc(val) + '</div>'
              : '<div style="color:#AAA;font-style:italic;">leer</div>') + '</div>';
  });

  if (Array.isArray(s.correspondence) && s.correspondence.some(c => korrText(c))) {
    h += '<div style="font-weight:700;margin:9px 0 4px;">Korrespondenz (' +
         s.correspondence.filter(c => korrText(c)).length + ')</div>';
    s.correspondence.forEach((c, idx) => {
      const txt = korrText(c);
      if (!txt) return;
      const sender = (c && (c.Sender || c.sender)) ? String(c.Sender || c.sender) : '';
      h += '<div style="background:#fff;border:1px solid #E5E5E5;border-radius:3px;padding:6px;margin-bottom:5px;">' +
           (sender ? '<div style="font-size:10.5px;color:#888;margin-bottom:3px;">' + esc(sender) + '</div>' : '') +
           '<div style="white-space:pre-wrap;">' + esc(txt) + '</div>' +
           '<button class="sram-bk-copykorr" data-i="' + idx + '" ' +
           'style="margin-top:5px;font-size:10.5px;padding:3px 8px;border:1px solid #C7C7C7;background:#F7F7F7;' +
           'border-radius:3px;cursor:pointer;">Diese Nachricht kopieren</button>' +
           '</div>';
    });
    h += '<div style="font-size:10.5px;color:#888;margin-top:-2px;">Im Auftrag angelegt, aber m&ouml;glicherweise noch nicht gespeichert.</div>';
  }

  if (s.correspondenceDraft && s.correspondenceDraft.text) {
    h += '<div style="font-weight:700;margin:9px 0 4px;">Korrespondenz-Entwurf</div>' +
         '<div style="background:#FFFDF5;border:1px solid #E8D9A6;border-radius:3px;padding:6px;">' +
         '<div style="white-space:pre-wrap;">' + esc(s.correspondenceDraft.text) + '</div>' +
         '<button class="sram-bk-copykorr" data-i="draft" ' +
         'style="margin-top:5px;font-size:10.5px;padding:3px 8px;border:1px solid #C7C7C7;background:#F7F7F7;' +
         'border-radius:3px;cursor:pointer;">Entwurf kopieren</button>' +
         '</div>' +
         '<div style="font-size:10.5px;color:#888;margin-top:3px;">Noch nicht abgeschickter Entwurf aus dem ' +
         '&bdquo;Write Message&ldquo;-Dialog.</div>';
  }

  h += '<div style="font-weight:700;margin:9px 0 4px;">Positionen (' + ((s.items && s.items.length) || 0) + ')</div>';
  if (!s.items || !s.items.length) {
    h += '<div style="color:#AAA;font-style:italic;">keine</div>';
  } else {
    h += '<table style="width:100%;border-collapse:collapse;font-size:11px;">' +
         '<tr style="background:#F0F0F0;"><th style="text-align:left;padding:3px 4px;">Pos</th><th style="text-align:left;padding:3px 4px;">Material</th>' +
         '<th style="text-align:left;padding:3px 4px;">Bezeichnung</th><th style="text-align:left;padding:3px 4px;">Mg</th>' +
         '<th style="text-align:left;padding:3px 4px;">Werk</th><th style="text-align:left;padding:3px 4px;">LOrt</th><th style="text-align:left;padding:3px 4px;">Kat</th></tr>';
    s.items.forEach(it => {
      const nested = !!it._parentItem;
      h += '<tr style="border-bottom:1px solid #EEE;' + (nested ? 'background:#FFFDF2;' : '') + '">' +
           '<td style="padding:3px 4px;white-space:nowrap;">' + (nested ? '↳ ' : '') + esc(it.Item) + '</td>' +
           '<td style="padding:3px 4px;white-space:nowrap;">' + esc(it.Material) + '</td>' +
           '<td style="padding:3px 4px;">' + esc(it.ItemDescription) + '</td>' +
           '<td style="padding:3px 4px;">' + esc(it.Quantity) + '</td>' +
           '<td style="padding:3px 4px;">' + esc(it.Plant) + '</td>' +
           '<td style="padding:3px 4px;">' + esc(it.StorageLocation) + '</td>' +
           '<td style="padding:3px 4px;">' + esc(it.ItemCategory) + '</td></tr>';
      // Nur Felder zeigen, die im Auftrag auch beschreibbar sind und
      // tatsaechlich einen Wert haben. Alles andere (CreatedDate,
      // ProductType, DGIndicator, Upc ...) ist Systemballast.
      const alle = it._all || {};
      const erlaubt = Array.isArray(s.editableFields) ? s.editableFields : null;
      const schonInTabelle = /^(Item|Material|ItemDescription|Quantity|Plant|StorageLocation|ItemCategory)$/;
      const weitere = Object.keys(alle).filter(k => {
        if (schonInTabelle.test(k)) return false;
        if (erlaubt && erlaubt.indexOf(k) < 0) return false;
        const v = alle[k];
        if (v === null || v === undefined || v === '' || v === false) return false;
        if (typeof v === 'object') return false;
        return true;
      }).sort();
      if (weitere.length) {
        h += '<tr style="border-bottom:1px solid #EEE;' + (nested ? 'background:#FFFDF2;' : '') + '">' +
             '<td></td><td colspan="6" style="padding:0 4px 5px;color:#555;line-height:1.5;">' +
             weitere.map(k => '<span style="display:inline-block;margin-right:9px;">' +
               '<span style="color:#999;">' + esc(k) + ':</span> ' + esc(String(alle[k])) + '</span>').join('') +
             '</td></tr>';
      }
    });
    h += '</table>';
    if (s.items.some(i => i._parentItem)) {
      h += '<div style="margin-top:5px;font-size:10.5px;color:#7A5B00;background:#FFF8E1;border:1px solid #F0E3B0;border-radius:3px;padding:5px;">' +
           'Gelb markierte Zeilen (↳) sind nachträglich hinzugefügte Materialien. Sie liegen im Portal verschachtelt unter der Originalposition.</div>';
    }
  }

  if (s.attachments && s.attachments.length) {
    h += '<div style="font-weight:700;margin:9px 0 4px;">Anhänge (' + s.attachments.length + ')</div>' +
         '<div style="color:#555;">' + s.attachments.map(esc).join('<br>') + '</div>' +
         '<div style="font-size:10.5px;color:#888;margin-top:3px;">Nur die Dateinamen – die Dateien selbst können nicht gesichert werden.</div>';
  }

  h += '</div>';
  return h;
}

function plainText(s) {
  const t = s.texts || {};
  const L = [];
  L.push('SRAM Auftrags-Sicherung');
  L.push('Auftrag: ' + s.order);
  L.push('Gesichert: ' + new Date(s.ts).toLocaleString());
  L.push('Grund: ' + (s.reason || '-'));
  if (s.saveState) L.push('Speicherstatus: ' + s.saveState.state + (s.saveState.info ? ' (' + s.saveState.info + ')' : ''));
  L.push('');
  L.push('--- Texte ---');
  L.push('Internal Memo:');  L.push(t.TextIntMemo || '(leer)');
  L.push('Shipping Note:');  L.push(t.TextShipNote || '(leer)');
  L.push('Header Note:');    L.push(t.TextHeadNote || '(leer)');
  L.push('');
  L.push('--- Positionen (' + ((s.items && s.items.length) || 0) + ') ---');
  (s.items || []).forEach(it => {
    L.push((it._parentItem ? '  [Nachtrag zu Pos. ' + it._parentItem + '] ' : '') +
      'Pos ' + (it.Item || '?') + ' | ' + (it.Material || '?') + ' | ' + (it.ItemDescription || '') +
      ' | Menge ' + (it.Quantity || '') + ' | Werk ' + (it.Plant || '') +
      (it.StorageLocation ? ' | Lagerort ' + it.StorageLocation : '') +
      (it.ItemCategory ? ' | Kat ' + it.ItemCategory : '') +
      (it.SerialNumber ? ' | Serie ' + it.SerialNumber : ''));
    const alle = it._all || {};
    const erlaubt = Array.isArray(s.editableFields) ? s.editableFields : null;
    Object.keys(alle).sort().forEach(k => {
      const v = alle[k];
      if (v === null || v === undefined || v === '' || v === false || typeof v === 'object') return;
      if (/^(Order|Item|Material|ItemDescription|Quantity|Plant|StorageLocation|ItemCategory)$/.test(k)) return;
      if (erlaubt && erlaubt.indexOf(k) < 0) return;
      L.push('      ' + k + ': ' + v);
    });
  });
  if (Array.isArray(s.correspondence) && s.correspondence.some(c => korrText(c))) {
    L.push('');
    L.push('--- Korrespondenz ---');
    s.correspondence.forEach(c => { const x = korrText(c); if (x) { L.push(x); L.push(''); } });
  }
  if (s.correspondenceDraft && s.correspondenceDraft.text) {
    L.push('');
    L.push('--- Korrespondenz-Entwurf (nicht abgeschickt) ---');
    L.push(s.correspondenceDraft.text);
  }
  if (s.attachments && s.attachments.length) {
    L.push('');
    L.push('--- Anhänge (nur Namen) ---');
    s.attachments.forEach(a => L.push(a));
  }
  return L.join('\n');
}

// ============================================================
// START
// ============================================================
cleanupOld();

// Im Frame mit den Auftragsdaten: sichern und Speicherversuche mitlesen
installNetworkMonitor();
setInterval(() => { try { snapshotNow('automatisch'); } catch (e) {} }, SNAP_INTERVAL);
setTimeout(() => { try { snapshotNow('automatisch'); } catch (e) {} }, 2500);

// Oberflaeche nur im obersten Fenster
// Die Sicherung ist auch AUSSERHALB eines Auftrags nuetzlich: von dort
// kommt man ueber die Auftragsnummer direkt in den Auftrag. Deshalb:
// in der Auftragsmaske sitzt der Knopf in der Fussleiste, ausserhalb
// bleibt er schwebend an der gewohnten Stelle.
function platziereBackupKnopf() {
  if (!IS_TOP) return;
  const inLeiste = ensureFooterButton('sramBackup', 'Backup', function () { togglePanel(); }, 'links');
  if (panel) { try { const h = footerGap(); panel.style.bottom = (h ? h + 8 : 122) + 'px'; } catch (e) {} }
  const schwebend = document.getElementById('sram-bk-launcher');
  if (inLeiste) {
    if (schwebend) { try { schwebend.remove(); } catch (e) {} }
  } else if (!schwebend) {
    createLauncher();
  }
}

if (IS_TOP) {
  const start = () => { try { platziereBackupKnopf(); } catch (e) { log('UI-Fehler:', e); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  setInterval(start, 1500);
  window.addEventListener('hashchange', () => setTimeout(start, 600));
  // Panel regelmaessig aktualisieren, solange es offen ist
  setInterval(() => {
    if (!panel) return;
    // Waehrend ein Inhalt offen ist oder gerade zurueckgeschrieben wurde,
    // nicht neu aufbauen - sonst verliert man die Ansicht unter den Haenden.
    if (Object.keys(openDetails).length) return;
    try { renderBody(); } catch (e) {}
  }, 5000);
}

try {
    if (zaehlerAktiv()) {
      window.sramZahlen = (ausfuehrlich) => {
        const a = zaehlerAuswerten();
        console.table(a.jeStandort);
        if (ausfuehrlich) console.table(a.roh);
        return a.jeStandort;
      };
      window.sramZahlenText = zaehlerAlsText;
      log('Zähler aktiv · sramZahlen() in der Konsole');
    }
  } catch (e) {}
  log('geladen · Backup v' + BK_VERSION + ' · Frame:', IS_TOP ? 'oben' : 'App-Frame');

})();
// ===== BACKUP-TEIL ENDE =====
