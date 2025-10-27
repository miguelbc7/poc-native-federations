import { initFederation } from '@angular-architects/native-federation';

// Configuración de remotes
const federationConfig: Record<string, string> = {
  mfe1: 'http://localhost:4200/remoteEntry.json',
  mfe2: 'http://localhost:4201/remoteEntry.json',
};

initFederation(federationConfig as any)
  .then(_ => import('./bootstrap'))
  .catch(err => console.error('Error inicializando Native Federation:', err));
