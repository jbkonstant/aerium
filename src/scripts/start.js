// Silnik 3D i konto wczytują się osobno: lekcje i pytania działają, zanim nadejdą.
window.wez3D = () => import('./scena3d.js').catch(() => {}); // bez 3D zostaje obraz; następne wejście w scenę próbuje znowu
if (window.chce3D) window.wez3D();
import('./konto.js');
