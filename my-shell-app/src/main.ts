// import('./bootstrap').catch((err) => console.error(err));


// legacy
// import { setRemoteDefinitions } from '@nx/angular/mf';

// // 1. Fetch the manifest
// fetch('/assets/module-federation.manifest.json')
//   .then((res) => res.json())
//   // 2. Pass it to Nx's internal registry
//   .then((definitions) => setRemoteDefinitions(definitions))
//   // 3. Bootstrap the app
//   .then(() => import('./bootstrap'))
//   .catch((err) => console.error(err));


import { createInstance, getInstance } from '@module-federation/enhanced/runtime';

fetch('./assets/module-federation.manifest.json')
  .then(res => res.json())
  .then(definitions => {
    console.log('[shell app] module-federation.manifest.json loaded,', definitions);
    // We create the instance. 

    // (option-1) This replaces the deprecated 'init' function.
    // createInstance({
    //   name: 'my-shell-app',
    //   remotes: Object.keys(definitions).map(key => ({
    //     name: key,
    //     entry: definitions[key]
    //   }))
    // });

    // (option-2)
    // 1. Get the instance Nx already created (instance[0])
    const instance = getInstance(); 
    
    // 2. Register your dynamic remotes into THAT instance
    instance?.registerRemotes(
      Object.keys(definitions).map(key => ({
        name: key,
        entry: definitions[key]
      }))
    );
  })
  .then(() => import('./bootstrap'))
  .catch(err => console.error(err));