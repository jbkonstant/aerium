// Ustawienia sprzedaży. Dopóki `link` jest pusty, cały kurs jest bezpłatny i nic nie jest zablokowane.
const SKLEP={
 cena:'99 zł',        // tekst ceny pokazywany kupującemu
 okres:'12 miesięcy, jednorazowo',
 link:'',             // adres płatności, np. link płatności ze Stripe, Przelewy24 albo sklepu
 klub:'',             // adres formularza lub mailto: dla aeroklubów
 blad:'https://github.com/jbkonstant/aerium/issues/new?title=',             // adres zgłaszania błędów w pytaniach; numer pytania dokleja się na końcu
 kody:[]              // skróty SHA-256 kodów dostępu (wielkie litery), wydawanych po zakupie
};
// shortcut: kod sprawdza przeglądarka, więc zdeterminowana osoba go obejdzie; przy większej sprzedaży przenieś dostęp na serwer z kontami
