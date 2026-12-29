// Ustawienia właściciela strony.
// Adresy zgłoszeń. Puste pole ukrywa przycisk.
const ZGLOS={
 klub:'https://github.com/jbkonstant/aerium/issues/new?title=Aeroklub',
 blad:'https://github.com/jbkonstant/aerium/issues/new?title=' // numer pytania dokleja się na końcu
};

// Konto, które widzi odnośnik do statystyk. Samych danych pilnuje baza (statystyki.sql).
const WLASCICIEL='jkonstantynowicz@wp.pl';

// Logowanie przez Supabase. Oba klucze są z założenia publiczne, dostępu pilnują reguły z pliku konta.sql.
const KONTO={
 url:'https://wjmgtxktrgcfcqtotuqi.supabase.co', // Project URL
 klucz:'sb_publishable_-IsUUQqRWD8zHYcSbQOTzQ_4SesgFhQ', // publishable (anon) key, nigdy service_role
 dostawcy:[]          // np. ['google','facebook','apple']: tylko te, które włączysz w Supabase
};
