// Logowanie przez Supabase. Biblioteka wczytuje się tylko wtedy, gdy w ustawienia.js są klucze.
if (KONTO.url && KONTO.klucz) {
  const { createClient } = await import('@supabase/supabase-js');
  const sb = createClient(KONTO.url, KONTO.klucz, { auth: { flowType: 'pkce' } }); // PKCE wraca przez ?code=, więc nie psuje tras po #
  const adres = location.origin + location.pathname;
  const ok = ({ data, error }) => { if (error) throw error; return data; };
  const konto = {
    user: null,
    login: provider => sb.auth.signInWithOAuth({ provider, options: { redirectTo: adres } }),
    mail: email => sb.auth.signInWithOtp({ email, options: { emailRedirectTo: adres, shouldCreateUser: false } }), // link loguje tylko istniejące konta, bo nowe wymagają zgody na regulamin
    haslo: (email, password) => sb.auth.signInWithPassword({ email, password }),
    nowe: (email, password, regulamin) => sb.auth.signUp({ email, password, options: { emailRedirectTo: adres, data: { regulamin, zgoda_z: new Date().toISOString() } } }),
    zgoda: null, // wersja regulaminu zaakceptowana przez użytkownika
    zgodz: async regulamin => { ok(await sb.auth.updateUser({ data: { regulamin, zgoda_z: new Date().toISOString() } })); konto.zgoda = regulamin; },
    statystyki: async dni => ok(await sb.rpc('statystyki', { p_dni: dni })), // null dla każdego poza właścicielem
    out: async () => { ok(await sb.auth.signOut()); konto.user = null; },
  };
  window.konto = konto;
  // Licznik odwiedzin: wysyła tylko nazwę otwartej strony, bez żadnego identyfikatora (zasady w statystyki.sql)
  let ost;
  const licz = () => {
    const [v, ...r] = location.hash.slice(1).split('-');
    const p = v == 'lista' ? 'spl' : /^[a-z]+$/.test(v) && document.querySelector(`[data-v="${v}"]`) ? [v, ...(/^(lot|hangar)$/.test(v) ? [] : r.slice(0, 2))].join('-') : 'start';
    if (p == ost || p == 'statystyki' || navigator.webdriver) return;
    ost = p;
    sb.rpc('licz', { p }).then(() => {}, () => {});
  };
  licz();
  addEventListener('hashchange', licz);
  let id = null;
  const zglos = detail => dispatchEvent(new CustomEvent('konto', { detail }));
  zglos();
  sb.auth.onAuthStateChange((_, sesja) => {
    const u = sesja?.user;
    konto.zgoda = u?.user_metadata?.regulamin ?? null;
    if ((u?.id ?? null) === id) return;
    id = u?.id ?? null;
    konto.user = u ? u.email || u.user_metadata?.name || 'Twoje konto' : null;
    // setTimeout: biblioteka nie pozwala wołać bazy wewnątrz tego zdarzenia
    setTimeout(() => zglos(u && {
      id: u.id,
      get: async () => ok(await sb.from('postepy').select('j').eq('user_id', u.id).maybeSingle())?.j ?? null,
      set: async o => ok(await sb.from('postepy').upsert({ user_id: u.id, j: o.j, t: new Date().toISOString() })),
      del: async () => ok(await sb.from('postepy').delete().eq('user_id', u.id)),
    }));
  });
}
